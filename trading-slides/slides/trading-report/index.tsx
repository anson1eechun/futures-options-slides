import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';
import type { ReactNode } from 'react';
import c2368_1215 from './assets/2368_1215.png';
import c2609_1105 from './assets/2609_1105.png';
import c8021_1022 from './assets/8021_1022.png';
import c8021_1105 from './assets/8021_1105.png';
import c8021_1126 from './assets/8021_1126.png';
import c8046_1022 from './assets/8046_1022.png';
import c8046_1105 from './assets/8046_1105.png';
import ev_overview from './assets/ev_overview.png';
import ev_fut_pl from './assets/ev_fut_pl.png';
import ev_n_sp from './assets/ev_n_sp.png';
import ev_mi5_1008 from './assets/ev_mi5_1008.png';
import ev_bfi_1008 from './assets/ev_bfi_1008.png';
import ev_n_cpi2 from './assets/ev_n_cpi2.png';
import ev_fut_1015 from './assets/ev_fut_1015.png';
import ev_n_ten from './assets/ev_n_ten.png';
import ev_bfi_1021 from './assets/ev_bfi_1021.png';
import ev_n_typhoon from './assets/ev_n_typhoon.png';
import ev_rev_8046 from './assets/ev_rev_8046.png';
import ev_rev_8046b from './assets/ev_rev_8046b.png';
import ev_n_ftnnrev from './assets/ev_n_ftnnrev.png';
import ev_n_ftnntp from './assets/ev_n_ftnntp.png';
import ev_n_abf from './assets/ev_n_abf.png';
import ev_per_8046 from './assets/ev_per_8046.png';
import ev_ins_8046a from './assets/ev_ins_8046a.png';
import ev_rev_8021 from './assets/ev_rev_8021.png';
import ev_per_8021 from './assets/ev_per_8021.png';
import ema8046 from './assets/ema_8046.png';
import ema8021 from './assets/ema_8021.png';
import ev_ins_8046b from './assets/ev_ins_8046b.png';
import ev_ins_8021 from './assets/ev_ins_8021.png';
import ev_n_scfi from './assets/ev_n_scfi.png';
import ev_rev_2609 from './assets/ev_rev_2609.png';
import ev_per_2609 from './assets/ev_per_2609.png';
import ev_ins_2609 from './assets/ev_ins_2609.png';
import ev_rev_8021b from './assets/ev_rev_8021b.png';
import ev_ins_8021b from './assets/ev_ins_8021b.png';
import ev_mi5_1126 from './assets/ev_mi5_1126.png';
import ev_n_1207 from './assets/ev_n_1207.png';
import ev_n_fed from './assets/ev_n_fed.png';
import ev_n_ltn from './assets/ev_n_ltn.png';
import ev_mi5_1208 from './assets/ev_mi5_1208.png';
import ev_pc_1207 from './assets/ev_pc_1207.png';
import ev_oi_1008 from './assets/ev_oi_1008.png';
import ev_oi_1022 from './assets/ev_oi_1022.png';
import ev_oi_1117 from './assets/ev_oi_1117.png';
import ev_oi_1207 from './assets/ev_oi_1207.png';
import ev_per_2368a from './assets/ev_per_2368a.png';
import ev_per_2368b from './assets/ev_per_2368b.png';
import ev_rev_2368 from './assets/ev_rev_2368.png';
import ev_ins_2368 from './assets/ev_ins_2368.png';
import mxf1022 from './assets/mxf_1022.png';
import mxf1118 from './assets/mxf_1118.png';
import taiex from './assets/taiex.png';
import txf1008 from './assets/txf_1008.png';
import txf1021 from './assets/txf_1021.png';
import txf1208 from './assets/txf_1208.png';
import txf1216 from './assets/txf_1216.png';

export const design: DesignSystem = {
  palette: { bg: '#F4F6F5', text: '#17211F', accent: '#FFD60A' },
  fonts: {
    display: '"PingFang TC", "Microsoft JhengHei", "Noto Sans TC", sans-serif',
    body: '"PingFang TC", "Microsoft JhengHei", "Noto Sans TC", sans-serif',
  },
  typeScale: { hero: 132, body: 28 },
  radius: 0,
};

// Extra palette outside the DesignSystem shape. 台股慣例：紅漲（賺）綠跌（賠）。
const muted = '#5C6B67';
const rule = '#CBD3D0';
const ink = '#131722'; // 和 K 線圖同一個底色
const gain = '#D0202E';
const loss = '#0B7A4B';

/** 學號只放在本機的 .env.local，公開網頁版不會顯示。 */
const STUDENT_ID: string = import.meta.env.VITE_STUDENT_ID ?? '';

const fill = {
  width: '100%',
  height: '100%',
  position: 'relative',
  background: 'var(--osd-bg)',
  color: 'var(--osd-text)',
  fontFamily: 'var(--osd-font-body)',
  fontVariantNumeric: 'tabular-nums',
} as const;

/* ---------- shared pieces ---------- */

const PageNo = ({ color = muted }: { color?: string }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <span style={{ position: 'absolute', right: 80, top: 1002, fontSize: 22, lineHeight: '30px', color }}>
      {current} / {total}
    </span>
  );
};

const Frame = ({ title, source, children }: { title: string; source: string; children: ReactNode }) => (
  <div style={fill}>
    <h2
      style={{
        position: 'absolute',
        left: 80,
        top: 60,
        width: 1760,
        margin: 0,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 52,
        fontWeight: 700,
        lineHeight: '68px',
      }}
    >
      {title}
    </h2>
    {children}
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>
      {source}
    </p>
    <PageNo />
  </div>
);

const Heading = ({ children }: { children: string }) => (
  <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>{children}</h3>
);

/** 一條理由：左邊是依據的種類，右邊是內容。 */
const Reason = ({ tag, children }: { tag: string; children: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
    <span style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>{tag}</span>
    <span style={{ fontSize: 30, lineHeight: '44px' }}>{children}</span>
  </div>
);

const Review = ({ children }: { children: string }) => (
  <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>{children}</p>
);

const Fact = ({ label, value, color = 'var(--osd-text)' }: { label: string; value: string; color?: string }) => (
  <div style={{ flex: 1 }}>
    <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>{label}</div>
    <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color }}>{value}</div>
  </div>
);

const LEGEND_TV = '黃線：我的成交價　黃點：成交的時間　白帶：EMA144/169　紅帶：EMA576/676（Vegas 通道）';
const LEGEND_BUY = '黃線：我的成交價　黃點：成交的時間　藍線：VWAP';
const LEGEND_SETTLE = '黃線：最後結算價　藍線：VWAP';

/** 幹話專用。 */
const Os = ({ left = 80, top = 936, width = 1110, children }: { left?: number; top?: number; width?: number; children: string }) => (
  <p style={{ position: 'absolute', left, top, width, margin: 0, fontSize: 28, lineHeight: '42px' }}>
    <span style={{ color: muted }}>內心 OS：</span>
    {children}
  </p>
);

/** 查證截圖：上面寫它證明哪句話、從哪裡查的，下面是截圖。 */
const Shot = ({ w, h, src, claim, from }: { w: number; h: number; src: string; claim: string; from: string }) => (
  <div style={{ width: w }}>
    <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>{claim}</div>
    <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>{from}</div>
    <img src={src} alt={`${claim}（${from}）`} style={{ display: 'block', width: w, height: h, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
  </div>
);

const Column = ({ left, width, children }: { left: number; width: number; children: ReactNode }) => (
  <div style={{ position: 'absolute', left, top: 150, width, display: 'flex', flexDirection: 'column', gap: 22 }}>{children}</div>
);

/** 單筆交易頁：左邊 K 線圖和四個數字，右邊理由和檢討。 */
const Trade = ({
  title,
  chart,
  alt,
  legend,
  facts,
  reasons,
  reviews,
  reasonTitle = '進場理由',
  os,
  source,
}: {
  title: string;
  chart: string;
  alt: string;
  legend: string;
  facts: ReactNode;
  reasons: ReactNode;
  reviews: ReactNode;
  reasonTitle?: string;
  os?: string;
  source: string;
}) => (
  <Frame title={title} source={source}>
    <img src={chart} alt={alt} style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>
      {legend}
    </p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      {facts}
    </div>
    {os && <Os>{os}</Os>}
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <Heading>{reasonTitle}</Heading>
      {reasons}
      <div style={{ height: 2, background: rule, margin: '30px 0 26px' }} />
      <Heading>結果與檢討</Heading>
      {reviews}
    </div>
  </Frame>
);

/* ---------- 封面 ---------- */

const Cover: Page = () => (
  <div style={{ ...fill, background: ink, color: '#F4F6F5' }}>
    <svg viewBox="0 0 1920 600" style={{ position: 'absolute', left: 0, top: 440, width: 1920, height: 600 }} role="img" aria-label="加權指數 9 月 21 日到 12 月 16 日收盤走勢">
      <polyline
        points="0.0,91.5 33.7,88.6 67.4,75.9 101.1,80.6 134.7,94.6 168.4,83.6 202.1,69.0 235.8,64.7 269.5,20.8 303.2,16.9 336.8,17.5 370.5,35.0 404.2,35.4 437.9,69.4 471.6,59.3 505.3,118.0 538.9,113.0 572.6,123.3 606.3,142.0 640.0,120.9 673.7,150.9 707.4,149.0 741.1,115.7 774.7,139.4 808.4,180.3 842.1,190.7 875.8,247.8 909.5,260.5 943.2,309.3 976.8,375.6 1010.5,306.2 1044.2,268.9 1077.9,214.2 1111.6,255.5 1145.3,234.8 1178.9,328.2 1212.6,361.8 1246.3,358.2 1280.0,420.8 1313.7,505.7 1347.4,478.1 1381.1,360.7 1414.7,429.0 1448.4,395.1 1482.1,389.6 1515.8,325.4 1549.5,310.5 1583.2,320.7 1616.8,292.6 1650.5,330.9 1684.2,404.5 1717.9,401.3 1751.6,413.5 1785.3,404.8 1818.9,478.0 1852.6,470.4 1886.3,503.2 1920.0,476.1"
        fill="none"
        stroke="#7C8798"
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <circle cx={370.5} cy={35} r={13} fill="#FFD60A" />
      <circle cx={673.7} cy={150.9} r={13} fill="#FFD60A" />
      <circle cx={943.2} cy={309.3} r={13} fill="#FFD60A" />
      <circle cx={1448.4} cy={395.1} r={13} fill="#FFD60A" />
      <circle cx={1717.9} cy={401.3} r={13} fill="#FFD60A" />
      <circle cx={1886.3} cy={503.2} r={13} fill="#FFD60A" />
    </svg>
    <h1
      style={{
        position: 'absolute',
        left: 100,
        top: 96,
        width: 1700,
        margin: 0,
        fontFamily: 'var(--osd-font-display)',
        fontSize: 'var(--osd-size-hero)',
        fontWeight: 700,
        lineHeight: '170px',
      }}
    >期貨與選擇權實務交易報告</h1>
    <p style={{ position: 'absolute', left: 104, top: 280, width: 1500, margin: 0, fontSize: 44, lineHeight: '62px', color: '#D5DAE1' }}>
      {''}<br />{''}
    </p>
    <p style={{ position: 'absolute', left: 104, top: 884, width: 900, margin: 0, fontSize: 30, lineHeight: '44px', color: '#D5DAE1' }}>
      期貨與選擇權實務　期末報告
    </p>
    <p style={{ position: 'absolute', left: 104, top: 930, width: 900, margin: 0, fontSize: 30, lineHeight: '44px', color: '#D5DAE1' }}>
      資訊四丁　李鈞盛{STUDENT_ID && `　${STUDENT_ID}`}
    </p>
    <p style={{ position: 'absolute', left: 104, top: 994, width: 1100, margin: 0, fontSize: 22, lineHeight: '32px', color: '#9AA3B2' }}>
      灰線：加權指數每日收盤（9/21 到 12/16）　黃點：我進場的日子
    </p>
  </div>
);

/* ---------- 總結果 ---------- */

const Bar = ({ label, value, width, color }: { label: string; value: string; width: number; color: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', height: 84 }}>
    <span style={{ width: 170, fontSize: 30, lineHeight: '42px' }}>{label}</span>
    <div style={{ width, height: 48, background: color }} />
    <span style={{ width: 170, marginLeft: 18, fontSize: 32, lineHeight: '44px', fontWeight: 700, color }}>{value}</span>
  </div>
);

const Result: Page = () => (
  <Frame
    title="1,000 萬剩 643 萬，幾乎都虧在期貨、南電和尖點"
    source="資料：股市大富翁帳戶頁，12/16 收盤後。損益含手續費和稅，還沒賣的股票用 12/16 收盤價計算。"
  >
    <div style={{ position: 'absolute', left: 80, top: 190, width: 560 }}>
      <div style={{ fontSize: 30, lineHeight: '42px', color: muted }}>總損益</div>
      <div style={{ fontSize: 104, lineHeight: '130px', fontWeight: 700, color: loss }}>-357 萬</div>
      <div style={{ height: 2, background: rule, margin: '40px 0 34px' }} />
      <div style={{ fontSize: 30, lineHeight: '42px', color: muted }}>我的報酬率</div>
      <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700, color: loss }}>-35.7%</div>
      <div style={{ fontSize: 30, lineHeight: '42px', color: muted, marginTop: 34 }}>同期加權指數</div>
      <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700 }}>-26.0%</div>
      <p style={{ margin: '16px 0 0', fontSize: 28, lineHeight: '42px' }}>10/7 收 49,806，12/16 收 36,867</p>
    </div>
    <div style={{ position: 'absolute', left: 760, top: 190, width: 1080 }}>
      <div style={{ fontSize: 30, lineHeight: '42px', color: muted, marginBottom: 24 }}>各商品損益（萬元）</div>
      <Bar label="10 月大台" value="-118.4" width={700} color={loss} />
      <Bar label="南電" value="-115.8" width={685} color={loss} />
      <Bar label="尖點" value="-50.2" width={297} color={loss} />
      <Bar label="12 月大台" value="-43.6" width={258} color={loss} />
      <Bar label="11 月小台" value="-34.9" width={206} color={loss} />
      <Bar label="陽明" value="-1.1" width={7} color={loss} />
      <Bar label="金像電" value="+7.3" width={43} color={gain} />
    </div>
    <Os top={912} width={1760}>說輸給大盤太難聽，我是跌得比大盤快。</Os>
  </Frame>
);

/* ---------- 大盤背景 ---------- */

const Market: Page = () => (
  <Frame title="六次進場，大盤一次比一次低" source="資料：證交所加權指數日線，K 線為紅漲綠跌。">
    <img src={taiex} alt="加權指數日 K 線，標出六次進場日和四個重大事件" style={{ position: 'absolute', left: 80, top: 158, width: 1760, height: 655 }} />
    <div style={{ position: 'absolute', left: 80, top: 850, width: 1760, display: 'flex', gap: 24 }}>
      <Fact label="10/8 指數收盤" value="49,313" />
      <Fact label="10/22" value="46,041" />
      <Fact label="11/5" value="41,574" />
      <Fact label="11/26" value="39,152" />
      <Fact label="12/8" value="38,977" />
      <Fact label="12/15" value="36,102" />
    </div>
  </Frame>
);

/* ---------- 策略 ---------- */

const RuleRow = ({ what, how, did }: { what: string; how: string; did: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '170px 690px 820px', columnGap: 40, padding: '23px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
    <span style={{ fontWeight: 700 }}>{what}</span>
    <span>{how}</span>
    <span>{did}</span>
  </div>
);

const Strategy: Page = () => (
  <Frame title="策略：只做多，等拉回到支撐附近才買" source="EMA 是指數移動平均；VWAP 是當天的成交量加權平均價。委買委賣比用證交所每 5 秒委託統計。">
    <div style={{ position: 'absolute', left: 80, top: 176, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '170px 690px 820px', columnGap: 40, paddingBottom: 14, fontSize: 26, lineHeight: '38px', color: muted }}>
        <span>看什麼</span>
        <span>怎麼用</span>
        <span>這學期實際做到的</span>
      </div>
      <RuleRow what="技術面" how="日線看月線、季線和 Vegas 通道（EMA144/169、576/676），5 分 K 看 VWAP" did="有等拉回才買，但跌破支撐時沒有馬上出場" />
      <RuleRow what="籌碼面" how="三大法人買賣超、外資台指期未平倉" did="外資轉買就進場，沒理會期貨淨空單一直增加" />
      <RuleRow what="基本面" how="月營收年增率、本益比、股價淨值比" did="挑到營收成長的公司，但南電和尖點買在本益比 100 倍以上" />
      <RuleRow what="消息面" how="CPI、PCE、聯準會利率、財報、法人報告" did="10/14 CPI 和 12/10 升息公布前都沒有減碼" />
      <RuleRow what="委託力道" how="早上 9:30 的累計委買張數除以委賣張數" did="六個進場日都在 1.47 以上，漲跌都一樣，參考價值不高" />
      <RuleRow what="出場" how="現股跌破日線 Vegas 通道就賣，期貨抱到結算" did="沒有事先寫好停損價" />
    </div>
  </Frame>
);

/* ---------- 交易紀錄 ---------- */

const rowGrid = { display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' } as const;

const HeadRow = ({ last }: { last: string }) => (
  <div style={{ ...rowGrid, borderTop: 'none', height: 50, fontSize: 24, color: muted }}>
    <span>日期</span>
    <span>時間</span>
    <span>商品</span>
    <span>類別</span>
    <span style={{ textAlign: 'right' }}>成交價</span>
    <span style={{ textAlign: 'right' }}>數量</span>
    <span style={{ textAlign: 'right' }}>{last}</span>
  </div>
);

const LogRow = ({ d, t, item, kind, price, qty, cash }: { d: string; t: string; item: string; kind: string; price: string; qty: string; cash: string }) => (
  <div style={rowGrid}>
    <span>{d}</span>
    <span>{t}</span>
    <span>{item}</span>
    <span>{kind}</span>
    <span style={{ textAlign: 'right' }}>{price}</span>
    <span style={{ textAlign: 'right' }}>{qty}</span>
    <span style={{ textAlign: 'right' }}>{cash}</span>
  </div>
);

const Log: Page = () => (
  <Frame title="16 筆紀錄，沒有一筆放空" source="資料：股市大富翁的交易紀錄，時間是平台上的成交時間。">
    <div style={{ position: 'absolute', left: 80, top: 170, width: 840 }}>
      <Heading>期貨 7 筆</Heading>
      <HeadRow last="保證金" />
      <LogRow d="10/8" t="11:24" item="大台 202610" kind="新倉買進" price="49,607" qty="1 口" cash="701,000" />
      <LogRow d="10/8" t="11:24" item="大台 202610" kind="新倉買進" price="49,607" qty="1 口" cash="701,000" />
      <LogRow d="10/21" t="15:26" item="大台 202610" kind="結算" price="46,650" qty="2 口" cash="0" />
      <LogRow d="10/22" t="09:46" item="小台 202611" kind="新倉買進" price="47,000" qty="1 口" cash="175,250" />
      <LogRow d="11/18" t="15:01" item="小台 202611" kind="結算" price="40,024" qty="1 口" cash="0" />
      <LogRow d="12/8" t="10:45" item="大台 202612" kind="新倉買進" price="39,013" qty="1 口" cash="701,000" />
      <LogRow d="12/16" t="15:01" item="大台 202612" kind="結算" price="36,834" qty="1 口" cash="0" />
      <p style={{ margin: '34px 0 0', fontSize: 28, lineHeight: '42px' }}>
        大台一點 200 元，小台一點 50 元。三次都抱到結算。
      </p>
    </div>
    <div style={{ position: 'absolute', left: 1000, top: 170, width: 840 }}>
      <Heading>現股 9 筆</Heading>
      <HeadRow last="收付金額" />
      <LogRow d="10/22" t="10:01" item="南電 8046" kind="買進" price="1,340" qty="2 張" cash="-2,683,820" />
      <LogRow d="10/22" t="10:35" item="尖點 8021" kind="買進" price="509" qty="2 張" cash="-1,019,450" />
      <LogRow d="11/5" t="10:27" item="南電 8046" kind="賣出" price="1,030" qty="1 張" cash="+1,025,442" />
      <LogRow d="11/5" t="10:28" item="尖點 8021" kind="賣出" price="350.5" qty="1 張" cash="+348,949" />
      <LogRow d="11/5" t="10:29" item="陽明 2609" kind="買進" price="60.9" qty="1 張" cash="-60,987" />
      <LogRow d="11/5" t="10:30" item="陽明 2609" kind="買進" price="60.9" qty="1 張" cash="-60,987" />
      <LogRow d="11/26" t="11:04" item="尖點 8021" kind="買進" price="254" qty="1 張" cash="-254,362" />
      <LogRow d="12/15" t="10:54" item="金像電 2368" kind="買進" price="625" qty="2 張" cash="-1,251,781" />
      <LogRow d="12/15" t="10:54" item="金像電 2368" kind="買進" price="625" qty="1 張" cash="-625,891" />
    </div>
  </Frame>
);

/* ---------- 每筆交易 ---------- */

const T1008: Page = () => (
  <Trade
    title="10/8 買大台 2 口：把 5 萬點前的下跌當成回檔"
    chart={txf1008}
    alt="大台 202610 在 10 月 8 日的 5 分鐘 K 線，成交價 49,607"
    legend={LEGEND_TV}
    facts={
      <>
        <Fact label="11:24 成交價" value="49,607" />
        <Fact label="口數" value="2 口" />
        <Fact label="保證金" value="140.2 萬" />
        <Fact label="契約價值" value="1,984 萬" />
      </>
    }
    reasons={
      <>
        <Reason tag="技術">前一天指數收 49,806，在月線 47,577 和季線 45,650 上面，趨勢還是往上</Reason>
        <Reason tag="消息">美股 S&P 500 在 10/6 創收盤新高</Reason>
        <Reason tag="委託">9:30 委買張數是委賣的 1.50 倍</Reason>
      </>
    }
    reviews={
      <>
        <Review>買在壓力下面：5 分 K 碰到 EMA576/676（約 49,700）就被壓回。</Review>
        <Review>外資當天賣超 758.5 億，台指期淨空單 83,194 口，方向和我相反。</Review>
        <Review>當晚夜盤最低 48,413，帳面虧 48 萬。</Review>
      </>
    }
    os="買在山頂，風景很好，就是有點冷。"
    source="圖：TradingView 截圖，黃線和黃點是後來標的。資料：證交所、期交所、壹蘋新聞網。"
  />
);

const T1021: Page = () => (
  <Trade
    title="10/21 大台結算：沒設停損，兩口賠 118 萬"
    chart={txf1021}
    alt="大台 202610 在 10 月 21 日結算日的 5 分鐘 K 線，最後結算價 46,650"
    legend="黃線：最後結算價　白帶：EMA144/169　紅帶：EMA576/676（Vegas 通道）"
    facts={
      <>
        <Fact label="買進價" value="49,607" />
        <Fact label="結算價" value="46,650" />
        <Fact label="損益" value="-118.4 萬" color={loss} />
        <Fact label="占保證金" value="-84%" color={loss} />
      </>
    }
    reasonTitle="為什麼一路跌"
    reasons={
      <>
        <Reason tag="總經">10/14 美國公布 9 月 CPI 年增 3.7%，高於預期的 3.6%，市場怕再升息</Reason>
        <Reason tag="技術">10/15 台指期日盤跌 1,819 點</Reason>
        <Reason tag="籌碼">外資連續 10 個交易日賣超</Reason>
      </>
    }
    reviews={
      <>
        <Review>出場理由是合約到期，不是我決定要出場。</Review>
        <Review>10/16 夜盤最低 46,107，每口帳面虧 70 萬，保證金幾乎賠光，實盤早就被追繳。</Review>
      </>
    }
    os="不是我抱得住，是合約先到期。"
    source="圖：TradingView 截圖，黃線是後來標的。資料：期交所、證交所、自由財經、鉅亨網。"
  />
);

const T1022M: Page = () => (
  <Trade
    title="10/22 買小台 1 口：外資轉買，改用小台降低槓桿"
    chart={mxf1022}
    alt="小台 202611 在 10 月 22 日的 5 分鐘 K 線，成交價 47,000"
    legend={LEGEND_TV}
    facts={
      <>
        <Fact label="09:46 成交價" value="47,000" />
        <Fact label="口數" value="1 口" />
        <Fact label="保證金" value="17.5 萬" />
        <Fact label="契約價值" value="235 萬" />
      </>
    }
    reasons={
      <>
        <Reason tag="技術">10/21 大盤漲 595 點收 46,888，守住季線 46,167</Reason>
        <Reason tag="籌碼">外資買超 22.4 億，結束連 10 賣</Reason>
        <Reason tag="夜盤">前一晚收 47,481，買盤有延續</Reason>
      </>
    }
    reviews={
      <>
        <Review>當天開高走低，日盤收 46,262，外資又賣超約 816 億。只買超一天，不能算轉向。</Review>
        <Review>11:30 薔琵颱風發布陸警，10/23 休市，連假前賣壓變大，委買委賣比從 1.47 掉到 1.37。</Review>
      </>
    }
    source="圖：TradingView 截圖，黃線和黃點是後來標的。資料：證交所、期交所、鉅亨網、中央社。"
  />
);

const T1022N: Page = () => (
  <Trade
    title="10/22 買南電 2 張：營收創 45 個月新高，股價回檔 14%"
    chart={c8046_1022}
    alt="南電 8046 在 10 月 22 日的 5 分鐘 K 線，成交價 1,340"
    legend={LEGEND_BUY}
    facts={
      <>
        <Fact label="10:01 成交價" value="1,340" />
        <Fact label="成本" value="268.4 萬" />
        <Fact label="占資金" value="26.8%" />
        <Fact label="當天收盤" value="1,265" color={loss} />
      </>
    }
    reasons={
      <>
        <Reason tag="基本">9 月營收 55.86 億，年增 57.8%</Reason>
        <Reason tag="法人">美系外資 10/2 把目標價調到 2,000 元</Reason>
        <Reason tag="技術">從 1,560 回檔 14%，接近月線</Reason>
        <Reason tag="族群">10/21 ABF 載板股盤中漲 6.5%</Reason>
      </>
    }
    reviews={
      <>
        <Review>外資報告喊買，實際在賣：10/7 到 10/21 外資累計賣超 3,965 張。</Review>
        <Review>本益比 157 倍，好消息已經反映在股價裡。當天就收在最低 1,265。</Review>
      </>
    }
    os="本益比 157 倍，本夢比無限大。"
    source="圖：依 Yahoo Finance 5 分 K 繪製。資料：證交所、FTNN、CMoney。"
  />
);

const T1022J: Page = () => (
  <Trade
    title="10/22 買尖點 2 張：營收連 7 個月月增"
    chart={c8021_1022}
    alt="尖點 8021 在 10 月 22 日的 5 分鐘 K 線，成交價 509"
    legend={LEGEND_BUY}
    facts={
      <>
        <Fact label="10:35 成交價" value="509" />
        <Fact label="成本" value="101.9 萬" />
        <Fact label="占資金" value="10.2%" />
        <Fact label="當天收盤" value="479" color={loss} />
      </>
    }
    reasons={
      <>
        <Reason tag="基本">9 月營收 8.30 億，年增 98%</Reason>
        <Reason tag="產業">AI 伺服器的電路板層數變多，鑽孔用的鑽針也用得多</Reason>
        <Reason tag="技術">10/21 收 506，站回 5 日線 503</Reason>
      </>
    }
    reviews={
      <>
        <Review>南電和尖點同一天買，又都跟 PCB 有關，合計 370 萬，占資金 37%，跌的時候一起跌。</Review>
        <Review>本益比 102 倍，當天再跌 5.3%。</Review>
      </>
    }
    os="雞蛋有分兩籃放，只是兩籃在同一台車上。"
    source="圖：依 Yahoo Finance 5 分 K 繪製。資料：證交所、Yahoo 股市月營收。"
  />
);

const T1105S: Page = () => (
  <Frame title="11/5 賣出南電、尖點各 1 張：跌破日線 Vegas 通道" source="圖：依 Yahoo Finance 5 分 K 繪製，黃線是我的賣出價，藍線是 VWAP。資料：證交所。">
    <img src={c8046_1105} alt="南電 8046 在 11 月 5 日的 5 分鐘 K 線，賣出價 1,030" style={{ position: 'absolute', left: 80, top: 158, width: 850, height: 560 }} />
    <img src={c8021_1105} alt="尖點 8021 在 11 月 5 日的 5 分鐘 K 線，賣出價 350.5" style={{ position: 'absolute', left: 990, top: 158, width: 850, height: 560 }} />
    <div style={{ position: 'absolute', left: 80, top: 744, width: 850 }}>
      <Heading>出場理由</Heading>
      <Reason tag="技術">南電跌破日線 EMA144（1,042）。尖點前一天收 378，已經低於 EMA169（403.5）</Reason>
      <Reason tag="籌碼">買進後外資再賣超南電 5,203 張、尖點 4,202 張</Reason>
    </div>
    <div style={{ position: 'absolute', left: 990, top: 744, width: 850 }}>
      <Heading>結果與檢討</Heading>
      <Review>南電賠 23.6%、尖點賠 31.5%，合計 47.7 萬。</Review>
      <Review>兩檔當天都收跌停，賣是對的，但停損太晚，又只賣一半。留下的 1 張南電到 12/16 虧 62.8%。</Review>
    </div>
  </Frame>
);

const T1105Y: Page = () => (
  <Trade
    title="11/5 買陽明 2 張：運價連四週漲，股價淨值比 0.67"
    chart={c2609_1105}
    alt="陽明 2609 在 11 月 5 日的 5 分鐘 K 線，成交價 60.9"
    legend={LEGEND_BUY}
    facts={
      <>
        <Fact label="10:29 成交價" value="60.9" />
        <Fact label="成本" value="12.2 萬" />
        <Fact label="占資金" value="1.2%" />
        <Fact label="12/16 收盤" value="55.7" color={loss} />
      </>
    }
    reasons={
      <>
        <Reason tag="產業">上海出口集裝箱運價指數（SCFI）10/30 報 3,687 點，連四週上漲</Reason>
        <Reason tag="基本">9 月營收 217 億，年增 70%</Reason>
        <Reason tag="籌碼">外資 11/2 到 11/4 買超 14,040 張，資金從電子轉過來</Reason>
      </>
    }
    reviews={
      <>
        <Review>股價跌 8.5%，比大盤的 11.3% 抗跌。</Review>
        <Review>方向想對了，部位卻只有 12 萬，對整個帳戶幾乎沒有幫助。</Review>
      </>
    }
    os="難得買到比大盤抗跌的，金額像在付停車費。"
    source="圖：依 Yahoo Finance 5 分 K 繪製。資料：證交所、經濟日報、Yahoo 股市月營收。"
  />
);

const T1118: Page = () => (
  <Trade
    title="11/18 小台結算：虧損是保證金的兩倍"
    chart={mxf1118}
    alt="小台 202611 在 11 月 18 日結算日的 5 分鐘 K 線，最後結算價 40,024"
    legend={LEGEND_SETTLE}
    facts={
      <>
        <Fact label="買進價" value="47,000" />
        <Fact label="結算價" value="40,024" />
        <Fact label="損益" value="-34.9 萬" color={loss} />
        <Fact label="占保證金" value="-199%" color={loss} />
      </>
    }
    reasonTitle="當天發生什麼事"
    reasons={
      <>
        <Reason tag="消息">輝達財報比預期好，台股開高，指數一度漲 846 點</Reason>
        <Reason tag="籌碼">結算日加上融資斷頭賣壓，開高後急殺，日盤高低差 1,838 點</Reason>
      </>
    }
    reviews={
      <>
        <Review>外資淨空單從 10/22 的 87,297 口增加到 11/17 的 97,896 口，中間我沒有調整部位。</Review>
        <Review>虧損超過保證金，真實帳戶會先被追繳，再被強制平倉，撐不到結算。</Review>
      </>
    }
    os="保證金賠一份，再送一份。"
    source="圖：依期交所逐筆成交繪製。資料：期交所、自由財經。"
  />
);

const T1126: Page = () => (
  <Trade
    title="11/26 加買尖點 1 張：股價腰斬後攤平"
    chart={c8021_1126}
    alt="尖點 8021 在 11 月 26 日的 5 分鐘 K 線，成交價 254"
    legend={LEGEND_BUY}
    facts={
      <>
        <Fact label="11:04 成交價" value="254" />
        <Fact label="成本" value="25.4 萬" />
        <Fact label="2 張均價" value="381.5" />
        <Fact label="12/16 收盤" value="212.5" color={loss} />
      </>
    }
    reasons={
      <>
        <Reason tag="技術">開盤殺到 244.5 後站回 254，離日線 EMA576（236.7）不遠</Reason>
        <Reason tag="基本">10 月營收 8.47 億，連 8 個月月增</Reason>
        <Reason tag="籌碼">外資前一天買超 941 張</Reason>
        <Reason tag="委託">9:30 委買是委賣的 2.36 倍</Reason>
      </>
    }
    reviews={
      <>
        <Review>買完半小時就跌破 EMA576，最低 226.5。收盤拉回 261.5，但這筆其實是在攤平。</Review>
        <Review>投信 11/25、11/26 賣超 2,331 張，我沒有注意到。到 12/16 又跌 16.3%。</Review>
      </>
    }
    os="買完半小時就跌到 226.5，攤平攤到自己躺平。"
    source="圖：依 Yahoo Finance 5 分 K 繪製。資料：證交所、Yahoo 股市月營收。"
  />
);

const T1208: Page = () => (
  <Trade
    title="12/8 買大台 1 口：前一天大跌 2,077 點，搶反彈"
    chart={txf1208}
    alt="大台 202612 在 12 月 8 日的 5 分鐘 K 線，成交價 39,013"
    legend={LEGEND_BUY}
    facts={
      <>
        <Fact label="10:45 成交價" value="39,013" />
        <Fact label="口數" value="1 口" />
        <Fact label="保證金" value="70.1 萬" />
        <Fact label="契約價值" value="780 萬" />
      </>
    }
    reasons={
      <>
        <Reason tag="消息">12/7 跌 5.07%，史上第四大跌點，賭隔天跌深反彈</Reason>
        <Reason tag="技術">開低到 38,337 後反彈，站上 VWAP</Reason>
        <Reason tag="委託">9:30 委買是委賣的 2.03 倍</Reason>
      </>
    }
    reviews={
      <>
        <Review>指數在年線 39,977 下面，外資淨空單 96,978 口，選擇權未平倉賣權只有買權的 54.9%，都偏空。</Review>
        <Review>聯準會 12/10 升息 1 碼，暗示明年再升 2 碼。會議日期早就知道，卻沒有避開。</Review>
      </>
    }
    os="跌深會反彈是真的，它還能更深也是真的。"
    source="圖：依期交所逐筆成交繪製。資料：期交所、今周刊。"
  />
);

const T1215: Page = () => (
  <Trade
    title="12/15 買金像電 3 張：目前唯一賺錢的部位"
    chart={c2368_1215}
    alt="金像電 2368 在 12 月 15 日的 5 分鐘 K 線，成交價 625"
    legend={LEGEND_BUY}
    facts={
      <>
        <Fact label="10:54 成交價" value="625" />
        <Fact label="成本" value="187.8 萬" />
        <Fact label="占資金" value="18.8%" />
        <Fact label="12/16 收盤" value="653" color={gain} />
      </>
    }
    reasons={
      <>
        <Reason tag="基本">11 月營收 93.69 億，年增 71.8%</Reason>
        <Reason tag="評價">股價從 995 跌到 640，本益比從 42.9 倍降到 19.2 倍</Reason>
        <Reason tag="籌碼">外資 12/11、12/14 兩天買超 5,797 張</Reason>
      </>
    }
    reviews={
      <>
        <Review>隔天帳面賺 7.3 萬，但只過了一天。跌破 12/15 低點 600 就要出場。</Review>
        <Review>投信同兩天賣超 6,617 張，和外資對做。</Review>
      </>
    }
    os="照這個賺法，再來 49 次就回本了。"
    source="圖：依 Yahoo Finance 5 分 K 繪製。資料：證交所、Yahoo 股市月營收。"
  />
);

const HoldRow = ({ name, qty, cost, now, pl, color }: { name: string; qty: string; cost: string; now: string; pl: string; color: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '104px 76px 116px 110px 1fr', columnGap: 10, padding: '9px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '40px' }}>
    <span>{name}</span>
    <span style={{ textAlign: 'right' }}>{qty}</span>
    <span style={{ textAlign: 'right' }}>{cost}</span>
    <span style={{ textAlign: 'right' }}>{now}</span>
    <span style={{ textAlign: 'right', fontWeight: 700, color }}>{pl}</span>
  </div>
);

const T1216: Page = () => (
  <Frame title="12/16 大台結算：盤中反彈 2,000 點，還是賠 43.6 萬" source="圖：依期交所逐筆成交繪製。損益和持股用股市大富翁帳戶頁的數字，已扣手續費和稅。">
    <img src={txf1216} alt="大台 202612 在 12 月 16 日結算日的 5 分鐘 K 線，最後結算價 36,834" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>{LEGEND_SETTLE}</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <Fact label="買進價" value="39,013" />
      <Fact label="結算價" value="36,834" />
      <Fact label="損益" value="-43.6 萬" color={loss} />
      <Fact label="占保證金" value="-62%" color={loss} />
    </div>
    <Os>三次結算，三次都賠，至少表現很穩定。</Os>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <Heading>結果與檢討</Heading>
      <Review>盤中從 34,815 反彈到 36,899。結算價比最低點高 2,019 點，是運氣好。</Review>
      <Review>三次期貨都是抱到結算才出場，三次都賠。</Review>
      <div style={{ height: 2, background: rule, margin: '30px 0 26px' }} />
      <Heading>目前還留著的股票</Heading>
      <div style={{ display: 'grid', gridTemplateColumns: '104px 76px 116px 110px 1fr', columnGap: 10, padding: '10px 0 8px', fontSize: 24, lineHeight: '34px', color: muted }}>
        <span>商品</span>
        <span style={{ textAlign: 'right' }}>張數</span>
        <span style={{ textAlign: 'right' }}>買進均價</span>
        <span style={{ textAlign: 'right' }}>收盤</span>
        <span style={{ textAlign: 'right' }}>未實現（萬）</span>
      </div>
      <HoldRow name="南電" qty="1" cost="1,340" now="503" pl="-84.1" color={loss} />
      <HoldRow name="尖點" qty="2" cost="381.5" now="212.5" pl="-34.1" color={loss} />
      <HoldRow name="陽明" qty="2" cost="60.9" now="55.7" pl="-1.1" color={loss} />
      <HoldRow name="金像電" qty="3" cost="625" now="653" pl="+7.3" color={gain} />
    </div>
  </Frame>
);

/* ---------- 查證頁：每句引用的數據對應一張查詢截圖 ---------- */

const VAccount: Page = () => (
  <Frame title="平台帳戶頁：累積虧損 3,566,686 元" source="截圖：股市大富翁「10501 期貨與選擇權交易實務」競技場，2026/12/16 收盤後。">
    <Column left={80} width={860}>
      <Shot w={860} h={552} src={ev_overview} claim="帳戶總覽" from="期初 1,000 萬，報酬率 -35.67%" />
    </Column>
    <Column left={980} width={860}>
      <Shot w={860} h={344} src={ev_fut_pl} claim="期貨已實現損益" from="三筆合計 -1,968,930 元" />
    </Column>
    <p style={{ position: 'absolute', left: 980, top: 620, width: 860, margin: 0, fontSize: 28, lineHeight: '42px' }}>綠色寫虧損 看起來很環保。</p>
  </Frame>
);

const V1008: Page = () => (
  <Frame title="查證 10/8：美股創高、委買 1.50 倍、外資賣超 758.5 億" source="資料：壹蘋新聞網、證交所。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。">
    <Column left={80} width={860}>
      <Shot w={860} h={123} src={ev_n_sp} claim="S&amp;P 500 在 10/6 創收盤新高" from="壹蘋新聞網，2026/10/8" />
      <Shot w={860} h={212} src={ev_mi5_1008} claim="9:30 委買 3,659 萬張，委賣 2,438 萬張，相除是 1.50" from="證交所，每 5 秒委託成交統計" />
    </Column>
    <Column left={980} width={860}>
      <Shot w={860} h={329} src={ev_bfi_1008} claim="外資當天賣超 758.5 億" from="證交所，三大法人買賣金額統計表" />
    </Column>
  </Frame>
);

const V1022: Page = () => (
  <Frame title="10/14 到 10/22：CPI 3.7%、期貨跌 1,819 點、外資只買一天" source="資料：自由財經、期交所、鉅亨網、證交所。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。">
    <Column left={80} width={860}>
      <Shot w={860} h={223} src={ev_n_cpi2} claim="9 月 CPI 年增 3.7%，預期是 3.6%" from="自由財經，2026/10/15" />
      <Shot w={860} h={240} src={ev_fut_1015} claim="10/15 台指期日盤跌 1,819 點" from="期交所，期貨每日交易行情" />
    </Column>
    <Column left={980} width={860}>
      <Shot w={860} h={183} src={ev_n_ten} claim="外資結束連 10 賣" from="鉅亨網，10/21。文中的 9.6 億和證交所不同，簡報用證交所" />
      <Shot w={860} h={155} src={ev_bfi_1021} claim="10/21 外資買超 22.4 億" from="證交所，三大法人買賣金額統計表" />
      <Shot w={860} h={109} src={ev_n_typhoon} claim="10/22 外資賣超約 816 億，又碰上颱風" from="鉅亨網，2026/10/22" />
    </Column>
  </Frame>
);

const V8046A: Page = () => (
  <Frame title="查證南電：9 月營收 55.86 億，創 45 個月新高" source="資料：Yahoo 股市、FTNN。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。">
    <Column left={80} width={920}>
      <Shot w={920} h={726} src={ev_rev_8046} claim="2026 年 9 月 55.86 億，年增 57.82%" from="Yahoo 股市，南電每月營收（單位：千元）" />
    </Column>
    <Column left={1050} width={790}>
      <Shot w={790} h={384} src={ev_rev_8046b} claim="上次比它高是 2022 年 12 月，隔了 45 個月" from="Yahoo 股市，同一張表往下翻" />
      <Shot w={790} h={264} src={ev_n_ftnnrev} claim="新聞也寫 45 個月新高" from="FTNN，2026/10/4" />
    </Column>
  </Frame>
);

const V8046B: Page = () => (
  <Frame title="南電：目標價 2,000、本益比 157 倍、外資在賣" source="資料：FTNN、CMoney、證交所、Yahoo 股市。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。">
    <Column left={80} width={980}>
      <Shot w={980} h={341} src={ev_n_ftnntp} claim="外資把目標價調到 2,000 元" from="FTNN，2026/10/2" />
      <Shot w={980} h={206} src={ev_n_abf} claim="10/21 ABF 族群盤中漲 6.5%" from="CMoney，2026/10/21" />
    </Column>
    <Column left={1110} width={730}>
      <Shot w={730} h={141} src={ev_per_8046} claim="買進前一天本益比 157.46 倍" from="證交所，個股日本益比" />
      <Shot w={730} h={501} src={ev_ins_8046a} claim="10/7 到 10/21 外資合計賣超 3,965 張" from="Yahoo 股市，三大法人買賣超" />
    </Column>
    <Os width={980}>報告叫我買，外資自己在賣，我選擇相信報告。</Os>
  </Frame>
);

const V8021A: Page = () => (
  <Frame title="查證尖點：3 月到 9 月營收連 7 個月月增" source="資料：Yahoo 股市、證交所。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。">
    <Column left={80} width={640}>
      <Shot w={640} h={754} src={ev_rev_8021} claim="3 月到 9 月的月增率都是正的" from="Yahoo 股市，尖點每月營收（單位：千元）" />
    </Column>
    <Column left={780} width={1060}>
      <Shot w={1060} h={303} src={ev_per_8021} claim="買進前一天本益比 102 倍" from="證交所，個股日本益比" />
    </Column>
    <Os left={780} top={600} width={1060}>營收連 7 個月成長，我的帳戶連 3 個月縮水。</Os>
  </Frame>
);

const V1105S: Page = () => (
  <Frame title="查證 11/5 賣出：跌破 Vegas 通道，外資也在賣" source="左邊日線圖用 Yahoo Finance 收盤價自己計算 EMA。右邊是 Yahoo 股市的三大法人買賣超，紅框是後來加的。">
    <Column left={80} width={700}>
      <Shot w={700} h={329} src={ema8046} claim="南電賣出價 1,030，低於 EMA144" from="EMA144 用前一天收盤算是 1,042" />
      <Shot w={700} h={329} src={ema8021} claim="尖點 11/4 收 378，低於 EMA169" from="EMA169 是 403.5" />
    </Column>
    <Column left={830} width={490}>
      <Shot w={490} h={556} src={ev_ins_8046b} claim="南電外資賣超 5,203 張" from="10/22 到 11/4 合計" />
    </Column>
    <Column left={1350} width={490}>
      <Shot w={490} h={556} src={ev_ins_8021} claim="尖點外資賣超 4,202 張" from="10/22 到 11/4 合計" />
    </Column>
  </Frame>
);

const V2609: Page = () => (
  <Frame title="查證陽明：運價連四週漲，股價淨值比 0.67" source="資料：經濟日報、證交所、Yahoo 股市。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。">
    <Column left={80} width={860}>
      <Shot w={860} h={163} src={ev_n_scfi} claim="SCFI 報 3,687.35 點，連四週上漲" from="經濟日報，2026/10/31" />
      <Shot w={860} h={418} src={ev_rev_2609} claim="9 月營收 217 億，年增 69.94%" from="Yahoo 股市，陽明每月營收（單位：千元）" />
    </Column>
    <Column left={980} width={860}>
      <Shot w={860} h={246} src={ev_per_2609} claim="11/4 股價淨值比 0.67" from="證交所，個股日本益比、殖利率及股價淨值比" />
      <Shot w={860} h={358} src={ev_ins_2609} claim="外資 11/2 到 11/4 買超 14,040 張" from="Yahoo 股市，三大法人買賣超" />
    </Column>
  </Frame>
);

const V8021B: Page = () => (
  <Frame title="查證 11/26 加買尖點：營收第 8 個月月增，但投信在賣" source="資料：Yahoo 股市、證交所。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。">
    <Column left={80} width={860}>
      <Shot w={860} h={510} src={ev_rev_8021b} claim="10 月營收 8.47 億，月增 2.06%" from="Yahoo 股市，尖點每月營收（單位：千元）" />
    </Column>
    <Column left={980} width={860}>
      <Shot w={860} h={311} src={ev_ins_8021b} claim="外資前一天買超 941 張，投信兩天賣超 2,331 張" from="Yahoo 股市，三大法人買賣超" />
      <Shot w={860} h={212} src={ev_mi5_1126} claim="9:30 委買 3,980 萬張，委賣 1,683 萬張，相除是 2.36" from="證交所，每 5 秒委託成交統計" />
    </Column>
  </Frame>
);

const V1208: Page = () => (
  <Frame title="查證 11/18 和 12/8：急殺、史上第四大跌點、升息" source="資料：自由財經、今周刊、證交所、期交所。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。">
    <Column left={80} width={860}>
      <Shot w={860} h={305} src={ev_n_1207} claim="12/7 跌 5.07%，史上第四大跌點" from="今周刊，2026/12/7" />
      <Shot w={860} h={305} src={ev_n_fed} claim="升息 1 碼，明年可能再升兩次" from="今周刊，2026/12/10" />
    </Column>
    <Column left={980} width={860}>
      <Shot w={860} h={218} src={ev_n_ltn} claim="11/18 一度漲 846 點，後來碰上融資斷頭" from="自由財經，2026/11/18" />
      <Shot w={860} h={212} src={ev_mi5_1208} claim="12/8 9:30 委買除以委賣是 2.03" from="證交所，每 5 秒委託成交統計" />
      <Shot w={860} h={90} src={ev_pc_1207} claim="12/7 未平倉賣權是買權的 54.86%" from="期交所，臺指選擇權買賣權比" />
    </Column>
  </Frame>
);

const VOi: Page = () => (
  <Frame title="查證外資台指期：查了四天，四天都是大量淨空單" source="資料：期交所，三大法人區分各期貨契約。欄位是未平倉餘額的多空淨額。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。">
    <Column left={80} width={420}>
      <Shot w={420} h={438} src={ev_oi_1008} claim="83,194 口" from="10/8 買大台那天" />
    </Column>
    <Column left={526} width={420}>
      <Shot w={420} h={445} src={ev_oi_1022} claim="87,297 口" from="10/22 買小台那天" />
    </Column>
    <Column left={973} width={420}>
      <Shot w={420} h={466} src={ev_oi_1117} claim="97,896 口" from="11/17 小台結算前一天" />
    </Column>
    <Column left={1420} width={420}>
      <Shot w={420} h={464} src={ev_oi_1207} claim="96,978 口" from="12/7 買大台前一天" />
    </Column>
    <Os top={800} width={1760}>期交所每天免費公布，是我自己沒在看。</Os>
  </Frame>
);

const V2368: Page = () => (
  <Frame title="查證金像電：營收年增 71.81%，本益比從 42.9 降到 19.2" source="資料：證交所、Yahoo 股市。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。">
    <Column left={80} width={860}>
      <Shot w={860} h={246} src={ev_per_2368a} claim="10/21 本益比 42.89 倍" from="證交所，個股日本益比" />
      <Shot w={860} h={246} src={ev_per_2368b} claim="12/14 本益比 19.19 倍" from="證交所，個股日本益比" />
    </Column>
    <Column left={980} width={860}>
      <Shot w={860} h={418} src={ev_rev_2368} claim="11 月營收 93.69 億，年增 71.81%" from="Yahoo 股市，金像電每月營收（單位：千元）" />
      <Shot w={860} h={213} src={ev_ins_2368} claim="外資兩天買超 5,797 張，投信賣超 6,617 張" from="Yahoo 股市，三大法人買賣超" />
    </Column>
  </Frame>
);

/* ---------- 停損試算 ---------- */

const StopPair = ({ name, when, realW, real, stopW, stop }: { name: string; when: string; realW: number; real: string; stopW: number; stop: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr', height: 168, borderTop: `2px solid ${rule}`, alignItems: 'center' }}>
    <div>
      <div style={{ fontSize: 32, lineHeight: '46px', fontWeight: 700 }}>{name}</div>
      <div style={{ fontSize: 26, lineHeight: '38px', color: muted }}>{when}</div>
    </div>
    <div>
      <div style={{ display: 'flex', alignItems: 'center', height: 60 }}>
        <div style={{ width: realW, height: 44, background: loss }} />
        <span style={{ marginLeft: 18, fontSize: 32, lineHeight: '44px', fontWeight: 700, color: loss }}>{real}</span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', height: 60 }}>
        <div style={{ width: stopW, height: 44, background: '#9DB0AA' }} />
        <span style={{ marginLeft: 18, fontSize: 32, lineHeight: '44px', fontWeight: 700 }}>{stop}</span>
      </div>
    </div>
  </div>
);

const StopLoss: Page = () => (
  <Frame title="虧到保證金 25% 就停損，期貨可以少賠 140 萬" source="事後用期交所日盤、夜盤最低價試算，假設剛好成交在停損價，沒有算滑價和手續費。">
    <div style={{ position: 'absolute', left: 80, top: 166, width: 1760, display: 'flex', alignItems: 'center', height: 44, fontSize: 28, lineHeight: '40px' }}>
      <div style={{ width: 28, height: 28, background: loss }} />
      <span style={{ marginLeft: 12, width: 260 }}>實際抱到結算</span>
      <div style={{ width: 28, height: 28, background: '#9DB0AA' }} />
      <span style={{ marginLeft: 12, width: 420 }}>虧到保證金 25% 就停損</span>
      <span style={{ color: muted }}>單位：萬元</span>
    </div>
    <div style={{ position: 'absolute', left: 80, top: 232, width: 1760 }}>
      <StopPair name="10 月大台 2 口" when="停損價 48,731，當晚夜盤碰到" realW={1060} real="-118.3" stopW={315} stop="-35.1" />
      <StopPair name="11 月小台 1 口" when="停損價 46,124，當晚夜盤碰到" realW={313} real="-34.9" stopW={39} stop="-4.4" />
      <StopPair name="12 月大台 1 口" when="停損價 38,137，12/10 夜盤碰到" realW={391} real="-43.6" stopW={157} stop="-17.5" />
      <div style={{ borderTop: `2px solid ${rule}`, paddingTop: 34, display: 'flex' }}>
        <Fact label="三筆實際虧損" value="-196.7 萬" color={loss} />
        <Fact label="照規則停損" value="-57.0 萬" />
        <Fact label="少賠" value="約 140 萬" />
      </div>
    </div>
    <Os top={940} width={1760}>140 萬剛好可以再買一張 1,340 元的南電。還是不要好了。</Os>
  </Frame>
);

/* ---------- 改進 ---------- */

const ChangeRow = ({ what, now, next }: { what: string; now: string; next: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '190px 740px 750px', columnGap: 40, padding: '38px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '48px' }}>
    <span style={{ fontWeight: 700 }}>{what}</span>
    <span>{now}</span>
    <span>{next}</span>
  </div>
);

const Improve: Page = () => (
  <Frame title="下次要改的四件事" source="外資台指期淨空單：10/1 到 12/15 最低 77,004 口（10/5），最高 110,584 口（12/1）。資料：期交所。">
    <div style={{ position: 'absolute', left: 80, top: 182, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 740px 750px', columnGap: 40, paddingBottom: 16, fontSize: 26, lineHeight: '38px', color: muted }}>
        <span />
        <span>這學期</span>
        <span>下次</span>
      </div>
      <ChangeRow what="停損" now="沒有先寫停損價，三次期貨都抱到結算" next="下單時一起設好停損，虧到保證金 25% 就出場" />
      <ChangeRow what="槓桿" now="10/8 兩口大台的契約價值 1,984 萬，是本金的兩倍" next="用契約價值算部位，總額不超過本金；先用小台" />
      <ChangeRow what="外資期貨" now="淨空單整學期都在 7.7 萬口以上，我還是只做多" next="淨空單增加時減碼，或買進賣權（Put）避險" />
      <ChangeRow what="集中度" now="10/22 一天把 37% 的資金放進南電和尖點" next="同一族群最多放 20% 資金，分批買進" />
      <p style={{ margin: 0, borderTop: `2px solid ${rule}`, paddingTop: 36, fontSize: 32, lineHeight: '48px' }}>
        我會把這四條寫進自己的模擬交易系統，條件不符合就不下單。
      </p>
    </div>
  </Frame>
);

/* ---------- 來源 ---------- */

const SourceRow = ({ what, from }: { what: string; from: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '330px 1fr', columnGap: 40, padding: '27px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
    <span style={{ fontWeight: 700 }}>{what}</span>
    <span>{from}</span>
  </div>
);

const Sources: Page = () => (
  <Frame title="資料來源" source="本報告是課程模擬交易的紀錄和檢討，不是投資建議。">
    <div style={{ position: 'absolute', left: 80, top: 176, width: 1760 }}>
      <SourceRow what="交易紀錄和損益" from="股市大富翁「10501 期貨與選擇權交易實務」競技場，2026/10/8 到 12/16，16 筆" />
      <SourceRow what="K 線圖" from="10/8、10/21、10/22 期貨：TradingView 截圖。11/18、12/8、12/16 期貨：依期交所逐筆成交繪製。股票：依 Yahoo Finance 5 分 K 繪製" />
      <SourceRow what="證交所" from="加權指數、個股日成交、三大法人買賣超、每 5 秒委託成交統計、本益比" />
      <SourceRow what="期交所" from="期貨日行情、最後結算價、三大法人未平倉、選擇權買賣權比" />
      <SourceRow what="營收和個股籌碼" from="Yahoo 股市，日線 EMA 也是用 Yahoo Finance 的收盤價算的" />
      <SourceRow what="新聞" from="鉅亨網、經濟日報、自由財經、今周刊、壹蘋新聞網、FTNN、CMoney、中央社" />
    </div>
  </Frame>
);

export const meta: SlideMeta = {
  title: '台股模擬交易期末報告',
  createdAt: '2026-12-16T06:47:28.628Z',
};

// @notes-begin (generated from humanize/plan.py)
export const notes: (string | undefined)[] = [
  `大家好，我是李鈞盛。這學期我用 1,000 萬元的模擬帳戶操作台股，期貨和股票都有做。背景這條線是加權指數，黃點是我進場的日子。可以看到指數一路往下，我卻一直在買。接下來會說明每一筆為什麼買，還有錯在哪裡。`,
  `先講結果。1,000 萬剩下大約 643 萬，賠了 35.7%，同一段時間大盤跌 26%。說輸給大盤太難聽，我是跌得比大盤快。虧最多的是 10 月的兩口大台和南電，各賠一百多萬。只有最後買的金像電是賺的。`,
  `這是股市大富翁的帳戶頁，數字跟剛才那頁一樣。平台用綠色寫虧損，整頁看起來很環保。`,
  `這張是大盤日線。六次進場的指數，從 49,313 一路降到 36,102，每次都買在比上次低的位置。白字是影響比較大的事件：10 月的美國 CPI、11 月的期中選舉、11 月 18 日輝達財報碰上結算，還有 12 月 7 日單日跌 2,077 點。`,
  `（初稿）我的策略是只做多，等股價拉回到支撐附近再買。技術面看均線、Vegas 通道和 VWAP，再參考法人、營收、總經消息和委買委賣。右邊是實際做到的情況，最大的問題在最後一列：我沒有事先寫好停損價。`,
  `這是完整的交易紀錄，期貨 7 筆、股票 9 筆，賣出和結算都是出場，沒有任何一筆放空。後面的 K 線圖，黃線是我的成交價，黃點是成交的那一刻。每筆講完會接一頁查證，放我引用的數據從哪裡查到的，那幾頁我會翻得比較快。`,
  `（初稿）第一筆是 10 月 8 日買兩口大台。前一天指數離 5 萬點只差 194 點，均線往上，美股又剛創新高，我把當天的下跌當成回檔。可是外資當天賣超 758 億，當晚夜盤我就虧了 48 萬。兩口大台的契約價值將近 2,000 萬，是本金的兩倍。買在山頂，風景真的很好。`,
  `這頁是剛才三個數字的出處。`,
  `（初稿）這兩口一路抱到 10 月 21 日結算，賠了 118 萬。轉折是 10 月 14 日公布的 CPI，年增 3.7%，比預期高，隔天台指期就跌了 1,819 點。10 月 16 日的夜盤，保證金幾乎賠光，如果是真的帳戶，早就被追繳了。`,
  `（初稿）結算隔天，我改買一口小台，把槓桿降下來。理由是前一天大盤漲了 595 點，外資也結束連續 10 天賣超。結果當天開高走低，外資又賣了八百多億。這裡學到的是，只買超一天不能算轉向。那天還碰上颱風，隔天休市。`,
  `這頁是 CPI、台指期跌點和外資買賣超的出處。`,
  `（初稿）同一天我買了兩張南電，花了 268 萬。9 月營收創 45 個月新高，外資目標價也調到 2,000 元，股價從高點回檔 14%，接近月線。但報告喊買的同時，外資其實一直在賣，而且本益比已經 157 倍，本夢比可能更高，當天就收在最低點。`,
  `營收上一次比這個高，是 2022 年 12 月，到 9 月剛好 45 個月。`,
  `右下角是外資那兩週的買賣超。報告叫我買，外資自己在賣，我選擇相信報告。`,
  `（初稿）尖點做的是鑽針，AI 伺服器的板子層數變多，用量跟著增加，營收連 7 個月成長。單看這筆理由不差，問題是它跟南電都和電路板有關，我同一天就把 37% 的資金放進去，後來兩檔一起跌。雞蛋有分兩籃，只是兩籃在同一台車上。`,
  `3 月到 9 月的月增率都是正的。營收連 7 個月成長，我的帳戶連 3 個月縮水。`,
  `（初稿）11 月 5 日是我唯一一次主動出場。南電跌破日線的 EMA144，尖點前一天就已經跌破通道，外資也一直在賣，所以各賣一張，合計賠 47.7 萬。兩檔當天都收跌停，賣是對的，但是太晚，而且只賣了一半。`,
  `左邊是日線，白帶就是 Vegas 通道，兩檔都跌破了。右邊是外資每天的買賣超。`,
  `（初稿）同一天我買了兩張陽明，想避開電子股。運價連漲四週，股價只有淨值的 0.67 倍，外資三天買了一萬四千張。到 12 月 16 日跌 8.5%，比大盤少跌一些。可惜部位只有 12 萬，幫助不大。`,
  `運價連四週上漲和股價淨值比 0.67，出處都在這頁。`,
  `（初稿）小台也是抱到結算。11 月 18 日輝達財報不錯，台股開高，但碰上結算和融資斷頭，盤中高低差 1,838 點。這口賠了 34.9 萬，保證金才 17.5 萬，等於賠掉兩倍。真實帳戶根本撐不到這一天。`,
  `（初稿）尖點從 509 跌到 254，等於腰斬，我又買了一張。那時候價格離長天期均線不遠，營收也還在成長。結果買完大約半小時就跌到 226.5。說實話，這筆主要是想攤平，攤到最後自己躺平。投信那兩天也賣了兩千多張，我沒有注意到。`,
  `右上角就是我當時沒看到的投信賣超。`,
  `（初稿）12 月 7 日大盤跌了 2,077 點，是史上第四大跌點，我隔天買一口大台搶反彈。當天確實站上 VWAP，但指數在年線下面，外資淨空單有 9 萬 6 千多口，選擇權的賣權買權比也只有 54.9%，表示賣方敢賣買權，不看好上漲。兩天後聯準會升息，反彈就結束了。`,
  `這頁是 11 月和 12 月兩筆期貨的新聞和數據出處。`,
  `我把每次買期貨前後的外資淨空單都查了一次，四次都在 8 萬口以上。期交所每天免費公布，是我自己沒在看。`,
  `（初稿）最後一筆是金像電。11 月營收年增 71.8%，股價從 995 跌到 640，本益比從 42.9 倍降到 19.2 倍，比買南電那時候合理很多。隔天賺了 7.3 萬，照這個賺法再來 49 次就回本了。但才過一天，投信也還在賣，如果跌破 12 月 15 日的低點，我就應該出場。`,
  `左邊是兩個日期的本益比，右邊是營收和法人買賣超。`,
  `（初稿）12 月 16 日大台結算。盤中最低到 34,815，後來反彈兩千多點，結算價是 36,834，還是賠了 43.6 萬。如果沒有這段反彈會賠更多。右邊是目前還留著的股票，南電一張就虧了 84 萬。`,
  `我做了一個試算：如果每筆期貨虧到保證金的 25% 就停損，三筆加起來只會賠 57 萬，實際上賠了將近 197 萬，差了 140 萬。前兩筆在當天晚上的夜盤就會出場。這是事後試算，沒有算滑價，但差距已經很明顯。`,
  `（初稿）所以下次要改四件事。第一，下單時就設好停損。第二，用契約價值算部位，不要只看保證金。第三，外資淨空單增加時減碼，或買賣權避險。第四，同一族群最多兩成資金。我會把這些規則寫進自己的模擬交易系統。`,
  `這是資料來源。10 月的三張期貨圖是 TradingView 截圖，其他 K 線圖是用期交所和 Yahoo Finance 的資料畫的，成交時間和損益都來自股市大富翁。我的報告到這裡，謝謝大家，有問題歡迎提出。`,
];
// @notes-end

export default [
  Cover,
  Result,
  VAccount,
  Market,
  Strategy,
  Log,
  T1008,
  V1008,
  T1021,
  T1022M,
  V1022,
  T1022N,
  V8046A,
  V8046B,
  T1022J,
  V8021A,
  T1105S,
  V1105S,
  T1105Y,
  V2609,
  T1118,
  T1126,
  V8021B,
  T1208,
  V1208,
  VOi,
  T1215,
  V2368,
  T1216,
  StopLoss,
  Improve,
  Sources,
] satisfies Page[];
