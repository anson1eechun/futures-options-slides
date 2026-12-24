import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';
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
import ev_per_2368a from './assets/ev_per_2368a.png';
import ev_per_2368b from './assets/ev_per_2368b.png';
import ev_rev_2368 from './assets/ev_rev_2368.png';
import ev_ins_2368 from './assets/ev_ins_2368.png';
import mxf1022 from './assets/mxf_1022.png';
import taiex from './assets/taiex.png';
import txf1008 from './assets/txf_1008.png';
import txf1021 from './assets/txf_1021.png';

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
      {`${current} / ${total}`}
    </span>
  );
};

/* ---------- 封面 ---------- */

const Cover: Page = () => (
  <div style={{ ...fill, background: ink, color: '#F4F6F5' }}>
    <svg viewBox="0 0 1920 600" style={{ position: 'absolute', left: 0, top: 440, width: 1920, height: 600 }} role="img" aria-label="加權指數 9 月 21 日到 12 月 23 日收盤走勢">
      <polyline
        points="0.0,91.5 31.0,88.6 61.9,75.9 92.9,80.6 123.9,94.6 154.8,83.6 185.8,69.0 216.8,64.7 247.7,20.8 278.7,16.9 309.7,17.5 340.6,35.0 371.6,35.4 402.6,69.4 433.5,59.3 464.5,118.0 495.5,113.0 526.5,123.3 557.4,142.0 588.4,120.9 619.4,150.9 650.3,149.0 681.3,115.7 712.3,139.4 743.2,180.3 774.2,190.7 805.2,247.8 836.1,260.5 867.1,309.3 898.1,375.6 929.0,306.2 960.0,268.9 991.0,214.2 1021.9,255.5 1052.9,234.8 1083.9,328.2 1114.8,361.8 1145.8,358.2 1176.8,420.8 1207.7,505.7 1238.7,478.1 1269.7,360.7 1300.6,429.0 1331.6,395.1 1362.6,389.6 1393.5,325.4 1424.5,310.5 1455.5,320.7 1486.5,292.6 1517.4,330.9 1548.4,404.5 1579.4,401.3 1610.3,413.5 1641.3,404.8 1672.3,478.0 1703.2,470.4 1734.2,503.2 1765.2,476.1 1796.1,426.5 1827.1,420.4 1858.1,382.1 1889.0,412.3 1920.0,461.8"
        fill="none"
        stroke="#7C8798"
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <circle cx={340.6} cy={35.0} r={13} fill="#FFD60A" />
      <circle cx={619.4} cy={150.9} r={13} fill="#FFD60A" />
      <circle cx={867.1} cy={309.3} r={13} fill="#FFD60A" />
      <circle cx={1331.6} cy={395.1} r={13} fill="#FFD60A" />
      <circle cx={1579.4} cy={401.3} r={13} fill="#FFD60A" />
      <circle cx={1734.2} cy={503.2} r={13} fill="#FFD60A" />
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
      資訊四丁　李鈞盛
    </p>
    {STUDENT_ID && (
      <p style={{ position: 'absolute', left: 374, top: 930, width: 600, margin: 0, fontSize: 30, lineHeight: '44px', color: '#D5DAE1' }}>{STUDENT_ID}</p>
    )}
    <p style={{ position: 'absolute', left: 104, top: 994, width: 1100, margin: 0, fontSize: 22, lineHeight: '32px', color: '#9AA3B2' }}>
      {''}<br />{''}
    </p>
  </div>
);

/* ---------- 總結果 ---------- */

const Result: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>1,000 萬剩 615 萬，幾乎都虧在期貨、南電和尖點</h2>
    <div style={{ position: 'absolute', left: 80, top: 190, width: 560 }}>
      <div style={{ fontSize: 30, lineHeight: '42px', color: muted }}>總損益</div>
      <div style={{ fontSize: 104, lineHeight: '130px', fontWeight: 700, color: loss }}>-385 萬</div>
      <div style={{ height: 2, background: rule, margin: '40px 0 34px' }} />
      <div style={{ fontSize: 30, lineHeight: '42px', color: muted }}>我的報酬率</div>
      <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700, color: loss }}>-38.5%</div>
      <div style={{ fontSize: 30, lineHeight: '42px', color: muted, marginTop: 34 }}>同期加權指數</div>
      <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700 }}>-25.2%</div>
      <p style={{ margin: '16px 0 0', fontSize: 28, lineHeight: '42px' }}>10/7 收 49,806，12/23 收 37,271</p>
    </div>
    <div style={{ position: 'absolute', left: 760, top: 190, width: 1080 }}>
      <div style={{ fontSize: 30, lineHeight: '42px', color: muted, marginBottom: 24 }}>各商品損益（萬元）</div>
      <div style={{ display: 'flex', alignItems: 'center', height: 84 }}>
        <div style={{ width: 170, fontSize: 30, lineHeight: '42px' }}>南電</div>
        <div style={{ width: 700, height: 48, background: loss }} />
        <div style={{ width: 170, marginLeft: 18, fontSize: 32, lineHeight: '44px', fontWeight: 700, color: loss }}>-121.5</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', height: 84 }}>
        <div style={{ width: 170, fontSize: 30, lineHeight: '42px' }}>10 月大台</div>
        <div style={{ width: 682, height: 48, background: loss }} />
        <div style={{ width: 170, marginLeft: 18, fontSize: 32, lineHeight: '44px', fontWeight: 700, color: loss }}>-118.4</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', height: 84 }}>
        <div style={{ width: 170, fontSize: 30, lineHeight: '42px' }}>尖點</div>
        <div style={{ width: 313, height: 48, background: loss }} />
        <div style={{ width: 170, marginLeft: 18, fontSize: 32, lineHeight: '44px', fontWeight: 700, color: loss }}>-54.3</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', height: 84 }}>
        <div style={{ width: 170, fontSize: 30, lineHeight: '42px' }}>12 月大台</div>
        <div style={{ width: 251, height: 48, background: loss }} />
        <div style={{ width: 170, marginLeft: 18, fontSize: 32, lineHeight: '44px', fontWeight: 700, color: loss }}>-43.6</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', height: 84 }}>
        <div style={{ width: 170, fontSize: 30, lineHeight: '42px' }}>11 月小台</div>
        <div style={{ width: 201, height: 48, background: loss }} />
        <div style={{ width: 170, marginLeft: 18, fontSize: 32, lineHeight: '44px', fontWeight: 700, color: loss }}>-34.9</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', height: 84 }}>
        <div style={{ width: 170, fontSize: 30, lineHeight: '42px' }}>金像電</div>
        <div style={{ width: 72, height: 48, background: loss }} />
        <div style={{ width: 170, marginLeft: 18, fontSize: 32, lineHeight: '44px', fontWeight: 700, color: loss }}>-12.4</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', height: 84 }}>
        <div style={{ width: 170, fontSize: 30, lineHeight: '42px' }}>陽明</div>
        <div style={{ width: 2, height: 48, background: loss }} />
        <div style={{ width: 170, marginLeft: 18, fontSize: 32, lineHeight: '44px', fontWeight: 700, color: loss }}>-0.2</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>說輸給大盤太難聽，我是跌得比大盤快。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>資料：股市大富翁帳戶頁，12/23 收盤後。損益含手續費和稅，還沒賣的股票用 12/23 收盤價計算。</p>
    <PageNo />
  </div>
);

/* ---------- 大盤背景 ---------- */

const Market: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>六次進場，大盤一次比一次低</h2>
    <img src={taiex} alt="加權指數日 K 線，標出六次進場日和四個重大事件" style={{ position: 'absolute', left: 80, top: 158, width: 1760, height: 655 }} />
    <div style={{ position: 'absolute', left: 80, top: 850, width: 1760, display: 'flex', gap: 24 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>10/8 指數收盤</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>49,313</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>10/22</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>46,041</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>11/5</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>41,575</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>11/26</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>39,152</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>12/8</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>38,977</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>12/15</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>36,102</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>資料：證交所加權指數日線，K 線為紅漲綠跌。</p>
    <PageNo />
  </div>
);

/* ---------- 交易紀錄 ---------- */

const Log: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>16 筆紀錄，沒有一筆放空</h2>
    <div style={{ position: 'absolute', left: 80, top: 170, width: 840 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>期貨 7 筆</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 50, borderTop: 'none', fontSize: 24, lineHeight: '38px', color: muted }}>
        <div>日期</div>
        <div>時間</div>
        <div>商品</div>
        <div>類別</div>
        <div style={{ textAlign: 'right' }}>成交價</div>
        <div style={{ textAlign: 'right' }}>數量</div>
        <div style={{ textAlign: 'right' }}>保證金</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>10/8</div>
        <div>11:24</div>
        <div>大台 202610</div>
        <div>新倉買進</div>
        <div style={{ textAlign: 'right' }}>49,607</div>
        <div style={{ textAlign: 'right' }}>1 口</div>
        <div style={{ textAlign: 'right' }}>701,000</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>10/8</div>
        <div>11:24</div>
        <div>大台 202610</div>
        <div>新倉買進</div>
        <div style={{ textAlign: 'right' }}>49,607</div>
        <div style={{ textAlign: 'right' }}>1 口</div>
        <div style={{ textAlign: 'right' }}>701,000</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>10/21</div>
        <div>15:26</div>
        <div>大台 202610</div>
        <div>結算</div>
        <div style={{ textAlign: 'right' }}>46,650</div>
        <div style={{ textAlign: 'right' }}>2 口</div>
        <div style={{ textAlign: 'right' }}>0</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>10/22</div>
        <div>09:46</div>
        <div>小台 202611</div>
        <div>新倉買進</div>
        <div style={{ textAlign: 'right' }}>47,000</div>
        <div style={{ textAlign: 'right' }}>1 口</div>
        <div style={{ textAlign: 'right' }}>175,250</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>11/18</div>
        <div>15:01</div>
        <div>小台 202611</div>
        <div>結算</div>
        <div style={{ textAlign: 'right' }}>40,024</div>
        <div style={{ textAlign: 'right' }}>1 口</div>
        <div style={{ textAlign: 'right' }}>0</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>12/8</div>
        <div>10:45</div>
        <div>大台 202612</div>
        <div>新倉買進</div>
        <div style={{ textAlign: 'right' }}>39,013</div>
        <div style={{ textAlign: 'right' }}>1 口</div>
        <div style={{ textAlign: 'right' }}>701,000</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>12/16</div>
        <div>15:01</div>
        <div>大台 202612</div>
        <div>結算</div>
        <div style={{ textAlign: 'right' }}>36,834</div>
        <div style={{ textAlign: 'right' }}>1 口</div>
        <div style={{ textAlign: 'right' }}>0</div>
      </div>
      <p style={{ margin: '34px 0 0', fontSize: 28, lineHeight: '42px' }}>{''}<br />{''}</p>
    </div>
    <div style={{ position: 'absolute', left: 1000, top: 170, width: 840 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>現股 9 筆</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 50, borderTop: 'none', fontSize: 24, lineHeight: '38px', color: muted }}>
        <div>日期</div>
        <div>時間</div>
        <div>商品</div>
        <div>類別</div>
        <div style={{ textAlign: 'right' }}>成交價</div>
        <div style={{ textAlign: 'right' }}>數量</div>
        <div style={{ textAlign: 'right' }}>收付金額</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>10/22</div>
        <div>10:01</div>
        <div>南電 8046</div>
        <div>買進</div>
        <div style={{ textAlign: 'right' }}>1,340</div>
        <div style={{ textAlign: 'right' }}>2 張</div>
        <div style={{ textAlign: 'right' }}>-2,683,820</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>10/22</div>
        <div>10:35</div>
        <div>尖點 8021</div>
        <div>買進</div>
        <div style={{ textAlign: 'right' }}>509</div>
        <div style={{ textAlign: 'right' }}>2 張</div>
        <div style={{ textAlign: 'right' }}>-1,019,450</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>11/5</div>
        <div>10:27</div>
        <div>南電 8046</div>
        <div>賣出</div>
        <div style={{ textAlign: 'right' }}>1,030</div>
        <div style={{ textAlign: 'right' }}>1 張</div>
        <div style={{ textAlign: 'right' }}>+1,025,442</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>11/5</div>
        <div>10:28</div>
        <div>尖點 8021</div>
        <div>賣出</div>
        <div style={{ textAlign: 'right' }}>350.5</div>
        <div style={{ textAlign: 'right' }}>1 張</div>
        <div style={{ textAlign: 'right' }}>+348,949</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>11/5</div>
        <div>10:29</div>
        <div>陽明 2609</div>
        <div>買進</div>
        <div style={{ textAlign: 'right' }}>60.9</div>
        <div style={{ textAlign: 'right' }}>1 張</div>
        <div style={{ textAlign: 'right' }}>-60,987</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>11/5</div>
        <div>10:30</div>
        <div>陽明 2609</div>
        <div>買進</div>
        <div style={{ textAlign: 'right' }}>60.9</div>
        <div style={{ textAlign: 'right' }}>1 張</div>
        <div style={{ textAlign: 'right' }}>-60,987</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>11/26</div>
        <div>11:04</div>
        <div>尖點 8021</div>
        <div>買進</div>
        <div style={{ textAlign: 'right' }}>254</div>
        <div style={{ textAlign: 'right' }}>1 張</div>
        <div style={{ textAlign: 'right' }}>-254,362</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>12/15</div>
        <div>10:54</div>
        <div>金像電 2368</div>
        <div>買進</div>
        <div style={{ textAlign: 'right' }}>625</div>
        <div style={{ textAlign: 'right' }}>2 張</div>
        <div style={{ textAlign: 'right' }}>-1,251,781</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '78px 84px 166px 110px 84px 66px 1fr', columnGap: 10, alignItems: 'center', height: 66, borderTop: `2px solid ${rule}`, fontSize: 26, lineHeight: '38px' }}>
        <div>12/15</div>
        <div>10:54</div>
        <div>金像電 2368</div>
        <div>買進</div>
        <div style={{ textAlign: 'right' }}>625</div>
        <div style={{ textAlign: 'right' }}>1 張</div>
        <div style={{ textAlign: 'right' }}>-625,891</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>資料：股市大富翁的交易紀錄，時間是平台上的成交時間。12/16 結算後到 12/23 沒有新交易。</p>
    <PageNo />
  </div>
);

/* ---------- 每筆交易 ---------- */

const T1008: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>10/8 買大台 2 口：把 5 萬點前的下跌當成回檔</h2>
    <img src={txf1008} alt="大台 202610 在 10 月 8 日的 5 分鐘 K 線，成交價 49,607" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>黃線：我的成交價　黃點：成交的時間　白帶：EMA144/169　紅帶：EMA576/676（Vegas 通道）</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>11:24 成交價</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>49,607</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>口數</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>2 口</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>保證金</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>140.2 萬</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>契約價值</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>1,984 萬</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 936, width: 1110, margin: 0, fontSize: 28, lineHeight: '42px' }}>買在山頂，風景很好。</p>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>進場理由</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>技術</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>前一天指數收 49,806，在月線 47,577 和季線 45,650 上面，趨勢還是往上</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>消息</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>{'美股 S&P 500 在 10/6 創收盤新高'}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>委託</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>9:30 委買張數是委賣的 1.50 倍</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '30px 0 26px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>買在壓力下面：5 分 K 碰到 EMA576/676（約 49,700）就被壓回。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>外資當天賣超 758.5 億，台指期淨空單 83,194 口，方向和我相反。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>當晚夜盤最低 48,413，帳面虧 48 萬。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>圖：TradingView 截圖，黃線和黃點是後來標的。資料：證交所、期交所、壹蘋新聞網。</p>
    <PageNo />
  </div>
);

const T1021: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>10/21 大台結算：沒設停損，兩口賠 118 萬</h2>
    <img src={txf1021} alt="大台 202610 在 10 月 21 日結算日的 5 分鐘 K 線，最後結算價 46,650" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>黃線：最後結算價　白帶：EMA144/169　紅帶：EMA576/676（Vegas 通道）</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>買進價</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>49,607</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>結算價</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>46,650</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>損益</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: loss }}>-118.4 萬</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>占保證金</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: loss }}>-84%</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 936, width: 1110, margin: 0, fontSize: 28, lineHeight: '42px' }}>不是我抱得住，是合約先到期。</p>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>為什麼一路跌</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>總經</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>10/14 美國公布 9 月 CPI 年增 3.7%，高於預期的 3.6%，市場怕再升息</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>技術</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>10/15 台指期日盤跌 1,819 點</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>籌碼</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>外資連續 10 個交易日賣超</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '30px 0 26px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>出場理由是合約到期，不是我決定要出場。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>10/16 夜盤最低 46,107，每口帳面虧 70 萬，保證金幾乎賠光，實盤早就被追繳。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>圖：TradingView 截圖，黃線是後來標的。資料：期交所、證交所、自由財經、鉅亨網。</p>
    <PageNo />
  </div>
);

const T1022M: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>10/22 買小台 1 口：外資轉買，改用小台降低槓桿</h2>
    <img src={mxf1022} alt="小台 202611 在 10 月 22 日的 5 分鐘 K 線，成交價 47,000" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>黃線：我的成交價　黃點：成交的時間　白帶：EMA144/169　紅帶：EMA576/676（Vegas 通道）</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>09:46 成交價</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>47,000</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>口數</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>1 口</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>保證金</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>17.5 萬</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>契約價值</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>235 萬</div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>進場理由</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>技術</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>10/21 大盤漲 595 點收 46,888，守住季線 46,167</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>籌碼</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>外資買超 22.4 億，結束連 10 賣</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>夜盤</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>前一晚收 47,481，買盤有延續</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '30px 0 26px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>當天開高走低，日盤收 46,262，外資又賣超約 816 億。只買超一天，不能算轉向。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>11:30 薔琵颱風發布陸警，10/23 休市，連假前賣壓變大，委買委賣比從 1.47 掉到 1.37。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>圖：TradingView 截圖，黃線和黃點是後來標的。資料：證交所、期交所、鉅亨網、中央社。</p>
    <PageNo />
  </div>
);

const T1022N: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>10/22 買南電 2 張：營收創 45 個月新高，股價回檔 14%</h2>
    <img src={c8046_1022} alt="南電 8046 在 10 月 22 日的 5 分鐘 K 線，成交價 1,340" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>黃線：我的成交價　黃點：成交的時間　藍線：VWAP</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>10:01 成交價</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>1,340</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>成本</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>268.4 萬</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>占資金</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>26.8%</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>當天收盤</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: loss }}>1,265</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 936, width: 1110, margin: 0, fontSize: 28, lineHeight: '42px' }}>{''}<br />{''}</p>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>進場理由</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>基本</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>9 月營收 55.86 億，年增 57.8%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>法人</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>美系外資 10/2 把目標價調到 2,000 元</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>技術</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>從 1,560 回檔 14%，接近月線</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>族群</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>10/21 ABF 載板股盤中漲 6.5%</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '30px 0 26px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>外資報告喊買，實際在賣：10/7 到 10/21 外資累計賣超 3,965 張。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>本益比 157 倍，好消息已經反映在股價裡。當天就收在最低 1,265。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>圖：依 Yahoo Finance 5 分 K 繪製。資料：證交所、FTNN、CMoney。</p>
    <PageNo />
  </div>
);

const T1022J: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>10/22 買尖點 2 張：營收連 7 個月月增</h2>
    <img src={c8021_1022} alt="尖點 8021 在 10 月 22 日的 5 分鐘 K 線，成交價 509" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>黃線：我的成交價　黃點：成交的時間　藍線：VWAP</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>10:35 成交價</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>509</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>成本</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>101.9 萬</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>占資金</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>10.2%</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>當天收盤</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: loss }}>479</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 936, width: 1110, margin: 0, fontSize: 28, lineHeight: '42px' }}>雞蛋有分兩籃放，只是兩籃在同一台車上。</p>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>進場理由</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>基本</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>9 月營收 8.30 億，年增 98%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>產業</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>AI 伺服器的電路板層數變多，鑽孔用的鑽針也用得多</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>技術</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>10/21 收 506，站回 5 日線 503</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '30px 0 26px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>南電和尖點同一天買，又都跟 PCB 有關，合計 370 萬，占資金 37%，跌的時候一起跌。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>本益比 102 倍，當天再跌 5.3%。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>圖：依 Yahoo Finance 5 分 K 繪製。資料：證交所、Yahoo 股市月營收。</p>
    <PageNo />
  </div>
);

const T1105S: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>11/5 賣出南電、尖點各 1 張：跌破日線 Vegas 通道</h2>
    <img src={c8046_1105} alt="南電 8046 在 11 月 5 日的 5 分鐘 K 線，賣出價 1,030" style={{ position: 'absolute', left: 80, top: 158, width: 850, height: 560 }} />
    <img src={c8021_1105} alt="尖點 8021 在 11 月 5 日的 5 分鐘 K 線，賣出價 350.5" style={{ position: 'absolute', left: 990, top: 158, width: 850, height: 560 }} />
    <div style={{ position: 'absolute', left: 80, top: 744, width: 850 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>出場理由</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>技術</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>南電跌破日線 EMA144（1,042）。尖點前一天收 378，已經低於 EMA169（403.5）</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>籌碼</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>買進後外資再賣超南電 5,203 張、尖點 4,202 張</div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 990, top: 744, width: 850 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>南電賠 23.6%、尖點賠 31.5%，合計 47.7 萬。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>兩檔當天都收跌停，賣是對的，但停損太晚，又只賣一半。留下的 1 張南電到 12/23 虧 67.1%。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>圖：依 Yahoo Finance 5 分 K 繪製，黃線是我的賣出價，藍線是 VWAP。資料：證交所。</p>
    <PageNo />
  </div>
);

const T1105Y: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>11/5 買陽明 2 張：運價連四週漲，股價淨值比 0.67</h2>
    <img src={c2609_1105} alt="陽明 2609 在 11 月 5 日的 5 分鐘 K 線，成交價 60.9" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>黃線：我的成交價　黃點：成交的時間　藍線：VWAP</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>10:29 成交價</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>60.9</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>成本</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>12.2 萬</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>占資金</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>1.2%</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>12/23 收盤</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: loss }}>60.2</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 936, width: 1110, margin: 0, fontSize: 28, lineHeight: '42px' }}>{''}<br />{''}</p>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>進場理由</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>產業</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>上海出口集裝箱運價指數（SCFI）10/30 報 3,687 點，連四週上漲</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>基本</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>9 月營收 217 億，年增 70%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>籌碼</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>外資 11/2 到 11/4 買超 14,040 張，資金從電子轉過來</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '30px 0 26px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>股價只跌 1.1%，大盤同期跌 10.4%。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>方向想對了，部位卻只有 12 萬，對整個帳戶幾乎沒有幫助。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>圖：依 Yahoo Finance 5 分 K 繪製。資料：證交所、經濟日報、Yahoo 股市月營收。</p>
    <PageNo />
  </div>
);

const T1126: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>11/26 加買尖點 1 張：股價腰斬後攤平</h2>
    <img src={c8021_1126} alt="尖點 8021 在 11 月 26 日的 5 分鐘 K 線，成交價 254" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>黃線：我的成交價　黃點：成交的時間　藍線：VWAP</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>11:04 成交價</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>254</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>成本</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>25.4 萬</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>2 張均價</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>381.5</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>12/23 收盤</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: loss }}>192</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 936, width: 1110, margin: 0, fontSize: 28, lineHeight: '42px' }}>買完半小時就跌到 226.5，攤平攤到自己躺平。</p>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>進場理由</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>技術</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>開盤殺到 244.5 後站回 254，離日線 EMA576（236.7）不遠</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>基本</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>10 月營收 8.47 億，連 8 個月月增</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>籌碼</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>外資前一天買超 941 張</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>委託</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>9:30 委買是委賣的 2.36 倍</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '30px 0 26px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>買完半小時就跌破 EMA576，最低 226.5。收盤拉回 261.5，但這筆其實是在攤平。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>投信 11/25、11/26 賣超 2,331 張，我沒有注意到。到 12/23 又跌 24.4%。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>圖：依 Yahoo Finance 5 分 K 繪製。資料：證交所、Yahoo 股市月營收。</p>
    <PageNo />
  </div>
);

const T1215: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>12/15 買金像電 3 張：兩天賺 26.7 萬，一週後倒賠 12.4 萬</h2>
    <img src={c2368_1215} alt="金像電 2368 在 12 月 15 日的 5 分鐘 K 線，成交價 625" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>黃線：我的成交價　黃點：成交的時間　藍線：VWAP</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>10:54 成交價</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>625</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>成本</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>187.8 萬</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>占資金</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>18.8%</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>12/23 收盤</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: loss }}>587</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 936, width: 1110, margin: 0, fontSize: 28, lineHeight: '42px' }}>本來算好再賺 49 次就回本，現在連這一次都還回去了。</p>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>進場理由</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>基本</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>11 月營收 93.69 億，年增 71.8%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>評價</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>股價從 995 跌到 640，本益比從 42.9 倍降到 19.2 倍</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>籌碼</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>外資 12/11、12/14 兩天買超 5,797 張</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '30px 0 26px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>12/17 收 718，帳面賺 26.7 萬，我沒有賣。12/23 收 587，變成賠 12.4 萬。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>已經跌破 12/15 的低點 600，照原本的想法該出場，但我還抱著。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>投信 12/11、12/14 反而賣超 6,617 張。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>圖：依 Yahoo Finance 5 分 K 繪製。資料：證交所、Yahoo 股市月營收。</p>
    <PageNo />
  </div>
);

/* ---------- 查證頁：每句引用的數據對應一張查詢截圖 ---------- */

const VAccount: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>平台帳戶頁：累積虧損 3,853,410 元</h2>
    <div style={{ position: 'absolute', left: 80, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>帳戶總覽</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>期初 1,000 萬，報酬率 -38.53%</div>
        <img src={ev_overview} alt="帳戶總覽（期初 1,000 萬，報酬率 -38.53%）" style={{ display: 'block', width: 860, height: 552, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 980, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>期貨已實現損益</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>三筆合計 -1,968,930 元</div>
        <img src={ev_fut_pl} alt="期貨已實現損益（三筆合計 -1,968,930 元）" style={{ display: 'block', width: 860, height: 344, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <p style={{ position: 'absolute', left: 980, top: 620, width: 860, margin: 0, fontSize: 28, lineHeight: '42px', translate: '0px 370px' }}>綠色寫虧損 看起來很環保。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>截圖：股市大富翁「10501 期貨與選擇權交易實務」競技場，2026/12/23 收盤後。</p>
    <PageNo />
  </div>
);

const V1008: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>查證 10/8：美股創高、委買 1.50 倍、外資賣超 758.5 億</h2>
    <div style={{ position: 'absolute', left: 80, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>{'S&P 500 在 10/6 創收盤新高'}</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>壹蘋新聞網，2026/10/8</div>
        <img src={ev_n_sp} alt={'S&P 500 在 10/6 創收盤新高（壹蘋新聞網，2026/10/8）'} style={{ display: 'block', width: 860, height: 123, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>9:30 委買 3,659 萬張，委賣 2,438 萬張，相除是 1.50</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>證交所，每 5 秒委託成交統計</div>
        <img src={ev_mi5_1008} alt="9:30 委買 3,659 萬張，委賣 2,438 萬張，相除是 1.50（證交所，每 5 秒委託成交統計）" style={{ display: 'block', width: 860, height: 212, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 980, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>外資當天賣超 758.5 億</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>證交所，三大法人買賣金額統計表</div>
        <img src={ev_bfi_1008} alt="外資當天賣超 758.5 億（證交所，三大法人買賣金額統計表）" style={{ display: 'block', width: 860, height: 329, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>資料：壹蘋新聞網、證交所。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。</p>
    <PageNo />
  </div>
);

const V1022: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>10/14 到 10/22：CPI 3.7%、期貨跌 1,819 點、外資只買一天</h2>
    <div style={{ position: 'absolute', left: 80, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>9 月 CPI 年增 3.7%，預期是 3.6%</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>自由財經，2026/10/15</div>
        <img src={ev_n_cpi2} alt="9 月 CPI 年增 3.7%，預期是 3.6%（自由財經，2026/10/15）" style={{ display: 'block', width: 860, height: 223, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>10/15 台指期日盤跌 1,819 點</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>期交所，期貨每日交易行情</div>
        <img src={ev_fut_1015} alt="10/15 台指期日盤跌 1,819 點（期交所，期貨每日交易行情）" style={{ display: 'block', width: 860, height: 240, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 980, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>外資結束連 10 賣</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>鉅亨網，10/21。文中的 9.6 億和證交所不同，簡報用證交所</div>
        <img src={ev_n_ten} alt="外資結束連 10 賣（鉅亨網，10/21。文中的 9.6 億和證交所不同，簡報用證交所）" style={{ display: 'block', width: 860, height: 183, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>10/21 外資買超 22.4 億</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>證交所，三大法人買賣金額統計表</div>
        <img src={ev_bfi_1021} alt="10/21 外資買超 22.4 億（證交所，三大法人買賣金額統計表）" style={{ display: 'block', width: 860, height: 155, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>10/22 外資賣超約 816 億，又碰上颱風</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>鉅亨網，2026/10/22</div>
        <img src={ev_n_typhoon} alt="10/22 外資賣超約 816 億，又碰上颱風（鉅亨網，2026/10/22）" style={{ display: 'block', width: 860, height: 109, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>資料：自由財經、期交所、鉅亨網、證交所。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。</p>
    <PageNo />
  </div>
);

const V8046A: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>查證南電：9 月營收 55.86 億，創 45 個月新高</h2>
    <div style={{ position: 'absolute', left: 80, top: 150, width: 920, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 920 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>2026 年 9 月 55.86 億，年增 57.82%</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>Yahoo 股市，南電每月營收（單位：千元）</div>
        <img src={ev_rev_8046} alt="2026 年 9 月 55.86 億，年增 57.82%（Yahoo 股市，南電每月營收（單位：千元））" style={{ display: 'block', width: 920, height: 726, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1050, top: 150, width: 790, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 790 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>上次比它高是 2022 年 12 月，隔了 45 個月</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>Yahoo 股市，同一張表往下翻</div>
        <img src={ev_rev_8046b} alt="上次比它高是 2022 年 12 月，隔了 45 個月（Yahoo 股市，同一張表往下翻）" style={{ display: 'block', width: 790, height: 384, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 790 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>新聞也寫 45 個月新高</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>FTNN，2026/10/4</div>
        <img src={ev_n_ftnnrev} alt="新聞也寫 45 個月新高（FTNN，2026/10/4）" style={{ display: 'block', width: 790, height: 264, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>資料：Yahoo 股市、FTNN。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。</p>
    <PageNo />
  </div>
);

const V8046B: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>南電：目標價 2,000、本益比 157 倍、外資在賣</h2>
    <div style={{ position: 'absolute', left: 80, top: 150, width: 980, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 980 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>外資把目標價調到 2,000 元</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>FTNN，2026/10/2</div>
        <img src={ev_n_ftnntp} alt="外資把目標價調到 2,000 元（FTNN，2026/10/2）" style={{ display: 'block', width: 980, height: 341, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 980 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>10/21 ABF 族群盤中漲 6.5%</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>CMoney，2026/10/21</div>
        <img src={ev_n_abf} alt="10/21 ABF 族群盤中漲 6.5%（CMoney，2026/10/21）" style={{ display: 'block', width: 980, height: 206, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1110, top: 150, width: 730, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 730 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>買進前一天本益比 157.46 倍</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>證交所，個股日本益比</div>
        <img src={ev_per_8046} alt="買進前一天本益比 157.46 倍（證交所，個股日本益比）" style={{ display: 'block', width: 730, height: 141, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 730 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>10/7 到 10/21 外資合計賣超 3,965 張</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>Yahoo 股市，三大法人買賣超</div>
        <img src={ev_ins_8046a} alt="10/7 到 10/21 外資合計賣超 3,965 張（Yahoo 股市，三大法人買賣超）" style={{ display: 'block', width: 730, height: 501, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 936, width: 980, margin: 0, fontSize: 28, lineHeight: '42px' }}>{''}<br />{''}</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>資料：FTNN、CMoney、證交所、Yahoo 股市。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。</p>
    <PageNo />
  </div>
);

const V8021A: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>查證尖點：3 月到 9 月營收連 7 個月月增</h2>
    <div style={{ position: 'absolute', left: 80, top: 150, width: 640, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 640 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>3 月到 9 月的月增率都是正的</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>Yahoo 股市，尖點每月營收（單位：千元）</div>
        <img src={ev_rev_8021} alt="3 月到 9 月的月增率都是正的（Yahoo 股市，尖點每月營收（單位：千元））" style={{ display: 'block', width: 640, height: 754, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 780, top: 150, width: 1060, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 1060 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>買進前一天本益比 102 倍</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>證交所，個股日本益比</div>
        <img src={ev_per_8021} alt="買進前一天本益比 102 倍（證交所，個股日本益比）" style={{ display: 'block', width: 1060, height: 303, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <p style={{ position: 'absolute', left: 780, top: 600, width: 1060, margin: 0, fontSize: 28, lineHeight: '42px' }}>{''}<br />{''}</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>資料：Yahoo 股市、證交所。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。</p>
    <PageNo />
  </div>
);

const V1105S: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>查證 11/5 賣出：跌破 Vegas 通道，外資也在賣</h2>
    <div style={{ position: 'absolute', left: 80, top: 150, width: 700, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 700 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>南電賣出價 1,030，低於 EMA144</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>EMA144 用前一天收盤算是 1,042</div>
        <img src={ema8046} alt="南電賣出價 1,030，低於 EMA144（EMA144 用前一天收盤算是 1,042）" style={{ display: 'block', width: 700, height: 329, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 700 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>尖點 11/4 收 378，低於 EMA169</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>EMA169 是 403.5</div>
        <img src={ema8021} alt="尖點 11/4 收 378，低於 EMA169（EMA169 是 403.5）" style={{ display: 'block', width: 700, height: 329, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 830, top: 150, width: 490, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 490 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>南電外資賣超 5,203 張</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>10/22 到 11/4 合計</div>
        <img src={ev_ins_8046b} alt="南電外資賣超 5,203 張（10/22 到 11/4 合計）" style={{ display: 'block', width: 490, height: 556, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1350, top: 150, width: 490, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 490 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>尖點外資賣超 4,202 張</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>10/22 到 11/4 合計</div>
        <img src={ev_ins_8021} alt="尖點外資賣超 4,202 張（10/22 到 11/4 合計）" style={{ display: 'block', width: 490, height: 556, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>左邊日線圖用 Yahoo Finance 收盤價自己計算 EMA。右邊是 Yahoo 股市的三大法人買賣超，紅框是後來加的。</p>
    <PageNo />
  </div>
);

const V2609: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>查證陽明：運價連四週漲，股價淨值比 0.67</h2>
    <div style={{ position: 'absolute', left: 80, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>SCFI 報 3,687.35 點，連四週上漲</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>經濟日報，2026/10/31</div>
        <img src={ev_n_scfi} alt="SCFI 報 3,687.35 點，連四週上漲（經濟日報，2026/10/31）" style={{ display: 'block', width: 860, height: 163, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>9 月營收 217 億，年增 69.94%</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>Yahoo 股市，陽明每月營收（單位：千元）</div>
        <img src={ev_rev_2609} alt="9 月營收 217 億，年增 69.94%（Yahoo 股市，陽明每月營收（單位：千元））" style={{ display: 'block', width: 860, height: 418, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 980, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>11/4 股價淨值比 0.67</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>證交所，個股日本益比、殖利率及股價淨值比</div>
        <img src={ev_per_2609} alt="11/4 股價淨值比 0.67（證交所，個股日本益比、殖利率及股價淨值比）" style={{ display: 'block', width: 860, height: 246, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>外資 11/2 到 11/4 買超 14,040 張</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>Yahoo 股市，三大法人買賣超</div>
        <img src={ev_ins_2609} alt="外資 11/2 到 11/4 買超 14,040 張（Yahoo 股市，三大法人買賣超）" style={{ display: 'block', width: 860, height: 358, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>資料：經濟日報、證交所、Yahoo 股市。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。</p>
    <PageNo />
  </div>
);

const V8021B: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>查證 11/26 加買尖點：營收第 8 個月月增，但投信在賣</h2>
    <div style={{ position: 'absolute', left: 80, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>10 月營收 8.47 億，月增 2.06%</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>Yahoo 股市，尖點每月營收（單位：千元）</div>
        <img src={ev_rev_8021b} alt="10 月營收 8.47 億，月增 2.06%（Yahoo 股市，尖點每月營收（單位：千元））" style={{ display: 'block', width: 860, height: 510, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 980, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>外資前一天買超 941 張，投信兩天賣超 2,331 張</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>Yahoo 股市，三大法人買賣超</div>
        <img src={ev_ins_8021b} alt="外資前一天買超 941 張，投信兩天賣超 2,331 張（Yahoo 股市，三大法人買賣超）" style={{ display: 'block', width: 860, height: 311, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>9:30 委買 3,980 萬張，委賣 1,683 萬張，相除是 2.36</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>證交所，每 5 秒委託成交統計</div>
        <img src={ev_mi5_1126} alt="9:30 委買 3,980 萬張，委賣 1,683 萬張，相除是 2.36（證交所，每 5 秒委託成交統計）" style={{ display: 'block', width: 860, height: 212, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>資料：Yahoo 股市、證交所。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。</p>
    <PageNo />
  </div>
);

const V2368: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>查證金像電：營收年增 71.81%，本益比從 42.9 降到 19.2</h2>
    <div style={{ position: 'absolute', left: 80, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>10/21 本益比 42.89 倍</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>證交所，個股日本益比</div>
        <img src={ev_per_2368a} alt="10/21 本益比 42.89 倍（證交所，個股日本益比）" style={{ display: 'block', width: 860, height: 246, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>12/14 本益比 19.19 倍</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>證交所，個股日本益比</div>
        <img src={ev_per_2368b} alt="12/14 本益比 19.19 倍（證交所，個股日本益比）" style={{ display: 'block', width: 860, height: 246, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: 980, top: 150, width: 860, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>11 月營收 93.69 億，年增 71.81%</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>Yahoo 股市，金像電每月營收（單位：千元）</div>
        <img src={ev_rev_2368} alt="11 月營收 93.69 億，年增 71.81%（Yahoo 股市，金像電每月營收（單位：千元））" style={{ display: 'block', width: 860, height: 418, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
      <div style={{ width: 860 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', fontWeight: 700 }}>外資兩天買超 5,797 張，投信賣超 6,617 張</div>
        <div style={{ fontSize: 22, lineHeight: '30px', color: muted, marginBottom: 8 }}>Yahoo 股市，三大法人買賣超</div>
        <img src={ev_ins_2368} alt="外資兩天買超 5,797 張，投信賣超 6,617 張（Yahoo 股市，三大法人買賣超）" style={{ display: 'block', width: 860, height: 213, border: `1px solid ${rule}`, boxSizing: 'border-box' }} />
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>資料：證交所、Yahoo 股市。紅框、黃底和灰色虛線是後來加的，虛線代表中間有省略。</p>
    <PageNo />
  </div>
);

/* ---------- 來源 ---------- */

const Sources: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>資料來源</h2>
    <div style={{ position: 'absolute', left: 80, top: 176, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 1fr', columnGap: 40, padding: '27px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>交易紀錄和損益</div>
        <div>股市大富翁「10501 期貨與選擇權交易實務」競技場，2026/10/8 到 12/23，16 筆</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 1fr', columnGap: 40, padding: '27px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>K 線圖</div>
        <div>10/8、10/21、10/22 期貨：TradingView 截圖。股票：依 Yahoo Finance 5 分 K 繪製</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 1fr', columnGap: 40, padding: '27px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>證交所</div>
        <div>加權指數、個股日成交、三大法人買賣超、每 5 秒委託成交統計、本益比</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 1fr', columnGap: 40, padding: '27px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>期交所</div>
        <div>期貨日行情、最後結算價、三大法人未平倉</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 1fr', columnGap: 40, padding: '27px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>營收和個股籌碼</div>
        <div>Yahoo 股市，日線 EMA 也是用 Yahoo Finance 的收盤價算的</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 1fr', columnGap: 40, padding: '27px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>新聞</div>
        <div>鉅亨網、經濟日報、自由財經、壹蘋新聞網、FTNN、CMoney、中央社</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1560, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>本報告是課程模擬交易的紀錄和檢討，不是投資建議。</p>
    <PageNo />
  </div>
);

export const meta: SlideMeta = {
  title: '台股模擬交易期末報告',
  createdAt: '2026-12-16T06:47:28.628Z',
};

// @notes-begin (generated from humanize/plan.py)
export const notes: (string | undefined)[] = [
  `大家好，我是李鈞盛。這學期我用 1,000 萬元的模擬帳戶操作台股，期貨和股票都有做。背景這條線是加權指數，黃點是我進場的日子。可以看到指數一路往下，我卻一直在買。接下來會挑主要的幾筆，說明為什麼買，還有錯在哪裡。`,
  `先講結果，數字算到 12 月 23 日收盤。1,000 萬剩下大約 615 萬，賠了 38.5%，同一段時間大盤跌 25%。說輸給大盤太難聽，我是跌得比大盤快。虧最多的是南電和 10 月的兩口大台，各賠大約 120 萬。七個商品全部是賠的，連最後買的金像電也從賺變成賠。`,
  `這是股市大富翁的帳戶頁，數字跟剛才那頁一樣。平台用綠色寫虧損，整頁看起來很環保。`,
  `這張是大盤日線。六次進場的指數，從 49,313 一路降到 36,102，每次都買在比上次低的位置。白字是影響比較大的事件：10 月的美國 CPI、11 月的期中選舉、11 月 18 日輝達財報碰上結算，還有 12 月 7 日單日跌 2,077 點。12 月 21 日反彈到 3 萬 9 千多，23 日又跌了 1,396 點。`,
  `這是完整的交易紀錄，期貨 7 筆、股票 9 筆，賣出和結算都是出場，沒有任何一筆放空。後面的 K 線圖，黃線是我的成交價，黃點是成交的那一刻。大部分的交易講完會接一頁查證，放我引用的數據從哪裡查到的，那幾頁我會翻得比較快。`,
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
  `（初稿）同一天我買了兩張陽明，想避開電子股。運價連漲四週，股價只有淨值的 0.67 倍，外資三天買了一萬四千張。到 12 月 23 日只跌 1.1%，大盤同期跌了一成。可惜部位只有 12 萬，幫助不大。`,
  `運價連四週上漲和股價淨值比 0.67，出處都在這頁。`,
  `（初稿）尖點從 509 跌到 254，等於腰斬，我又買了一張。那時候價格離長天期均線不遠，營收也還在成長。結果買完大約半小時就跌到 226.5。說實話，這筆主要是想攤平，攤到最後自己躺平。投信那兩天也賣了兩千多張，我沒有注意到。`,
  `右上角就是我當時沒看到的投信賣超。`,
  `（初稿）最後一筆是金像電。11 月營收年增 71.8%，股價從 995 跌到 640，本益比從 42.9 倍降到 19.2 倍，比買南電那時候合理很多。買完兩天後股價到 718，帳面賺 26.7 萬，我沒有賣。12 月 23 日跌到 587，變成賠 12.4 萬，也跌破了 12 月 15 日的低點 600。照原本的想法應該出場，但我到收盤還抱著。本來算好再賺 49 次就回本，現在連這一次都還回去了。`,
  `左邊是兩個日期的本益比，右邊是營收和法人買賣超。`,
  `這是資料來源。10 月的三張期貨圖是 TradingView 截圖，股票的 K 線圖是用 Yahoo Finance 的資料畫的，成交時間和損益都來自股市大富翁。我的報告到這裡，謝謝大家，有問題歡迎提出。`,
];
// @notes-end

export default [
  Cover,
  Result,
  VAccount,
  Market,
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
  T1126,
  V8021B,
  T1215,
  V2368,
  Sources,
] satisfies Page[];
