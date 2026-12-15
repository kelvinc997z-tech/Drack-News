"""Persist the publishing journal on a private GitHub branch using non-forced Git pushes."""
import json
import os
import subprocess

REF = 'refs/heads/drack-v2-state'


def git(*args, input=None):
    if os.environ.get('DRACK_OFFLINE', '').lower() == 'true' and any(
            argument in ('ls-remote', 'fetch', 'push') for argument in args):
        raise RuntimeError('Akses jurnal GitHub dinonaktifkan dalam pengujian offline')
    result = subprocess.run(['git', *args], input=input, text=True, capture_output=True)
    if result.returncode:
        raise RuntimeError(f'Git {args[0]} gagal untuk jurnal publikasi')
    return result.stdout.strip()


class Journal:
    def __init__(self):
        remote = git('ls-remote', 'origin', REF)
        self.head = remote.split()[0] if remote else None
        self.data = {'posts': {}, 'reports': {}}
        if self.head:
            git('fetch', '--no-tags', 'origin', self.head)
            self.data = json.loads(git('show', f'{self.head}:state.json'))

    def save(self):
        blob = git('hash-object', '-w', '--stdin', input=json.dumps(self.data, ensure_ascii=False, sort_keys=True) + '\n')
        tree = git('mktree', input=f'100644 blob {blob}\tstate.json\n')
        parents = ['-p', self.head] if self.head else []
        commit = git('-c', 'user.name=DRACK News Agent', '-c', 'user.email=actions@users.noreply.github.com',
                     'commit-tree', tree, *parents, '-m', 'Update DRACK campaign journal')
        git('push', 'origin', f'{commit}:{REF}')
        self.head = commit
