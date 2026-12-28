"""Build an isolated, silent DRACK timing preview from a V3 draft.

Run from the repository, with no API credentials or additional packages:
  python3 templates/drack-explainer/tools/offline_preview.py \
      --draft growth/agent-output/v3/example.json --output /tmp/drack-preview

The new folder is a copy of the existing Remotion template. It contains a
hook-first layout, estimated word timings, WAV fixtures and an SRT. Rendering
requires the project's existing Node dependencies. These files are labelled
preview_only and never satisfy production QA, narration or fact checking.
"""
import argparse
import copy
import json
import math
from pathlib import Path
import re
import shutil
import sys
import textwrap
import wave


TEMPLATE = Path(__file__).resolve().parents[1]
FPS = 30
SAMPLE_RATE = 44_100
REVIEW_CHECKS = ('facts_checked', 'numbers', 'loudness', 'safe_area', 'contact_sheets', 'clip_rights')


def load_policy():
    # The source command lives inside the repository. A generated copy also
    # carries the same policy file so a preview remains usable on its own.
    for directory in (TEMPLATE / 'tools', *(parent / 'social' for parent in TEMPLATE.parents)):
        if (directory / 'render_policy.py').is_file():
            sys.path.insert(0, str(directory))
            from render_policy import validate_duration
            return validate_duration
    raise ValueError('Shared social/render_policy.py is missing')


def json_write(path, value):
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def silent_wav(path, frames):
    """Write exact whole-video frames without ffmpeg, TTS or an ASR model."""
    path.parent.mkdir(parents=True, exist_ok=True)
    samples = frames * SAMPLE_RATE // FPS
    with wave.open(str(path), 'wb') as output:
        output.setnchannels(1)
        output.setsampwidth(2)
        output.setframerate(SAMPLE_RATE)
        chunk = bytes(8192)
        remaining = samples * 2
        while remaining:
            count = min(len(chunk), remaining)
            output.writeframesraw(chunk[:count])
            remaining -= count


def timestamp(seconds):
    millis = round(seconds * 1000)
    hours, remainder = divmod(millis, 3_600_000)
    minutes, remainder = divmod(remainder, 60_000)
    seconds, millis = divmod(remainder, 1000)
    return f'{hours:02}:{minutes:02}:{seconds:02},{millis:03}'


def prepare_data(draft):
    """Validate draft timing before writing any files or approving any checks."""
    if draft.get('language') != 'en' or draft.get('production_profile') != 'v3':
        raise ValueError('An English V3 draft is required')
    duration = draft.get('target_duration_seconds')
    load_policy()(draft, duration, fps=FPS)
    script, storyboard = draft.get('script'), draft.get('storyboard')
    if not isinstance(script, list) or not script or not isinstance(storyboard, list):
        raise ValueError('The draft needs a script and storyboard')
    if len(script) != len(storyboard):
        # The production script can use one narration take across several
        # shots. Split only this silent fixture and require all script text to
        # survive the mapping, so a storyboard cannot silently drop a claim.
        if any(not isinstance(row.get('text'), str) for row in script + storyboard):
            raise ValueError('Each storyboard card needs its script text')
        original = ' '.join(' '.join(row['text'].split()) for row in script)
        expanded = ' '.join(' '.join(row['text'].split()) for row in storyboard)
        if original != expanded:
            raise ValueError('Storyboard text must match the complete script')
        script = [dict(id=f'L{index:02}', role=row.get('role'), text=row['text'], say=row['text'])
                  for index, row in enumerate(storyboard, 1)]
    lines, scenes, words, durations = [], [], {}, {}
    ids, cursor = set(), 0
    for index, (line, card) in enumerate(zip(script, storyboard)):
        ident, text = line.get('id', ''), line.get('text', '')
        if not re.fullmatch(r'[A-Za-z][A-Za-z0-9_]{0,31}', ident) or ident in ids:
            raise ValueError('Script line IDs must be unique safe identifiers')
        if not isinstance(text, str) or not text.strip() or len(text) > 400:
            raise ValueError('Each preview card needs 1–400 characters of script text')
        tokens = text.split()
        try:
            first, last = card['start_seconds'], card['end_seconds']
            if any(type(value) not in (int, float) or not math.isfinite(value) for value in (first, last)):
                raise ValueError
            start, end = round(first * FPS), round(last * FPS)
        except (KeyError, TypeError, ValueError):
            raise ValueError('Storyboard times must be finite numbers') from None
        if start != cursor or end - start < round(1.26 * FPS):
            raise ValueError('Storyboard must be contiguous with cuts at least 1.26 seconds apart')
        if index == 0 and (line.get('role') != 'hook' or end > 2 * FPS):
            raise ValueError('The full hook must open at frame zero and finish within two seconds')
        if index == 1 and (line.get('role') != 'answer' or end > 8 * FPS):
            raise ValueError('The answer must follow the hook and finish within eight seconds')
        if index == len(script) - 1 and line.get('role') != 'cta':
            raise ValueError('The last card must provide the CTA')
        hold = 18 if index == len(script) - 1 else 0
        voiced_frames = end - start - 9 - hold
        if voiced_frames <= 0:
            raise ValueError('Storyboard card leaves no time for its text')
        voice_start = (start + 3) / FPS
        line_duration = voiced_frames / FPS
        relative = [dict(w=token, t0=round(line_duration * number / len(tokens), 6),
                         t1=round(line_duration * (number + 1) / len(tokens), 6))
                    for number, token in enumerate(tokens)]
        aligned = [dict(w=item['w'], t0=round(voice_start + item['t0'], 6),
                        t1=round(voice_start + item['t1'], 6)) for item in relative]
        lines.append(dict(id=ident, text=text.strip(), say=line.get('say', text.strip()), role=line.get('role')))
        scenes.append(dict(id=ident, A=start / FPS, B=end / FPS, vo=voice_start,
                           dur=line_duration, words=aligned))
        words[ident], durations[ident] = relative, line_duration
        ids.add(ident)
        cursor = end
    if len(lines) < 3 or cursor != round(duration * FPS):
        raise ValueError('The storyboard must cover the full target duration')
    timeline = dict(fps=FPS, total=cursor / FPS, frames=cursor, scenes=scenes,
                    timing_source='estimated-silent-preview', preview_only=True)
    return lines, words, durations, timeline


def preview_shots(lines):
    """Use the same studio, type, safe area and mark as the production template."""
    source = '''// Generated layout fixture. Timings and silent audio are not production narration.
import React from 'react';
import { Stage, Block, Shadow, push } from '../src/three';
import { F, INK, PAPER, SUB_DARK, SUB_LIGHT, SAFE, SAFE_W, cut, type Shot, type ShotProps } from '../src/kit';
import SCRIPT from './lines.json';

const Card: React.FC<ShotProps & { index: number }> = ({ t, d, index }) => {
  const row = SCRIPT[index];
  const dark = index % 2 === 0;
  const size = row.text.length < 80 ? 70 : row.text.length < 160 ? 58 : 44;
  return <>
    <Stage dark={dark} cam={push(t, d)} target={[0, .5, 0]}>
      <group position={[0, .65, 0]} rotation={[.25, .4 + t * .18, .1]}>
        <Block size={.72} glow={index === 1 ? 1 : 0} />
      </group>
      <Shadow y={-.1} w={1.6} d={.7} opacity={.5} />
    </Stage>
    <div style={{ position: 'absolute', left: SAFE.x0 + 20, top: 1080, width: SAFE_W,
      textAlign: 'center', ...F.sans(size, 600), lineHeight: 1.15, color: dark ? PAPER : INK,
      overflowWrap: 'break-word' }}>{row.text}</div>
    <div style={{ position: 'absolute', left: SAFE.x0 + 20, top: 1500, width: SAFE_W,
      textAlign: 'center', ...F.sans(22, 500), color: dark ? SUB_DARK : SUB_LIGHT }}>
      TIMING PREVIEW · SILENT
    </div>
  </>;
};
'''
    for index in range(len(lines)):
        source += f'const S{index + 1:02}: React.FC<ShotProps> = p => <Card {{...p}} index={{{index}}} />;\n'
    source += '\nexport const SHOTS: Shot[] = [\n'
    for index, line in enumerate(lines):
        source += (f"  {{ id: 'S{index + 1:02}', at: cut('{line['id']}'), "
                   f"dark: {'true' if index % 2 == 0 else 'false'}, C: S{index + 1:02} }},\n")
    return source + '];\n'


def build_preview(draft, output, template=TEMPLATE):
    lines, words, durations, timeline = prepare_data(draft)
    template, output = Path(template).resolve(), Path(output).resolve()
    if output.exists() or output == template or template in output.parents:
        raise ValueError('Choose a new preview folder outside the source template')
    metadata = json.loads((template / 'episode/meta.json').read_text(encoding='utf-8'))
    if metadata.get('voice', {}).get('voiceId') != 'TX3LPaxmHKxFdv7VOQHJ':
        raise ValueError('Source template must preserve the existing DRACK Liam voice')
    metadata.update(
        title=draft.get('keyword', 'DRACK preview'), language='en', episode_format=draft['format'],
        production_profile='v3', duration_variant=draft['duration_variant'],
        target_duration_seconds=draft['target_duration_seconds'], fps=FPS,
        preview_only=True, audio_mode='silent-preview',
        timing=dict(lead=.1, tail=.2, endHold=.6),
        output=dict(video='out/offline-preview.mp4', srt='out/offline-preview.srt',
                    audio='audio/offline-preview.wav', cover='out/offline-preview-cover.png'),
        cover=dict(kicker='DRACK NEWS · PREVIEW', headline=[draft.get('keyword', 'Crypto FAQ')],
                   headlineSize=72, pill='Timing preview', model='block'),
    )
    # Existing audio caches and build outputs are intentionally excluded: every
    # generated fixture here is local silence and cannot consume voice credits.
    shutil.copytree(template, output, ignore=shutil.ignore_patterns(
        'node_modules', '.git', '.cache', '__pycache__', '.env', '.env.*', 'out', 'build', 'vo', 'sfx_lib'))
    for directory in (TEMPLATE / 'tools', *(parent / 'social' for parent in TEMPLATE.parents)):
        policy = directory / 'render_policy.py'
        if policy.is_file():
            shutil.copy2(policy, output / 'tools/render_policy.py')
            break
    json_write(output / 'episode/meta.json', metadata)
    json_write(output / 'episode/lines.json', lines)
    json_write(output / 'episode/build/dur.json', durations)
    json_write(output / 'episode/build/words.json', words)
    json_write(output / 'episode/build/timeline.json', timeline)
    json_write(output / 'episode/sfx.json', {'events': []})
    (output / 'episode/shots.tsx').write_text(preview_shots(lines), encoding='utf-8')
    review = copy.deepcopy(draft)
    review.update(status='draft', publish_ready=False, preview_only=True,
                  checks=dict.fromkeys(REVIEW_CHECKS, False))
    json_write(output / 'preview-manifest.json', review)
    for scene in timeline['scenes']:
        silent_wav(output / f"episode/build/wav/{scene['id']}.wav", round(scene['dur'] * FPS))
    silent_wav(output / 'public/audio/offline-preview.wav', timeline['frames'])
    cues = []
    for index, (scene, line) in enumerate(zip(timeline['scenes'], lines), 1):
        cues.append(f"{index}\n{timestamp(scene['vo'])} --> {timestamp(scene['vo'] + scene['dur'])}\n"
                    + '\n'.join(textwrap.wrap(line['text'], width=42)))
    (output / 'out').mkdir(exist_ok=True)
    (output / 'out/offline-preview.srt').write_text('\n\n'.join(cues) + '\n', encoding='utf-8')
    (output / 'PREVIEW.md').write_text(
        '# DRACK V3 timing preview\n\n'
        'This copy uses the existing DRACK studios, type, mark and local assets. '
        'The generic block is a layout fixture. Replace it with the episode visual before production.\n\n'
        'Audio is silence, word timings are estimated, and every publication check remains false. '
        'No ElevenLabs or Instagram request was made. Do not publish this preview.\n\n'
        'With the project dependencies installed, run `npm run typecheck`, then '
        '`npm run render -- out/offline-preview.mp4`. Production still requires the existing '
        'Liam narration, source verification, final visual review and quality checks.\n', encoding='utf-8')
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--draft', type=Path, required=True)
    parser.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    draft = json.loads(args.draft.read_text(encoding='utf-8'))
    output = build_preview(draft, args.output)
    print(json.dumps(dict(output=str(output), preview_only=True, api_requests=0, elevenlabs_credits=0)))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, KeyError, TypeError, OSError) as error:
        sys.exit(str(error))
