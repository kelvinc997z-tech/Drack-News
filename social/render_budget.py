"""Check the included ElevenLabs allowance before synthesizing an episode."""
import json
import math
from pathlib import Path
import re
import subprocess
import sys

from api import APIError, eleven


def main(episode):
    estimate = subprocess.check_output([sys.executable, 'tools/tts.py', '--dry-run'], cwd=episode, text=True)
    match = re.search(r'^total (\d+) characters$', estimate, re.MULTILINE)
    if not match:
        raise RuntimeError('Perkiraan karakter ElevenLabs tidak tersedia')
    characters = int(match[1])
    if characters == 0:
        return

    subscription = eleven('user/subscription')
    if subscription.get('can_extend_character_limit') is not False:
        raise RuntimeError('Status biaya di atas batas paket belum aman')
    remaining = subscription['character_limit'] - subscription['character_count']

    meta = json.loads((episode / 'episode/meta.json').read_text())
    model = next((model for model in eleven('models') if model['model_id'] == meta['voice']['model']), None)
    model = model or {}
    rates = model.get('model_rates') or {}
    multiplier = rates.get('character_cost_multiplier', model.get('character_cost_multiplier'))
    if multiplier is None:
        multiplier = model.get('token_cost_factor')
    if type(multiplier) not in (int, float) or multiplier <= 0 or not math.isfinite(multiplier):
        raise RuntimeError('Tarif kredit model ElevenLabs belum tersedia')
    required = math.ceil(characters * multiplier)
    if required > remaining:
        raise RuntimeError(f'Perkiraan kredit {required} melebihi sisa paket {remaining}')
    print(f'Perkiraan narasi {required} kredit dari sisa paket {remaining}.')


if __name__ == '__main__':
    try:
        main(Path(sys.argv[1]))
    except (APIError, RuntimeError, KeyError, ValueError, OSError, subprocess.CalledProcessError) as error:
        sys.exit(str(error))
