"""Plan DRACK experiments and recommend hooks from observed, comparable Reels.

This module never publishes, renders, calls an API, or approves editorial checks.
The default plan respects the existing two slots. The 12 FAQ / 2 News design is
available as an offline research plan, not a replacement for the live queue.
"""
import argparse
import copy
import datetime as dt
import json
import math
from pathlib import Path
import re
from statistics import median
from zoneinfo import ZoneInfo

from growth_analytics import CHECKPOINTS, RATE_NAMES, composite_score, duration_band, numeric_rates, snapshot_metrics

ROOT = Path(__file__).resolve().parents[1]
CONFIG = ROOT / 'growth/v3-experiment.json'
WIB = ZoneInfo('Asia/Jakarta')
SLOTS = {'news': '07:45', 'faq': '19:00'}
HOOKS = {
    'Crypto FAQ': ('question-first', 'answer-first'),
    'Crypto News': ('impact-first', 'headline-first'),
}
CHECKS = ('facts_checked', 'numbers', 'loudness', 'safe_area', 'contact_sheets', 'clip_rights')
BRAND = {
    'account': '@drack.news', 'language': 'en',
    'template': 'templates/drack-explainer',
    'tokens': 'templates/drack-explainer/src/kit/tokens.ts',
    'design': 'templates/drack-explainer/DESIGN.md',
    'voice_id': 'TX3LPaxmHKxFdv7VOQHJ', 'voice_name': 'Liam',
    'frame': {'width': 1080, 'height': 1920, 'fps': 30},
}

# Evergreen research seeds, not fact-check receipts. Drafts always require a
# source review before the publisher's existing validation can accept them.
FAQ_TOPICS = (
    {
        'id': 'ethereum-base-fee', 'keyword': 'Ethereum base fee', 'tag': '#Ethereum',
        'question': 'Why does Ethereum change its base fee?',
        'answer': 'Block demand changes the base fee.',
        'detail': 'The protocol adjusts this fee as blocks become fuller or emptier.',
        'extra': 'Your total transaction cost also depends on the gas used and the priority fee.',
        'visual': 'Blocks fill beside a fee indicator using the shared block model.',
        'source': 'https://ethereum.org/en/developers/docs/gas/',
    },
    {
        'id': 'seed-phrase-backup', 'keyword': 'Seed phrase backup', 'tag': '#WalletSecurity',
        'question': 'Where should a seed phrase backup go?',
        'answer': 'Keep the backup private and offline.',
        'detail': 'A recovery phrase can restore control of a compatible wallet.',
        'extra': 'Avoid sharing it in messages or entering it into an unfamiliar website. Check the wallet maker\'s backup instructions.',
        'visual': 'A recovery card enters a locked container using the shared key and padlock.',
        'source': 'https://ethereum.org/en/wallets/',
    },
    {
        'id': 'wallet-private-keys', 'keyword': 'Wallet private keys', 'tag': '#CryptoWallet',
        'question': 'What do wallet private keys actually control?',
        'answer': 'Private keys authorize transactions from your account.',
        'detail': 'A wallet helps you manage keys and sign transactions.',
        'extra': 'A custodial service manages keys for you. With self-custody, you are responsible for keeping your own access safe.',
        'visual': 'The shared key unlocks a transaction document; coins stay on the network.',
        'source': 'https://ethereum.org/en/developers/docs/accounts/',
    },
    {
        'id': 'bitcoin-confirmation-depth', 'keyword': 'Bitcoin confirmation depth', 'tag': '#Bitcoin',
        'question': 'Why wait for more Bitcoin confirmations?',
        'answer': 'More blocks make a reversal harder.',
        'detail': 'Each new block adds to the chain containing your transaction.',
        'extra': 'The receiving service sets its own confirmation requirement. Check that requirement before treating a deposit as final.',
        'visual': 'Additional blocks stack above a highlighted transaction block.',
        'source': 'https://developer.bitcoin.org/devguide/transactions.html',
    },
    {
        'id': 'layer-2-settlement', 'keyword': 'Layer 2 settlement', 'tag': '#Layer2',
        'question': 'How do rollups settle on Ethereum?',
        'answer': 'Rollups submit transaction results to Ethereum.',
        'detail': 'They process transactions outside the main execution layer and publish data or proofs.',
        'extra': 'Different rollups have different proof systems and withdrawal rules. Check the network before moving funds.',
        'visual': 'Small transaction blocks combine into a batch beside the main chain.',
        'source': 'https://ethereum.org/en/layer-2/',
    },
    {
        'id': 'stablecoin-reserves', 'keyword': 'Stablecoin reserves', 'tag': '#Stablecoins',
        'question': 'What supports a reserve-backed stablecoin?',
        'answer': 'Reserves help support the promised redemption value.',
        'detail': 'The assets, custody and redemption terms differ between issuers.',
        'extra': 'Reserve disclosures describe a point in time. They do not guarantee that market prices will always stay at the peg.',
        'visual': 'A coin stands beside reserve documents; no price forecast is shown.',
        'source': 'https://www.circle.com/transparency',
    },
    {
        'id': 'token-spending-approval', 'keyword': 'Token spending approval', 'tag': '#WalletSecurity',
        'question': 'What does a token approval allow?',
        'answer': 'An approval gives a spender an allowance.',
        'detail': 'Check the spender address and the amount before signing.',
        'extra': 'Some approvals allow a very large allowance. Review existing approvals and revoke permissions you no longer need.',
        'visual': 'A document gate limits the coins a designated spender can move.',
        'source': 'https://ethereum.org/en/developers/docs/standards/tokens/erc-20/',
    },
    {
        'id': 'failed-transaction-gas', 'keyword': 'Failed transaction gas', 'tag': '#Ethereum',
        'question': 'Why can a failed transaction still cost gas?',
        'answer': 'The attempted execution still used network resources.',
        'detail': 'A failed transaction can consume gas even when its changes are reverted.',
        'extra': 'Review the transaction simulation and the wallet estimate before signing. An estimate is not a guarantee of success.',
        'visual': 'An execution path stops while a resource meter records work already done.',
        'source': 'https://ethereum.org/en/developers/docs/gas/',
    },
    {
        'id': 'transaction-hash-tracking', 'keyword': 'Transaction hash tracking', 'tag': '#CryptoBasics',
        'question': 'How do you track a crypto transfer?',
        'answer': 'Use its transaction hash on the correct explorer.',
        'detail': 'The hash identifies the transaction on that blockchain.',
        'extra': 'Confirm the network and destination address. A successful chain transaction may still require processing by a receiving service.',
        'visual': 'A transaction receipt connects sender and recipient on the shared block model.',
        'source': 'https://ethereum.org/en/developers/docs/transactions/',
    },
    {
        'id': 'liquidity-order-book', 'keyword': 'Liquidity in an order book', 'tag': '#CryptoBasics',
        'question': 'Can high volume hide thin liquidity?',
        'answer': 'Trading volume and available liquidity measure different things.',
        'detail': 'Volume describes trades already made. Book depth shows orders currently available.',
        'extra': 'A larger market order can consume several price levels. Inspect depth and slippage instead of relying on volume alone.',
        'visual': 'Two stacks of order blocks show past trades and available orders separately.',
        'source': 'https://www.coinbase.com/learn/advanced-trading/understanding-order-books',
    },
)


def _posts(ledger):
    if ledger is None:
        return {}
    if not isinstance(ledger, dict):
        raise ValueError('Ledger must be a journal object or posts mapping')
    result = ledger.get('posts', ledger)
    if not isinstance(result, dict):
        raise ValueError('Journal posts must be a mapping')
    return result


def _normalized(text):
    return ' '.join(str(text or '').casefold().split())


def daily_recommendation(ledger, checkpoint='24h', min_samples=3):
    """Give observational hook preferences, never automatic publishing approval.

    Different formats, duration bands, experiments and distribution modes are
    separated. A three-Reel minimum is an exploration gate, not significance.
    Every conversion sample needs an actual follow count and positive reach.
    """
    if checkpoint not in CHECKPOINTS:
        raise ValueError('Checkpoint must be 24h or 72h')
    if type(min_samples) is not int or min_samples < 3:
        raise ValueError('Use at least three samples per hook')
    groups, seen = {}, set()
    for key, entry in _posts(ledger).items():
        if not isinstance(entry, dict) or entry.get('status') not in (None, 'published'):
            continue
        kind, hook = entry.get('format'), entry.get('hook_variant')
        if kind not in HOOKS or hook not in HOOKS[kind]:
            continue
        media_id = entry.get('id') or key
        if media_id in seen:
            continue
        seen.add(media_id)
        band = duration_band(entry.get('duration_seconds'))
        if band == 'unknown':
            continue
        group_key = (kind, band, str(entry.get('experiment_id') or 'legacy'),
                     str(entry.get('distribution_mode') or 'regular'))
        groups.setdefault(group_key, {name: [] for name in HOOKS[kind]})[hook].append(entry)
    comparisons = []
    for (kind, band, experiment, distribution), variants in sorted(groups.items()):
        summary = {}
        for hook, entries in variants.items():
            samples = [(entry, values) for entry in entries
                       if (values := snapshot_metrics(entry, checkpoint)) is not None]
            rates = [numeric_rates(values, entry.get('duration_seconds')) for entry, values in samples]
            metrics = {}
            for name in RATE_NAMES:
                available = [row[name] for row in rates if row[name] is not None]
                metrics[name] = {'median': median(available) if available else None, 'n': len(available)}
            scores = [value for entry, values in samples
                      if (value := composite_score(values, entry.get('duration_seconds'))['score']) is not None]
            summary[hook] = {'total_reels': len(entries), 'metrics': metrics,
                             'composite_score': {'median': median(scores) if scores else None, 'n': len(scores)}}
        usable = all(row['metrics']['follows_per_1000']['n'] >= min_samples for row in summary.values())
        item = {
            'format': kind, 'duration_band': band, 'experiment_id': experiment,
            'distribution_mode': distribution, 'checkpoint': checkpoint, 'variants': summary,
            'status': 'insufficient-data', 'preferred_hook': None, 'lift_percent': None,
            'reason': f'Need at least {min_samples} comparable follow/reach observations for each hook.',
        }
        if usable:
            ranked = sorted(summary, key=lambda h: summary[h]['metrics']['follows_per_1000']['median'], reverse=True)
            best, other = (summary[h]['metrics']['follows_per_1000']['median'] for h in ranked)
            if best == other:
                item.update(status='inconclusive', reason='The median follow conversion is tied; continue the comparison.')
            else:
                item.update(status='directional', preferred_hook=ranked[0],
                            lift_percent=(best / other - 1) * 100 if other > 0 else None,
                            absolute_lift_per_1000=best - other,
                            reason='Higher observed median follow conversion; a provisional preference, not causal proof.')
        comparisons.append(item)
    return {
        'checkpoint': checkpoint, 'min_samples_per_hook': min_samples,
        'status': 'directional' if any(row['status'] == 'directional' for row in comparisons) else 'needs-more-data',
        'comparisons': comparisons,
        'notes': [
            'Missing insights remain unavailable; they are never counted as zero.',
            'Watch percent is average watch time divided by duration, not a completion rate.',
            'Topic, publish time and audience remain possible confounders.',
            'Recommendations only change future draft hooks within the same duration; they never approve a Reel.',
        ],
    }


def load_config(path=CONFIG):
    config = json.loads(Path(path).read_text(encoding='utf-8'))
    validate_config(config)
    return config


def validate_config(config):
    if not isinstance(config, dict) or config.get('schema_version') != 3:
        raise ValueError('Experiment schema_version must be 3')
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]{2,79}', str(config.get('experiment_id', ''))):
        raise ValueError('Invalid experiment_id')
    if config.get('mode') not in ('production-compatible', 'research-12faq') or config.get('days') != 7:
        raise ValueError('Choose a seven-day production-compatible or research-12faq plan')
    if config.get('slots') != SLOTS or config.get('timezone') != 'Asia/Jakarta':
        raise ValueError('Keep the existing 07:45 / 19:00 Asia/Jakarta slots')
    if config.get('publication') != 'draft-only' or config.get('audio_testing') != 'offline-only':
        raise ValueError('Experiment output must remain draft-only with offline-only testing')
    minimum = config.get('min_samples_per_hook')
    if type(minimum) is not int or minimum < 3 or config.get('checkpoint') not in CHECKPOINTS:
        raise ValueError('Use a valid checkpoint and at least three samples per hook')
    variants = config.get('variants', {})
    for name in ('A', 'B', 'C', 'D', 'E'):
        row = variants.get(name, {})
        expected_kind = 'Crypto News' if name == 'E' else 'Crypto FAQ'
        expected_hook = 'impact-first' if name == 'E' else 'question-first' if name in ('A', 'C') else 'answer-first'
        expected_band = 'short' if name in ('A', 'B') else 'standard'
        duration = row.get('target_duration_seconds')
        bounds = (18, 22) if expected_band == 'short' else (30, 35)
        if (row.get('format') != expected_kind or row.get('hook_variant') != expected_hook
                or row.get('duration_variant') != expected_band or type(duration) not in (int, float)
                or not math.isfinite(duration) or not bounds[0] <= duration <= bounds[1]):
            raise ValueError(f'Invalid experiment variant {name}')
    sequence = config.get('faq_sequence')
    if not isinstance(sequence, list) or len(sequence) != 7 or any(value not in ('A', 'B', 'C', 'D') for value in sequence):
        raise ValueError('faq_sequence must contain seven A/B/C/D variants')


def _storyboard(hook, answer, detail, visual, duration):
    """Suggested timing only; rendered voice and cuts must still pass QA."""
    result = [
        {'start_seconds': 0, 'end_seconds': 2, 'role': 'hook', 'text': hook,
         'visual': visual, 'studio': 'dark'},
        {'start_seconds': 2, 'end_seconds': 6, 'role': 'answer', 'text': answer,
         'visual': visual, 'studio': 'light'},
    ]
    end = duration - 3
    count = math.ceil((end - 6) / 4)
    words = detail.split()
    for index in range(count):
        lo, hi = round(len(words) * index / count), round(len(words) * (index + 1) / count)
        result.append({'start_seconds': round(6 + (end - 6) * index / count, 3),
                       'end_seconds': round(6 + (end - 6) * (index + 1) / count, 3),
                       'role': 'explanation', 'text': ' '.join(words[lo:hi]),
                       'visual': visual, 'studio': 'dark' if index % 2 == 0 else 'light'})
    result.append({'start_seconds': end, 'end_seconds': duration, 'role': 'cta',
                   'text': 'Follow DRACK for clear crypto explanations.',
                   'visual': 'Use the existing DRACK mark and wordmark.', 'studio': 'dark'})
    return result


def _preference(recommendations, kind, band, experiment_id):
    # Conflicting experiments never get silently pooled into one winner.
    candidates = [row for row in recommendations['comparisons']
                  if row['status'] == 'directional' and row['format'] == kind
                  and row['duration_band'] == band and row['distribution_mode'] == 'regular'
                  and row['experiment_id'] == experiment_id]
    return candidates[0]['preferred_hook'] if len(candidates) == 1 else None


def _make_draft(day, slot, variant_name, config, topic, recommendations, research=None):
    variant = copy.deepcopy(config['variants'][variant_name])
    duration, kind = variant['target_duration_seconds'], variant['format']
    preferred = None
    if config['mode'] == 'production-compatible':
        preferred = _preference(recommendations, kind, duration_band(duration), config['experiment_id'])
        if preferred:
            variant['hook_variant'] = preferred
    hook_variant = variant['hook_variant']
    requirements = ['Review sources and factual claims.', 'Render with the shared DRACK template.',
                    'Measure final duration, loudness, safe area, contact sheets and asset rights.']
    if kind == 'Crypto FAQ':
        keyword, identifier = topic['keyword'], topic['id']
        question, answer = topic['question'], topic['answer']
        hook = question if hook_variant == 'question-first' else answer
        second = answer if hook_variant == 'question-first' else topic['detail']
        detail = topic['detail'] if hook_variant == 'question-first' else topic['extra']
        if variant['duration_variant'] == 'standard' and hook_variant == 'question-first':
            detail += ' ' + topic['extra']
        visual = topic['visual']
        sources = [{'url': topic['source'], 'title': keyword, 'status': 'needs_review'}]
        tags = [topic['tag'], '#CryptoFAQ', '#DrackNews']
        fresh = False
    else:
        keyword = (research or {}).get('keyword') or f'Crypto development {day.isoformat()}'
        identifier = 'news-review'
        sources = [dict(row, status='needs_review') for row in (research or {}).get('sources', []) if isinstance(row, dict)]
        # RSS headlines are research candidates, not a verified script. A source
        # for another date is never promoted to verified_at for this draft.
        hook = ('[State the verified impact on users.]' if hook_variant == 'impact-first'
                else '[Insert the verified event headline.]')
        second = '[Insert the verified change and who it affects.]'
        detail = '[Explain one verified consequence, its limits and the source date.]'
        visual = 'Use one relevant shared DRACK model and a source label.'
        tags = ['#CryptoNews', '#CryptoExplained', '#DrackNews']
        fresh = True
        requirements.insert(0, 'Select a fresh event, verify two independent sources and write the factual answer.')
    caption = f'{keyword}: {hook}\nFollow @drack.news for clear crypto explanations. Not financial advice.\n' + ' '.join(tags)
    hour, minute = map(int, SLOTS[slot].split(':'))
    scheduled = dt.datetime.combine(day, dt.time(hour, minute), tzinfo=WIB)
    script_texts = [('hook', hook), ('answer', second), ('explanation', detail),
                    ('cta', 'Follow DRACK for clear crypto explanations.')]
    actual_variant = variant_name
    if kind == 'Crypto FAQ':
        actual_variant = next(name for name, row in config['variants'].items()
                              if row['format'] == kind and row['duration_variant'] == variant['duration_variant']
                              and row['hook_variant'] == hook_variant)
    return {
        'schema_version': 3, 'status': 'draft', 'publish_ready': False,
        'story_id': f'v3-{identifier}-{day.isoformat()}-{slot}', 'format': kind, 'language': 'en',
        'slot': slot, 'planned_for': scheduled.isoformat(), 'keyword': keyword,
        'experiment_id': config['experiment_id'], 'variant': actual_variant, 'experiment_variant': actual_variant,
        'planned_variant': variant_name, 'hook_variant': hook_variant,
        'hook_selection': 'observed-preference' if preferred else 'experiment-allocation',
        'production_profile': 'v3', 'duration_variant': variant['duration_variant'],
        'target_duration_seconds': duration, 'distribution_mode': 'regular',
        'requires_fresh_research': fresh, 'caption': caption, 'sources': sources,
        'hook': hook, 'answer': second, 'explanation': detail,
        'cta': 'Follow DRACK for clear crypto explanations.',
        'checks': dict.fromkeys(CHECKS, False), 'review_requirements': requirements,
        'brand': copy.deepcopy(BRAND), 'audio': {'production': 'existing-liam', 'testing': 'offline-only'},
        'script': [{'id': f'L{index:02}', 'role': role, 'text': text, 'say': text}
                   for index, (role, text) in enumerate(script_texts, 1)],
        'storyboard': _storyboard(hook, second, detail, visual, duration),
        'timing_status': 'draft-estimate; measured render and voice QA required',
    }


def build_experiment(start, config=None, *, ledger=None, research=None):
    """Return seven days of unpublished briefs without touching the live queue."""
    if isinstance(start, str):
        start = dt.date.fromisoformat(start)
    if type(start) is not dt.date:
        raise ValueError('Start must be a date or ISO date string')
    config = copy.deepcopy(load_config() if config is None else config)
    validate_config(config)
    posts = _posts(ledger)
    recommendations = daily_recommendation(posts, config['checkpoint'], config['min_samples_per_hook'])
    used = {_normalized(entry.get('keyword')) for entry in posts.values() if isinstance(entry, dict)
            and entry.get('status') in (None, 'published', 'pending')}
    topics = [row for row in FAQ_TOPICS if _normalized(row['keyword']) not in used]
    warnings = ['All files are drafts. No factual, rendering or publication checks have been approved.']
    if config['mode'] == 'production-compatible':
        warnings.append('Seven FAQ slots cannot provide three observations for each of four variants in one week; continue collecting evidence.')
        schedule = [('E', config['faq_sequence'][day]) for day in range(7)]
    else:
        schedule = [('A', 'B'), ('D', 'C'), ('B', 'A'), ('C', 'D'), ('A', 'C'), ('D', 'B'), ('E', 'E')]
        warnings.append('Research-only 12 FAQ / 2 News allocation conflicts with the live format-per-slot policy. Do not copy it into growth/queue.')
    drafts = []
    for offset, pair in enumerate(schedule):
        day = start + dt.timedelta(days=offset)
        topic = topics[offset % len(topics)] if topics else FAQ_TOPICS[offset % len(FAQ_TOPICS)]
        for slot, variant in zip(SLOTS, pair):
            # Fresh research is only attached to the date it was generated for.
            research_day = (research or {}).get('for_date', start.isoformat())
            news_research = research if (research_day == day.isoformat() and slot == 'news'
                                         and config['mode'] == 'production-compatible') else None
            draft = _make_draft(day, slot, variant, config, topic, recommendations, news_research)
            compatible = draft['format'] == ('Crypto News' if slot == 'news' else 'Crypto FAQ')
            draft['live_slot_compatible'] = compatible
            if draft['format'] == 'Crypto FAQ' and (not topics or offset >= len(topics)):
                draft['review_requirements'].insert(0, 'Choose a new question angle; this catalogue keyword may already have been used.')
                draft['requires_new_topic'] = True
            drafts.append(draft)
    return {
        'schema_version': 3, 'experiment_id': config['experiment_id'], 'mode': config['mode'],
        'start_date': start.isoformat(), 'end_date': (start + dt.timedelta(days=6)).isoformat(),
        'timezone': 'Asia/Jakarta', 'slots': dict(SLOTS), 'publication': 'draft-only',
        'mix': {kind: sum(row['format'] == kind for row in drafts) for kind in HOOKS},
        'warnings': warnings, 'recommendation': recommendations, 'drafts': drafts,
    }


def export_experiment(experiment, output):
    output = Path(output).resolve()
    queue = (ROOT / 'growth/queue').resolve()
    if output == queue or queue in output.parents:
        raise ValueError('Draft export cannot write into the live publication queue')
    output.mkdir(parents=True, exist_ok=True)
    (output / 'plan.json').write_text(json.dumps(experiment, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    draft_dir = output / 'drafts'
    draft_dir.mkdir(exist_ok=True)
    if draft_dir.resolve() == queue or queue in draft_dir.resolve().parents:
        raise ValueError('Draft export cannot write into the live publication queue')
    for draft in experiment['drafts']:
        if not re.fullmatch(r'[a-z0-9][a-z0-9-]{2,79}', str(draft.get('story_id', ''))):
            raise ValueError('Invalid draft story_id')
        path = draft_dir / (draft['story_id'] + '.json')
        if path.resolve().parent != draft_dir.resolve():
            raise ValueError('Draft file must stay inside its export directory')
        path.write_text(json.dumps(draft, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    return output / 'plan.json'


def main(argv=None):
    parser = argparse.ArgumentParser(description=__doc__)
    subparsers = parser.add_subparsers(dest='command', required=True)
    planning = subparsers.add_parser('plan', help='Build drafts offline; never populates the live queue')
    planning.add_argument('--start', required=True, type=dt.date.fromisoformat)
    planning.add_argument('--config', type=Path, default=CONFIG)
    planning.add_argument('--mode', choices=('production-compatible', 'research-12faq'))
    planning.add_argument('--ledger', type=Path)
    planning.add_argument('--output', type=Path)
    evaluating = subparsers.add_parser('evaluate', help='Evaluate a local journal without API requests')
    evaluating.add_argument('--ledger', required=True, type=Path)
    evaluating.add_argument('--checkpoint', choices=tuple(CHECKPOINTS), default='24h')
    evaluating.add_argument('--min-samples', type=int, default=3)
    args = parser.parse_args(argv)
    ledger = json.loads(args.ledger.read_text(encoding='utf-8')) if args.ledger else {}
    if args.command == 'evaluate':
        result = daily_recommendation(ledger, args.checkpoint, args.min_samples)
    else:
        config = load_config(args.config)
        if args.mode:
            config['mode'] = args.mode
        result = build_experiment(args.start, config, ledger=ledger)
        if args.output:
            print(export_experiment(result, args.output))
            return
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
