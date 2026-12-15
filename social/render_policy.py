"""Shared duration rules for legacy DRACK episodes and explicit V3 experiments.

No API calls are made here. Video inspection uses the local ffprobe executable.
"""
import argparse
import json
import math
from pathlib import Path
import subprocess
import sys


def finite_number(value):
    return type(value) in (int, float) and math.isfinite(value)


def duration_bounds(metadata, *, transition_day=False):
    """Return inclusive seconds without changing legacy publication windows."""
    kind = metadata.get('format', metadata.get('episode_format'))
    profile = metadata.get('production_profile', 'legacy')
    if profile == 'v3':
        variant = metadata.get('duration_variant')
        if kind == 'Crypto FAQ' and variant == 'short':
            return 18, 22
        if kind in ('Crypto FAQ', 'Crypto News') and variant == 'standard':
            return 30, 35
        raise ValueError('Profil V3 perlu format dan varian durasi yang cocok')
    if profile != 'legacy':
        raise ValueError('Profil produksi tidak dikenal')
    if kind == 'Crypto FAQ':
        return 30, 45
    if kind == 'Crypto News':
        return (35, 55) if transition_day else (59.99, 60.01)
    if metadata.get('target_duration_seconds') == 60:
        return 59.99, 60.01
    return 35, 55


def validate_duration(metadata, actual_duration, *, fps=30, frame_count=None, transition_day=False):
    """Validate a measured video; a declared target must fit whole 30 fps frames."""
    if not finite_number(fps) or fps != 30:
        raise ValueError('Reel perlu 30 fps')
    if not finite_number(actual_duration) or actual_duration <= 0:
        raise ValueError('Durasi video harus berupa angka positif yang valid')
    minimum, maximum = duration_bounds(metadata, transition_day=transition_day)
    if not minimum <= actual_duration <= maximum:
        raise ValueError(f'Durasi video perlu {minimum:g}–{maximum:g} detik')
    target = metadata.get('target_duration_seconds')
    if target is not None:
        if not finite_number(target) or not minimum <= target <= maximum:
            raise ValueError('Target durasi berada di luar rentang profil')
        if metadata.get('production_profile', 'legacy') == 'legacy':
            if metadata.get('format', metadata.get('episode_format')) == 'Crypto FAQ' or target != 60:
                raise ValueError('Target durasi legacy hanya mendukung episode 60 detik')
        target_frames = target * fps
        if not math.isclose(target_frames, round(target_frames), abs_tol=1e-7):
            raise ValueError('Target durasi harus cocok dengan frame utuh')
        if abs(actual_duration - target) > 0.5 / fps + 1e-7:
            raise ValueError('Durasi hasil render berbeda dari target')
        if frame_count is not None and frame_count != round(target_frames):
            raise ValueError('Jumlah frame hasil render berbeda dari target')
    if frame_count is not None:
        if type(frame_count) is not int or frame_count <= 0:
            raise ValueError('Jumlah frame video tidak valid')
        if abs(frame_count / fps - actual_duration) > 1 / fps + 1e-7:
            raise ValueError('Durasi video dan jumlah frame tidak konsisten')


def validate_video(metadata, video):
    """Inspect local bytes, including encoded dimensions and frame rate."""
    if (metadata.get('production_profile', 'legacy') == 'legacy'
            and metadata.get('format', metadata.get('episode_format')) == 'Crypto News'
            and metadata.get('target_duration_seconds') != 60):
        raise ValueError('Crypto News legacy perlu target_duration_seconds 60')
    raw = subprocess.check_output([
        'ffprobe', '-v', 'error', '-select_streams', 'v:0',
        '-show_entries', 'stream=width,height,r_frame_rate,nb_frames,duration:format=duration',
        '-of', 'json', str(video),
    ], text=True)
    info = json.loads(raw)
    stream = info['streams'][0]
    if (stream['width'], stream['height']) != (1080, 1920):
        raise ValueError('Reel perlu format 1080×1920')
    numerator, denominator = (float(part) for part in stream['r_frame_rate'].split('/'))
    if denominator == 0:
        raise ValueError('Frame rate video tidak valid')
    fps = numerator / denominator
    duration = float(stream.get('duration') or info['format']['duration'])
    frames = stream.get('nb_frames')
    frames = int(frames) if frames is not None and frames != 'N/A' else None
    if metadata.get('target_duration_seconds') is not None and frames is None:
        raise ValueError('Jumlah frame belum tersedia untuk memeriksa target durasi')
    validate_duration(metadata, duration, fps=fps, frame_count=frames)
    return dict(width=1080, height=1920, fps=fps, duration_seconds=duration, frames=frames)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('metadata', type=Path)
    parser.add_argument('--video', type=Path, required=True)
    parser.add_argument('--allow-preview', action='store_true',
                        help='Inspect an explicitly silent preview; this does not approve publication')
    args = parser.parse_args()
    metadata = json.loads(args.metadata.read_text(encoding='utf-8'))
    if (metadata.get('preview_only') or metadata.get('audio_mode') == 'silent-preview') and not args.allow_preview:
        raise ValueError('Preview offline tidak boleh diperlakukan sebagai video produksi')
    print(json.dumps(validate_video(metadata, args.video), ensure_ascii=False))


if __name__ == '__main__':
    try:
        main()
    except (ValueError, KeyError, IndexError, OSError, subprocess.CalledProcessError) as error:
        sys.exit(str(error))
