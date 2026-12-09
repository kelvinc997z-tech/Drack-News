"""Fit a target episode to whole frames using the existing closing hold."""
import json
from pathlib import Path
import sys


def fit_end_hold(meta, timeline):
    target = meta.get('target_duration_seconds')
    if target is None:
        return False
    if type(target) is not int or target != 60 or timeline['fps'] != 30:
        raise ValueError('Target episode rutin perlu 60 detik pada 30 fps')

    timing = meta.setdefault('timing', {})
    hold = timing.get('endHold', 1.6) + (target * 30 - timeline['frames']) / 30
    if not 0.6 <= hold <= 3:
        raise ValueError('Sesuaikan panjang naskah atau jeda agar kartu penutup tetap 0,6–3 detik')
    timing['endHold'] = round(hold, 8)
    return True


if __name__ == '__main__':
    path = Path('episode/meta.json')
    meta = json.loads(path.read_text())
    if meta.get('target_duration_seconds') is not None:
        timeline = json.loads(Path('episode/build/timeline.json').read_text())
        try:
            fit_end_hold(meta, timeline)
        except ValueError as error:
            sys.exit(str(error))
        path.write_text(json.dumps(meta, ensure_ascii=False, indent=2) + '\n')
