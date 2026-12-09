"""Check the production API credentials using GET requests only."""
from api import APIError, IG, eleven, graph

VOICE = 'TX3LPaxmHKxFdv7VOQHJ'
MODEL = 'eleven_v4'


def insights(media_id):
    result = {}
    for metric in ('reach', 'views', 'saved', 'shares', 'ig_reels_avg_watch_time'):
        rows = graph(f'{media_id}/insights', metric=metric)['data']
        for row in rows:
            values = row.get('values', [])
            value = values[0].get('value') if values else row.get('total_value', {}).get('value')
            if type(value) in (int, float):
                result[metric] = value
    return result


def subscription():
    info = eleven('user/subscription')
    limit, used = info['character_limit'], info['character_count']
    return limit, used, info.get('can_extend_character_limit')


def print_instagram_permissions():
    permissions = (
        'instagram_basic',
        'instagram_manage_insights',
        'instagram_content_publish',
        'pages_read_engagement',
    )
    try:
        rows = graph('me/permissions', fields='permission,status', limit=100)['data']
        statuses = {row['permission']: row['status'] for row in rows}
    except APIError as error:
        print(f'Instagram izin token: {error}')
        return
    except (KeyError, TypeError):
        print('Instagram izin token: respons tidak lengkap')
        return
    for permission in permissions:
        status = statuses.get(permission)
        print(f'Instagram izin {permission}: {status if status in ("granted", "declined", "expired") else "tidak tercantum"}')


def main():
    print_instagram_permissions()
    checks = (
        ('Instagram akun', account_summary),
        ('Instagram batas publikasi', lambda: graph(f'{IG}/content_publishing_limit', fields='quota_usage')['data']),
        ('Instagram Insights akun', lambda: graph(f'{IG}/insights', metric='reach',
                                                  period='day', metric_type='total_value')['data'] is not None),
        ('Instagram Insights Reel', check_reel),
        ('ElevenLabs kuota', quota_summary),
        ('ElevenLabs suara Liam', lambda: eleven(f'voices/{VOICE}')['voice_id'] == VOICE),
        ('ElevenLabs model', model_summary),
    )
    ok = True
    for label, check in checks:
        try:
            value = check()
            print(f'{label}: {value}')
            ok = ok and value is not False
        except APIError as error:
            print(f'{label}: {error}')
            ok = False
        except (KeyError, TypeError, ValueError):
            print(f'{label}: respons tidak lengkap')
            ok = False
    return 0 if ok else 1


def account_summary():
    account = graph(IG, fields='username,followers_count,media_count')
    return f'@{account["username"]}, {int(account["followers_count"])} followers, {int(account["media_count"])} postingan'


def check_reel():
    media = graph(f'{IG}/media', fields='id,media_product_type', limit=25)['data']
    reel = next((item for item in media if item.get('media_product_type') == 'REELS'), None)
    if reel is None:
        return False
    return bool(insights(reel['id']))


def quota_summary():
    limit, used, overage = subscription()
    return f'terpakai {used}, batas {limit}, sisa {max(0, limit - used)}, overage {overage}'


def model_summary():
    model = next((item for item in eleven('models') if item['model_id'] == MODEL), None)
    return bool(model and model.get('can_do_text_to_speech'))


if __name__ == '__main__':
    raise SystemExit(main())
