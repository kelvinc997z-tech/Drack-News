"""Shared paths and helpers for the tools. Everything an episode changes lives in episode/; generated files go to episode/build/."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EP = os.path.join(ROOT, 'episode')
BUILD = os.path.join(EP, 'build')
WAV = os.path.join(BUILD, 'wav')                       # trimmed voice takes, rebuilt offline from the cache (not committed)
META = json.load(open(os.path.join(EP, 'meta.json'), encoding='utf-8'))
LINES = json.load(open(os.path.join(EP, 'lines.json'), encoding='utf-8'))


def path(rel):                                         # meta.json paths are relative to the template root
    return os.path.join(ROOT, rel)


def load(name, default=None):
    p = os.path.join(BUILD, name)
    return json.load(open(p, encoding='utf-8')) if os.path.exists(p) else default


def save(name, data):
    os.makedirs(BUILD, exist_ok=True)
    json.dump(data, open(os.path.join(BUILD, name), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
