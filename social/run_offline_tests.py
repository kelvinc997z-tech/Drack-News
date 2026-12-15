#!/usr/bin/env python3
"""Run the DRACK regression suite with network access and paid API clients disabled."""
import os
from pathlib import Path
import socket
import sys
import unittest
from unittest.mock import patch


def blocked(*args, **kwargs):
    raise AssertionError('Network access is forbidden in the DRACK offline test suite')


def main():
    os.environ['DRACK_OFFLINE'] = 'true'
    for name in ('INSTAGRAM_ACCESS_TOKEN', 'ELEVENLABS_API_KEY', 'GH_TOKEN', 'GITHUB_TOKEN'):
        os.environ.pop(name, None)
    folder = Path(__file__).resolve().parent
    sys.path.insert(0, str(folder))
    with patch('socket.create_connection', blocked), patch.object(socket.socket, 'connect', blocked), \
            patch.object(socket.socket, 'connect_ex', blocked):
        suite = unittest.defaultTestLoader.discover(str(folder), pattern='test_*.py')
        result = unittest.TextTestRunner(verbosity=2).run(suite)
    return 0 if result.wasSuccessful() else 1


if __name__ == '__main__':
    sys.exit(main())
