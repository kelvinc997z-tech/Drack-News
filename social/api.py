"""Credential-safe clients for the APIs used by DRACK News."""
import json
import os
import urllib.error
import urllib.parse
import urllib.request

IG = '17841472332364409'
GRAPH = 'https://graph.facebook.com/v23.0'
ELEVENLABS = 'https://api.elevenlabs.io/v1'


class APIError(RuntimeError):
    def __init__(self, service, status=None, code=None, subcode=None, detail=None):
        self.status, self.code, self.subcode = status, code, subcode
        suffix = f' HTTP {status}' if status else ''
        if code is not None:
            suffix += f' (kode {code}, subkode {subcode})'
        if detail:
            suffix += f' ({detail})'
        super().__init__(f'{service}{suffix}')


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def request(service, url, secret, header, prefix='', query=None, form=None):
    if os.environ.get('DRACK_OFFLINE', '').lower() == 'true':
        raise APIError(f'{service} dinonaktifkan dalam pengujian offline')
    value = os.environ.get(secret)
    if not value:
        raise APIError(f'GitHub Secret {secret} belum tersedia')
    if query:
        url += '?' + urllib.parse.urlencode(query)
    data = urllib.parse.urlencode(form).encode() if form is not None else None
    req = urllib.request.Request(url, data, {header: prefix + value})
    try:
        with urllib.request.build_opener(NoRedirect()).open(req, timeout=45) as response:
            return json.load(response)
    except urllib.error.HTTPError as error:
        detail = None
        try:
            payload = json.load(error)
            details = payload.get('error', {})
            code = details.get('code')
            subcode = details.get('error_subcode')
            if service == 'ElevenLabs':
                status = payload.get('detail', {}).get('status')
                allowed = ('invalid_api_key', 'missing_permissions', 'quota_exceeded', 'detected_unusual_activity',
                           'authorization_required', 'invalid_authorization', 'ip_not_allowed')
                if status in allowed:
                    detail = status
        except (ValueError, AttributeError):
            code = subcode = None
        raise APIError(service, error.code, code if type(code) is int else None,
                       subcode if type(subcode) is int else None, detail) from None
    except (OSError, ValueError):
        raise APIError(f'{service} gagal terhubung atau mengembalikan respons yang tidak valid') from None


def graph(path, form=None, **query):
    return request('Instagram Graph API', f'{GRAPH}/{path}', 'INSTAGRAM_ACCESS_TOKEN',
                   'Authorization', 'Bearer ', query, form)


def eleven(path):
    return request('ElevenLabs', f'{ELEVENLABS}/{path}', 'ELEVENLABS_API_KEY', 'xi-api-key')
