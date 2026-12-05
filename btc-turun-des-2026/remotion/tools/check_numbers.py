"""Independent check of every real-data number the Remotion shots print (recomputed here from the raw JSON, not from src/).
Run: python3 tools/check_numbers.py   → prints the values the frames must show."""
import json, os
D = json.load(open(os.path.join(os.path.dirname(__file__), '../../data/btcusdt_binance_15m_24h.json')))
R = D['rows']; usd = lambda n: '$' + f'{round(n):,}'.replace(',', '.')
c = [r[4] for r in R]
k = next(i for i in range(1, len(R)) if c[i - 1] >= 50000 > c[i])
print('09 first 15m close below $50.000:', R[k][0], usd(c[k]), 'low', usd(R[k][3]), '| previous close', R[k - 1][0], usd(c[k - 1]))
f = lambda hh: next(r for r in R if r[0] == f'2026-12-04T{hh}:00Z')
print('10 open 22:30:', usd(f('22:30')[1]), '| lows 22:30/22:45/23:00:', usd(f('22:30')[3]), usd(f('22:45')[3]), usd(f('23:00')[3]))
hi = max(R, key=lambda r: r[2]); lo = min(R, key=lambda r: r[3])
print('12 high', usd(hi[2]), hi[0], '| low', usd(lo[3]), lo[0], '| last close', usd(c[-1]), R[-1][0],
      '| change', f'{(c[-1] / c[0] - 1) * 100:+.1f}%'.replace('.', ','), '| summary', D['summary'])
