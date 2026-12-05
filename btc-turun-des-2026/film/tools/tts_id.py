"""Indonesian edge-tts through core/tts/tts_zh.py (unchanged), with the session's proxy CA added to edge-tts's own SSL context.
TLS verification stays on: the proxy CA bundle is only *added* to the trusted roots.
Usage (from the library root): .venv/bin/python films/btc-turun-des-2026/tools/tts_id.py <lines.json> <out_dir> --voice id-ID-ArdiNeural [--rate +0%]"""
import os, sys, runpy
import edge_tts.network as N
ca = os.environ.get('SSL_CERT_FILE') or '/root/.ccr/ca-bundle.crt'
if os.path.exists(ca): N.SSL_CTX.load_verify_locations(cafile=ca)
lib = os.environ.get('LIB') or os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
sys.argv = [os.path.join(lib, 'core/tts/tts_zh.py')] + sys.argv[1:]
runpy.run_path(sys.argv[0], run_name='__main__')
