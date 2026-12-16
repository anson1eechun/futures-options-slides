"""第二份簡報（stock-radar）的圖。資料：../../stock-radar-sim-report 的 CSV 和 data/ 裡的日線。

用法：python3 humanize/stock-radar/charts.py
"""
import collections
import csv
import datetime as dt
import json
import re
from pathlib import Path

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle

HERE = Path(__file__).resolve().parent
DATA = HERE.parents[2] / 'stock-radar-sim-report'
OUT = HERE.parents[1] / 'trading-slides/slides/stock-radar-report/assets'
plt.rcParams['font.family'] = ['PingFang HK', 'Heiti TC']
plt.rcParams['axes.unicode_minus'] = False
csv.field_size_limit(10**9)
BG, GR, TX, MU, UP, DN, AI, RU = '#131722', '#232938', '#E6E9EF', '#8B93A7', '#F23645', '#4CAF50', '#FFD60A', '#5AA9FF'
S = 2


def fs(px):
    return px * S * 72 / 200


def rows(name):
    return list(csv.DictReader(open(DATA / name, encoding='utf-8-sig')))


def fig(w, h):
    return plt.figure(figsize=(w * S / 200, h * S / 200), dpi=200, facecolor=BG)


def clean(a, size=20):
    a.tick_params(colors=MU, labelsize=fs(size), length=0)
    for s in a.spines.values():
        s.set_visible(False)


def save(f, name):
    f.savefig(OUT / f'{name}.png', facecolor=BG)
    plt.close(f)
    print(name)


eq = collections.defaultdict(dict)
for e in rows('equity_daily.csv'):
    if e['mode'] == 'live':
        eq[e['date']][e['grp']] = e
days = sorted(eq)
X = [dt.date.fromisoformat(d) for d in days]


def month_ticks(a):
    t = [dt.date(2026, 10, 1), dt.date(2026, 10, 15), dt.date(2026, 11, 2), dt.date(2026, 11, 16), dt.date(2026, 12, 1), dt.date(2026, 12, 16)]
    a.set_xticks(t, [f'{d.month}/{d.day}' for d in t])


def equity():
    f = fig(1180, 700)
    a = f.add_axes([.075, .075, .735, .885], facecolor=BG)
    bench = [(float(eq[d]['ai']['benchmark']) / float(eq[days[0]]['ai']['benchmark']) - 1) * 100 for d in days]
    for ys, c, lab, lw, dy in (
        (bench, '#A9B1C2', '加權指數', 3, 0),
        ([(float(eq[d]['ai']['equity']) / 1e7 - 1) * 100 for d in days], AI, 'AI 組', 4, -1.15),
        ([(float(eq[d]['rule']['equity']) / 1e7 - 1) * 100 for d in days], RU, '規則組', 4, 1.0),
    ):
        a.plot(X, ys, color=c, lw=lw, solid_joinstyle='round')
        a.text(X[-1] + dt.timedelta(days=1), ys[-1] + dy, f'{lab} {ys[-1]:+.1f}%', color=c, fontsize=fs(25), va='center')
    a.axhline(0, color=MU, lw=1.5, zorder=1)
    a.grid(color=GR, lw=1, axis='y')
    a.yaxis.set_major_formatter(lambda y, _: f'{y:+.0f}%' if y else '0%')
    month_ticks(a)
    clean(a)
    save(f, 'equity')


def exposure():
    f = fig(1180, 700)
    a = f.add_axes([.075, .075, .735, .885], facecolor=BG)
    a.axvspan(dt.date(2026, 11, 3), dt.date(2026, 12, 11), color='#232938', zorder=0)
    a.text(dt.date(2026, 11, 22), 55, 'AI 組 11/3 到 12/11 完全空手', color=TX, fontsize=fs(24), ha='center', va='center')
    for g, c, lab in (('rule', RU, '規則組'), ('ai', AI, 'AI 組')):
        ys = [float(eq[d][g]['market_value']) / float(eq[d][g]['equity']) * 100 for d in days]
        a.plot(X, ys, color=c, lw=4, solid_joinstyle='round')
        a.text(X[-1] + dt.timedelta(days=1), ys[-1], f'{lab} {ys[-1]:.0f}%', color=c, fontsize=fs(25), va='center')
    a.set_ylim(-1.5, 60)
    a.grid(color=GR, lw=1, axis='y')
    a.yaxis.set_major_formatter(lambda y, _: f'{y:.0f}%')
    month_ticks(a)
    clean(a)
    save(f, 'exposure')


def kline(sym, name, start, end, buy, levels, sells, w=1110, h=554):
    R = [r for r in json.load(open(HERE / f'data/{sym}.TW.json')) if start <= r[0] <= end]
    idx = {r[0]: i for i, r in enumerate(R)}
    f = fig(w, h)
    a = f.add_axes([.02, .085, .80, .80], facecolor=BG)
    hi, lo = max([r[2] for r in R] + [y for y, _, _ in levels]), min([r[3] for r in R] + [y for y, _, _ in levels])
    pad = (hi - lo) * .07
    for i, (_, o, t, b, c, _v) in enumerate(R):
        col = UP if c >= o else DN
        a.plot([i, i], [b, t], color=col, lw=2.2, zorder=3)
        a.add_patch(Rectangle((i - .33, min(o, c)), .66, max(abs(c - o), (hi - lo) * .005), color=col, lw=0, zorder=4))
    n = len(R)
    for y, lab, c in levels:
        a.axhline(y, color=c, lw=2.2, ls=(0, (6, 4)), zorder=2)
        a.text(1.012, y, lab, transform=a.get_yaxis_transform(), color=c, fontsize=fs(22), va='center')
    d, p = buy[:2]
    i = idx[d]
    assert R[i][3] <= p <= R[i][2], (sym, buy, R[i])
    def mark(x, y, text, pos, color, marker):
        dx, dy, ha, va = pos
        a.scatter([x], [y], s=170, marker=marker, color=color, edgecolors=BG, linewidths=2.5, zorder=10)
        a.annotate(text, (x, y), xytext=(dx * .72, dy * .72), textcoords='offset points', ha=ha, va=va, color=color,
                   fontsize=fs(24), zorder=11, bbox=dict(fc=BG, ec='none', alpha=.8, pad=2))
    mark(i, p, f'{int(d[5:7])}/{int(d[8:])} 買 {p:g}', buy[2], AI, 'o')
    for d, p, t, pos in sells:
        i = idx[d]
        assert R[i][3] <= p <= R[i][2], (sym, d, p, R[i])
        mark(i, p, t, pos, '#FFFFFF', 'D')
    a.set_xlim(-1, n)
    a.set_ylim(lo - pad, hi + pad)
    step = max(1, n // 7)
    ti = list(range(0, n, step))
    a.set_xticks(ti, [f'{int(R[i][0][5:7])}/{int(R[i][0][8:])}' for i in ti])
    a.set_yticks([])
    a.grid(color=GR, lw=1, axis='x')
    clean(a)
    f.text(.022, .94, name, color=TX, fontsize=fs(27), va='center')
    save(f, f'k_{sym}')


def arbiter():
    wk = collections.defaultdict(collections.Counter)
    for d in csv.DictReader(open(DATA / 'logs/llm_debate_arbiter_bull_bear.csv', encoding='utf-8-sig')):
        if d['role'] == 'arbiter' and d['ok'] == '1':
            day = dt.date.fromisoformat(d['created_at'][:10])
            act = json.loads(re.search(r'\{.*\}', d['output'], re.S)[0])['action']
            wk[day - dt.timedelta(day.weekday())][act] += 1
    ks = sorted(wk)
    f = fig(1180, 700)
    a = f.add_axes([.03, .085, .95, .79], facecolor=BG)
    for i, k in enumerate(ks):
        buy, rej, tot = wk[k]['buy_pullback'], wk[k]['reject'] + wk[k]['wait'], sum(wk[k].values())
        share = rej / tot * 100
        a.bar(i, 100 - share, .72, color=AI, zorder=3)
        a.bar(i, share, .72, bottom=100 - share, color='#5C667A', zorder=3)
        if share >= 8:
            a.text(i, 100 - share / 2, f'{share:.0f}%', color='#FFFFFF', fontsize=fs(24), ha='center', va='center', zorder=4)
        if 100 - share >= 8:
            a.text(i, (100 - share) / 2, f'{100 - share:.0f}%', color='#17211F', fontsize=fs(24), ha='center', va='center', zorder=4)
        a.text(i, 102.5, f'{tot} 次', color=MU, fontsize=fs(20), ha='center', va='bottom')
    a.set_xticks(range(len(ks)), [f'{k.month}/{k.day}' for k in ks])
    a.set_yticks([])
    a.set_ylim(0, 108)
    a.set_xlim(-.6, len(ks) - .4)
    clean(a)
    f.text(.03, .945, '■', color=AI, fontsize=fs(26), va='center')
    f.text(.055, .945, '等拉回再買', color=TX, fontsize=fs(24), va='center')
    f.text(.185, .945, '■', color='#5C667A', fontsize=fs(26), va='center')
    f.text(.21, .945, '拒絕或再等等', color=TX, fontsize=fs(24), va='center')
    f.text(.975, .945, '每根是一週，日期是週一', color=MU, fontsize=fs(21), va='center', ha='right')
    save(f, 'arbiter')
    tot = sum((wk[k] for k in ks), collections.Counter())
    print(dict(tot))


def rule_trades():
    P = sorted((p for p in rows('positions.csv') if p['mode'] == 'live' and p['grp'] == 'rule' and p['status'] == '已平倉'), key=lambda p: -float(p['net_pnl']))
    f = fig(1180, 790)
    a = f.add_axes([.15, .012, .84, .976], facecolor=BG)
    for i, p in enumerate(P):
        v = float(p['net_pnl']) / 1e4
        a.barh(i, v, .74, color=UP if v > 0 else DN, zorder=3)
        a.text(v + (.15 if v > 0 else -.15), i, f'{v:+.1f}', color=TX, fontsize=fs(20), va='center', ha='left' if v > 0 else 'right')
        b = p['buy_date']
        a.text(-.018, i, f"{int(b[5:7])}/{int(b[8:])} {p['name']}", transform=a.get_yaxis_transform(), color=TX, fontsize=fs(20), va='center', ha='right')
    a.invert_yaxis()
    a.set_xlim(-7, 12.4)
    a.set_ylim(len(P) - .4, -.6)
    a.axvline(0, color=MU, lw=1.5, zorder=4)
    a.set_yticks([])
    a.set_xticks([])
    clean(a)
    save(f, 'rule_trades')
    print(len(P), sum(float(p['net_pnl']) for p in P), sum(float(p['net_pnl']) for p in P[:3]))


def rule_timeline():
    """五條進場規則哪段時間能用，每個點是一筆建議。停用日取自每週檢討。"""
    status = {o['rec_id']: o['status'] for o in rows('logs/portfolio_orders.csv')}
    key = (('突破前', '突破前高'), ('外資加投信', '法人連買'), ('拉回至月線', '拉回月線'), ('營收年增', '營收成長'), ('作帳', '投信作帳'))
    order = ['拉回月線', '營收成長', '法人連買', '突破前高', '投信作帳']
    pts = collections.defaultdict(lambda: collections.defaultdict(list))
    for r in rows('logs/recommendations_full.csv'):
        if r['mode'] == 'live' and r['grp'] == 'rule':
            name = next(v for k, v in key if k in r['thesis'])
            pts[name][dt.date.fromisoformat(r['issued_at'][:10])].append(status[r['id']] != 'skipped')
    first, last = dt.date(2026, 9, 24), dt.date(2026, 12, 17)
    off = {'拉回月線': dt.date(2026, 10, 31), '營收成長': dt.date(2026, 11, 7), '法人連買': dt.date(2026, 11, 14)}
    f = fig(1180, 700)
    a = f.add_axes([.125, .085, .86, .80], facecolor=BG)
    for i, n in enumerate(order):
        on = [(first, off.get(n, last))]
        if n == '投信作帳':
            on = [(first, dt.date(2026, 10, 1)), (dt.date(2026, 12, 11), last)]
        a.barh(i, (last - first).days, .74, left=first, color='#1D2331', zorder=1)
        for b, e in on:
            a.barh(i, (e - b).days, .74, left=b, color='#234A73', zorder=2)
        if n in off:
            a.text(off[n] + dt.timedelta(days=1.2), i, f'{off[n].month}/{off[n].day} 停用', color=TX, fontsize=fs(24), va='center', zorder=5)
        if n == '投信作帳':
            a.text(dt.date(2026, 11, 5), i, '只在季底前 20 天啟用', color=MU, fontsize=fs(24), va='center', ha='center', zorder=5)
        for d, v in pts[n].items():
            for j, bought in enumerate(sorted(v, reverse=True)):
                y = i + (j - (len(v) - 1) / 2) * .145
                a.scatter([d], [y], s=105, color=RU if bought else 'none', edgecolors=RU if bought else '#B4BCCB', linewidths=2.4, zorder=6)
        a.text(-.012, i, n, transform=a.get_yaxis_transform(), color=TX, fontsize=fs(26), va='center', ha='right')
    month_ticks(a)
    a.set_xlim(first - dt.timedelta(days=1), last)
    a.set_ylim(4.5, -.5)
    a.set_yticks([])
    clean(a)
    for x, fc, ec, lab in ((.13, RU, RU, '帳戶有買'), (.27, 'none', '#B4BCCB', '有建議但沒買')):
        f.text(x, .945, '●' if fc != 'none' else '○', color=ec, fontsize=fs(26), va='center')
        f.text(x + .025, .945, lab, color=TX, fontsize=fs(24), va='center')
    f.text(.465, .945, '■', color='#234A73', fontsize=fs(28), va='center')
    f.text(.49, .945, '這條規則能用的期間', color=TX, fontsize=fs(24), va='center')
    save(f, 'rule_timeline')
    print({n: (sum(map(len, pts[n].values())), sum(map(sum, pts[n].values()))) for n in order})


def cover_points():
    """封面折線：三條線畫在 1920x520 的框裡。"""
    b0 = float(eq[days[0]]['ai']['benchmark'])
    series = {'taiex': [float(eq[d]['ai']['benchmark']) / b0 - 1 for d in days],
              'ai': [float(eq[d]['ai']['equity']) / 1e7 - 1 for d in days], 'rule': [float(eq[d]['rule']['equity']) / 1e7 - 1 for d in days]}
    top, bot = .04, -.27
    for k, v in series.items():
        n = len(v) - 1
        print(k, ' '.join(f'{i * 1920 / n:.1f},{(top - y) / (top - bot) * 520:.1f}' for i, y in enumerate(v)))


if __name__ == '__main__':
    equity()
    exposure()
    arbiter()
    rule_trades()
    rule_timeline()
    kline('6672', '騰輝電子-KY 6672　日 K', '2026-09-14', '2026-10-22', ('2026-09-29', 322.5, (-18, 14, 'right', 'bottom')),
          [(425.5, '第二目標 425.5', UP), (371, '第一目標 371', UP), (279.5, '停損 279.5', DN)],
          [('2026-10-01', 376.5, '10/1 賣一半 376.5', (20, -22, 'left', 'top')), ('2026-10-02', 425.5, '10/2 賣完 425.5', (-18, 16, 'right', 'bottom'))])
    kline('3702', '大聯大 3702　日 K', '2026-09-28', '2026-11-04', ('2026-10-13', 116.5, (0, -50, 'center', 'top')),
          [(125.5, '第一目標 125.5', UP), (107.5, '停損 107.5', DN)], [('2026-10-30', 107.5, '10/30 停損 107.5', (-18, -18, 'right', 'top'))])
    kline('2412', '中華電 2412　日 K', '2026-10-07', '2026-11-10', ('2026-10-20', 152, (0, -34, 'center', 'top')),
          [(166.5, '第二目標 166.5', UP), (158.5, '第一目標 158.5', UP), (145.5, '停損 145.5', DN)],
          [('2026-10-30', 159, '10/30 賣一半 159', (0, -70, 'left', 'top')), ('2026-11-02', 161, '11/2 賣完 161', (-10, 40, 'right', 'bottom'))])
    cover_points()
