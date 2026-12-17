import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';
import arbiter from './assets/arbiter.png';
import equity from './assets/equity.png';
import exposure from './assets/exposure.png';
import k2412 from './assets/k_2412.png';
import k3702 from './assets/k_3702.png';
import k6672 from './assets/k_6672.png';
import ruleTimeline from './assets/rule_timeline.png';
import ruleTrades from './assets/rule_trades.png';

export const design: DesignSystem = {
  palette: { bg: '#F4F6F5', text: '#17211F', accent: '#FFD60A' },
  fonts: {
    display: '"PingFang TC", "Microsoft JhengHei", "Noto Sans TC", sans-serif',
    body: '"PingFang TC", "Microsoft JhengHei", "Noto Sans TC", sans-serif',
  },
  typeScale: { hero: 132, body: 28 },
  radius: 0,
};

// Extra palette outside the DesignSystem shape. 台股慣例：紅漲（賺）綠跌（賠）。黃色是 AI 組，藍色是規則組。
const muted = '#5C6B67';
const rule = '#CBD3D0';
const ink = '#131722';
const gain = '#D0202E';
const loss = '#0B7A4B';
const blue = '#2B6CC4';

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

const PageNo = ({ part }: { part?: string }) => {
  const { current, total } = useSlidePageNumber();
  return (
    <span style={{ position: 'absolute', right: 80, top: 1002, fontSize: 22, lineHeight: '30px', color: muted }}>
      {`${part ? `${part}　` : ''}${current} / ${total}`}
    </span>
  );
};

/* ---------- 封面 ---------- */

const Cover: Page = () => (
  <div style={{ ...fill, background: ink, color: '#F4F6F5' }}>
    <svg viewBox="0 0 1920 520" style={{ position: 'absolute', left: 0, top: 400, width: 1920, height: 520 }} role="img" aria-label="加權指數、AI 組和規則組 9 月 24 日到 12 月 16 日的走勢">
      <polyline
        points="0.0,67.1 40.9,80.8 81.7,70.0 122.6,55.6 163.4,51.3 204.3,8.2 245.1,4.3 286.0,4.9 326.8,22.1 367.7,22.5 408.5,56.0 449.4,46.1 490.2,103.9 531.1,99.0 571.9,109.1 612.8,127.6 653.6,106.8 694.5,136.4 735.3,165.3 776.2,175.5 817.0,231.9 857.9,244.4 898.7,292.4 939.6,289.3 980.4,252.7 1021.3,198.7 1062.1,239.4 1103.0,219.0 1143.8,340.6 1184.7,402.3 1225.5,485.9 1266.4,343.1 1307.2,410.4 1348.1,377.0 1388.9,371.6 1429.8,308.3 1470.6,293.6 1511.5,303.7 1552.3,276.0 1593.2,313.7 1634.0,386.3 1674.9,383.1 1715.7,395.1 1756.6,386.5 1797.4,458.7 1838.3,451.2 1879.1,483.5 1920.0,456.8"
        fill="none"
        stroke="#7C8798"
        strokeWidth={5}
        strokeLinejoin="round"
      />
      <polyline
        points="0.0,67.1 40.9,68.5 81.7,67.1 122.6,67.2 163.4,55.5 204.3,57.7 245.1,62.5 286.0,64.1 326.8,63.2 367.7,56.3 408.5,58.5 449.4,53.1 490.2,61.6 531.1,54.8 571.9,61.3 612.8,57.9 653.6,59.2 694.5,62.9 735.3,61.3 776.2,66.0 817.0,71.2 857.9,78.7 898.7,83.6 939.6,90.1 980.4,84.2 1021.3,81.4 1062.1,81.1 1103.0,75.6 1143.8,86.3 1184.7,89.2 1225.5,96.4 1266.4,90.2 1307.2,88.8 1348.1,89.6 1388.9,91.8 1429.8,82.1 1470.6,77.2 1511.5,73.9 1552.3,70.2 1593.2,68.3 1634.0,75.6 1674.9,71.6 1715.7,71.4 1756.6,65.9 1797.4,71.7 1838.3,71.0 1879.1,70.1 1920.0,71.4"
        fill="none"
        stroke="#5AA9FF"
        strokeWidth={6}
        strokeLinejoin="round"
      />
      <polyline
        points="0.0,67.1 40.9,70.3 81.7,62.9 122.6,59.7 163.4,52.2 204.3,47.7 245.1,44.6 286.0,50.1 326.8,52.8 367.7,49.0 408.5,66.4 449.4,62.7 490.2,68.0 531.1,65.7 571.9,81.6 612.8,87.6 653.6,80.1 694.5,79.3 735.3,94.2 776.2,94.8 817.0,95.8 1797.4,95.8 1838.3,94.2 1879.1,92.3 1920.0,95.5"
        fill="none"
        stroke="#FFD60A"
        strokeWidth={6}
        strokeLinejoin="round"
      />
    </svg>
    <h1 style={{ position: 'absolute', left: 100, top: 96, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 'var(--osd-size-hero)', fontWeight: 700, lineHeight: '170px' }}>
      AI 選股系統模擬交易報告
    </h1>
    <p style={{ position: 'absolute', left: 104, top: 280, width: 1600, margin: 0, fontSize: 44, lineHeight: '62px', color: '#D5DAE1' }}>
      兩個帳戶各 1,000 萬：一個有 AI 審核，一個只照規則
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
    <p style={{ position: 'absolute', left: 104, top: 994, width: 1400, margin: 0, fontSize: 22, lineHeight: '32px', color: '#9AA3B2' }}>
      報酬率走勢，9/24 到 12/16　黃線：AI 組　藍線：規則組　灰線：加權指數
    </p>
  </div>
);

/* ---------- 結果 ---------- */

const Result: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>大盤跌 23%，兩個帳戶都只小賠</h2>
    <img src={equity} alt="AI 組、規則組和加權指數的報酬率走勢" style={{ position: 'absolute', left: 80, top: 168, width: 1180, height: 700 }} />
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>AI 組</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: loss }}>-1.70%</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>1,000 萬剩 983.0 萬</div>
      </div>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>規則組</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: loss }}>-0.26%</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>1,000 萬剩 997.4 萬</div>
      </div>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>加權指數</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>-23.2%</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>48,025 跌到 36,867</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '4px 0 18px' }} />
      <div style={{ fontSize: 28, lineHeight: '42px' }}>我自己手動操作：-35.7%</div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>寫了一套風控系統給程式用，忘記給自己也裝一套。</p>
    <PageNo />
  </div>
);

const Exposure: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>賠得少，主要是因為大部分時間沒買</h2>
    <img src={exposure} alt="兩組每天的持股比例" style={{ position: 'absolute', left: 80, top: 168, width: 1180, height: 700 }} />
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>平均持股比例</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>13% / 21%</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>AI 組 / 規則組，其他都是現金</div>
      </div>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>AI 組完全沒持股</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>26 天</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>有紀錄的交易日共 48 天</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0 0 20px' }} />
      <p style={{ margin: '0px 0 0', fontSize: 30, lineHeight: '44px' }}>系統把 47 天裡的 29 天判定為偏空，偏空時買進金額自動減半。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>所以這個成績不能說是選股比大盤強。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>空手 26 天，是它這學期最好的一筆操作。</p>
    <PageNo />
  </div>
);

/* ---------- 系統怎麼跑 ---------- */

const System: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>系統每天自動跑</h2>
    <div style={{ position: 'absolute', left: 80, top: 160, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 830px 580px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>06:30</div>
        <div>看大盤狀態，用規則篩出候選股，再讓 AI 正反方辯論</div>
        <div>今天要不要買、買哪幾檔</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 830px 580px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>07:45</div>
        <div>算好買進區間、停損和目標價</div>
        <div>推播建議到 Discord</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 830px 580px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>盤中每 5 分鐘</div>
        <div>比對現價有沒有碰到買進區間、停損、目標價</div>
        <div>到價就推播</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 830px 580px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>每 15 分鐘</div>
        <div>收新聞，檢查有沒有推翻當初買進的理由</div>
        <div>有的話推播「論點失效」</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 830px 580px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>14:45 起</div>
        <div>抓收盤行情和三大法人，用日 K 模擬成交</div>
        <div>更新兩個帳戶的損益</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 830px 580px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>週六 10:00</div>
        <div>統計每種選股訊號的勝率</div>
        <div>表現差的訊號減碼或淘汰</div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 80, top: 720, width: 1760, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 30 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>Discord 推播</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>609 則</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>AI 發言紀錄</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>1,581 筆</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>推出的買進建議</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>105 筆</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>帳戶真的買進</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>48 筆</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 900, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>它每天 06:30 上工，我每天 06:30 還在睡。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>推播和 AI 發言的期間是 9/25 到 12/16。</p>
    <PageNo part="系統設定" />
  </div>
);

const Levels: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>買進價、停損和目標價都用公式算</h2>
    <div style={{ position: 'absolute', left: 80, top: 168, width: 1192 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 470px 540px', columnGap: 36, paddingBottom: 12, fontSize: 26, lineHeight: '38px', color: muted }}>
        <div>買法</div>
        <div>用在哪裡</div>
        <div>買進區間</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 470px 540px', columnGap: 36, padding: '28px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>拉回</div>
        <div>拉回月線</div>
        <div>收盤和月線的中間，上下 0.35 ATR</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 470px 540px', columnGap: 36, padding: '28px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>順勢</div>
        <div>法人連買、營收成長、投信作帳</div>
        <div>收盤 -0.8 到 +0.1 ATR</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 470px 540px', columnGap: 36, padding: '28px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>突破</div>
        <div>突破前高</div>
        <div>收盤 -0.6 到 +0.2 ATR</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 470px 540px', columnGap: 36, padding: '28px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>事件</div>
        <div>新聞題材，只有 AI 組用</div>
        <div>收盤 -0.5 到 +0.3 ATR</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0 0 30px' }} />
      <p style={{ margin: '0px 0 0', fontSize: 30, lineHeight: '44px' }}>3 個交易日內沒碰到買進區間就取消，不追價。</p>
    </div>
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>買到之後怎麼賣</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>停損</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>往下 2 ATR，長抱 3 ATR</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>第一目標</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>賺 1.5R 先賣一半，停損改成買進價</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>第二目標</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>賺 3R 全部賣掉</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>時間到</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>15 個交易日，長抱 40 個</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '24px 0 20px' }} />
      <p style={{ margin: '0px 0 0', fontSize: 30, lineHeight: '44px' }}>規則組只有營收成長算長抱，AI 組由仲裁決定。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>{''}<br />{''}</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>ATR 是最近 14 天平均一天的波動幅度。R 是買進價到停損的距離，後面用它來比較每筆賺賠。</p>
    <PageNo part="系統設定" />
  </div>
);

const Sizing: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>買多少由停損距離決定，遇到壞消息再打折</h2>
    <div style={{ position: 'absolute', left: 80, top: 168, width: 1140 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 884px', columnGap: 36, padding: '28px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>先決定賠多少</div>
        <div>規則組每筆最多賠本金 1%，AI 組看信心，0.5% 到 0.82%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 884px', columnGap: 36, padding: '28px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>再換成股數</div>
        <div>可以賠的錢 ÷（買進區間上緣 - 停損）</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 884px', columnGap: 36, padding: '28px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>三種情況打對折</div>
        <div>大盤偏空、這種訊號最近成績差、CPI 或非農等數據公布前，同時發生就一直乘 0.5</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 884px', columnGap: 36, padding: '28px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>太大或太小</div>
        <div>一檔最多占本金 20%；打完折低於 3% 就不買</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '220px 884px', columnGap: 36, padding: '28px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>檔數上限</div>
        <div>每組最多同時 12 檔，同一個產業最多 3 檔</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0' }} />
    </div>
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>怎樣算大盤偏空</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>七個指標各打分數，好的 +1，壞的 -1，加起來 -2 以下就是偏空。</p>
      <div style={{ height: 2, background: rule, margin: '22px 0 8px' }} />
      <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>國外</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>VIX、美債殖利率、美元指數</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>匯率</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>台幣 20 天升貶</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>大盤</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>加權指數和月線、季線</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>外資</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>現貨買賣超、台指期部位</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>偏空只會買少一點，不會停止買進。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>我用這條公式重算帳戶的 50 張委託單，股數全部一致。</p>
    <PageNo part="系統設定" />
  </div>
);

const Costs: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>手續費和交易稅：規則組扣完成本才變成賠錢</h2>
    <div style={{ position: 'absolute', left: 80, top: 168, width: 1040 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '360px 300px 300px', columnGap: 40, paddingBottom: 14, fontSize: 32, lineHeight: '44px', fontWeight: 700 }}>
        <div />
        <div style={{ textAlign: 'right' }}><span style={{ color: '#E0B400' }}>■</span>{' AI 組'}</div>
        <div style={{ textAlign: 'right' }}><span style={{ color: blue }}>■</span>{' 規則組'}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '360px 300px 300px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 38, lineHeight: '50px', fontWeight: 700 }}>
        <div>扣成本前</div>
        <div style={{ textAlign: 'right', color: loss }}>-129,469</div>
        <div style={{ textAlign: 'right', color: gain }}>+12,685</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '360px 300px 300px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '50px', fontWeight: 400 }}>
        <div>手續費</div>
        <div style={{ textAlign: 'right' }}>-20,291</div>
        <div style={{ textAlign: 'right' }}>-34,766</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '360px 300px 300px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '50px', fontWeight: 400 }}>
        <div>證交稅</div>
        <div style={{ textAlign: 'right' }}>-21,164</div>
        <div style={{ textAlign: 'right' }}>-36,614</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '360px 300px 300px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 38, lineHeight: '50px', fontWeight: 700 }}>
        <div>扣成本後</div>
        <div style={{ textAlign: 'right', color: loss }}>-170,924</div>
        <div style={{ textAlign: 'right', color: loss }}>-58,695</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0 0 30px' }} />
      <p style={{ margin: '0px 0 0', fontSize: 30, lineHeight: '44px' }}>規則組平均一筆買 49 萬，來回成本約 2,900 元，25 筆就是 7.1 萬。</p>
    </div>
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>系統怎麼收</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>手續費</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>成交金額的 0.1425%，買和賣各收一次，沒有算券商折扣</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>證交稅</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>成交金額的 0.3%，賣出時收</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '26px 0 22px' }} />
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>一買一賣合計</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>0.585%</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>股價要漲超過這個數字才開始賺</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>規則組忙了三個月賺 1.3 萬，手續費和稅收走 7.1 萬。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>左表只算已平倉的 11 筆和 25 筆。加上還沒賣的部位，整段期間的成本是 AI 組 4.8 萬、規則組 7.6 萬。</p>
    <PageNo part="系統設定" />
  </div>
);

const Fills: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>摩擦成本：成交價用日 K 推算，滑價算 0</h2>
    <div style={{ position: 'absolute', left: 80, top: 168, width: 1140 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '180px 924px', columnGap: 36, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>買進</div>
        <div>最低價碰到買進區間就算買到，取開盤價和區間上緣較低的</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '180px 924px', columnGap: 36, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>停損</div>
        <div>跌到停損價就賣，開盤就跌破時用開盤價賣（20 次有 4 次）</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '180px 924px', columnGap: 36, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>目標價</div>
        <div>漲到目標價就賣，開盤就超過時用開盤價賣</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '180px 924px', columnGap: 36, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>{''}<br />{''}</div>
        <div>{''}<br />{''}</div>
      </div>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>沒有算進去的摩擦成本</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>滑價、買賣價差、漲跌停買賣不到，還有零股成交量不夠。95 筆成交全部都有零股，真的下單不一定買得到這個價。</p>
    </div>
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>如果加上滑價，報酬率會變成</h3>
      <div style={{ height: 18 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '210px 140px 140px', columnGap: 20, paddingBottom: 12, fontSize: 26, lineHeight: '38px', color: muted }}>
        <div>每次成交差</div>
        <div style={{ textAlign: 'right' }}>AI 組</div>
        <div style={{ textAlign: 'right' }}>規則組</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '210px 140px 140px', columnGap: 20, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div>0（現在）</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-1.70%</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-0.26%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '210px 140px 140px', columnGap: 20, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div>0.1%</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-1.89%</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-0.53%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '210px 140px 140px', columnGap: 20, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div>0.2%</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-2.07%</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-0.81%</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0 0 22px' }} />
      <p style={{ margin: '0px 0 0', fontSize: 30, lineHeight: '44px' }}>規則組買賣次數多，滑價對它影響比較大。0.2% 的時候，虧損變成三倍。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>右邊是事後試算：整段期間的成交金額 × 0.1% 或 0.2%，再從期末淨值扣掉。</p>
    <PageNo part="系統設定" />
  </div>
);

const Groups: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>成本和價位公式一樣，差在買之前要不要過 AI</h2>
    <div style={{ position: 'absolute', left: 80, top: 160, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 770px 720px', columnGap: 40, paddingBottom: 16, fontSize: 32, lineHeight: '44px', fontWeight: 700 }}>
        <div />
        <div><span style={{ color: '#E0B400' }}>■</span>{' AI 組'}</div>
        <div><span style={{ color: blue }}>■</span>{' 規則組'}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 770px 720px', columnGap: 40, padding: '22px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>候選股</div>
        <div>六種訊號，多看一種新聞題材，前 8 名送進辯論</div>
        <div>五種訊號，不看新聞，照分數選，一天最多 5 檔</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 770px 720px', columnGap: 40, padding: '22px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>決定買不買</div>
        <div>多方、空方各寫一份理由，再由仲裁決定</div>
        <div>符合規則就買，不問 AI</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 770px 720px', columnGap: 40, padding: '22px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>用哪種買法</div>
        <div>仲裁選</div>
        <div>每條規則固定一種</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 770px 720px', columnGap: 40, padding: '22px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>單筆風險</div>
        <div>看 AI 的信心，0.5% 到 0.82%</div>
        <div>固定 1%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 770px 720px', columnGap: 40, padding: '22px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>出場</div>
        <div>共用的四種，再加「論點失效」：壞消息推翻理由就賣</div>
        <div>只有共用的四種</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 770px 720px', columnGap: 40, padding: '22px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>能不能回測</div>
        <div>不行，模型可能看過後來的新聞</div>
        <div>可以，上線前重跑 88 筆，勝率 32%，平均 -0.16R</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>規則組上線前的回測就是賠的。它的工作是當基準，讓 AI 組來打敗。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>回測期間是 5/4 到 9/23，算的是每筆建議的 R 值，沒有扣手續費和稅。</p>
    <PageNo part="系統設定" />
  </div>
);

/* ---------- 兩個部分的分隔頁 ---------- */

const PartAi: Page = () => (
  <div style={{ ...fill, background: ink, color: '#F4F6F5' }}>
    <div style={{ position: 'absolute', left: 100, top: 250, width: 1700 }}>
      <div style={{ fontSize: 40, lineHeight: '56px', color: '#9AA3B2' }}>第一部分</div>
      <h2 style={{ margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 132, lineHeight: '176px', fontWeight: 700, color: '#FFD60A' }}>AI 組</h2>
      <p style={{ margin: '14px 0 0', fontSize: 40, lineHeight: '58px', color: '#D5DAE1' }}>先讓 AI 正反方辯論，再決定買不買</p>
    </div>
    <div style={{ position: 'absolute', left: 100, top: 700, width: 1720, display: 'flex', gap: 40, borderTop: '2px solid #3A4252', paddingTop: 34 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: '#9AA3B2' }}>報酬率</div>
        <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700 }}>-1.70%</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: '#9AA3B2' }}>買進</div>
        <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700 }}>17 筆</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: '#9AA3B2' }}>平倉勝率</div>
        <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700 }}>36%</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: '#9AA3B2' }}>平均持股</div>
        <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700 }}>13%</div>
      </div>
    </div>
  </div>
);

const PartRule: Page = () => (
  <div style={{ ...fill, background: ink, color: '#F4F6F5' }}>
    <div style={{ position: 'absolute', left: 100, top: 250, width: 1700 }}>
      <div style={{ fontSize: 40, lineHeight: '56px', color: '#9AA3B2' }}>第二部分</div>
      <h2 style={{ margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 132, lineHeight: '176px', fontWeight: 700, color: '#5AA9FF' }}>規則組</h2>
      <p style={{ margin: '14px 0 0', fontSize: 40, lineHeight: '58px', color: '#D5DAE1' }}>五條規則，符合就買</p>
    </div>
    <div style={{ position: 'absolute', left: 100, top: 700, width: 1720, display: 'flex', gap: 40, borderTop: '2px solid #3A4252', paddingTop: 34 }}>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: '#9AA3B2' }}>報酬率</div>
        <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700 }}>-0.26%</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: '#9AA3B2' }}>買進</div>
        <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700 }}>31 筆</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: '#9AA3B2' }}>平倉勝率</div>
        <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700 }}>32%</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: '#9AA3B2' }}>平均持股</div>
        <div style={{ fontSize: 60, lineHeight: '78px', fontWeight: 700 }}>21%</div>
      </div>
    </div>
  </div>
);

/* ---------- 第一部分：AI 組 ---------- */

const AiFlow: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>AI 組：三個角色輪流看，信心 0.5 以上才買</h2>
    <div style={{ position: 'absolute', left: 80, top: 168, width: 1140 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '180px 924px', columnGap: 36, padding: '24px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>候選</div>
        <div>六種訊號打分數，取前 8 檔。新聞題材要夠重要、而且是好消息才算</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '180px 924px', columnGap: 36, padding: '24px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>多方、空方</div>
        <div>本機模型各寫 1 到 5 點理由，只能用系統給的資料</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '180px 924px', columnGap: 36, padding: '24px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>仲裁</div>
        <div>Claude Sonnet 5 看兩邊理由和過去成績，從拉回買進、現價買進、再等等、拒絕選一個</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '180px 924px', columnGap: 36, padding: '24px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>門檻</div>
        <div>信心 0.5 以上才推薦，照信心排序，一天最多 5 檔</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '180px 924px', columnGap: 36, padding: '24px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>失效條件</div>
        <div>買進時就要寫下什麼情況代表看錯了，之後有新聞會拿來比對</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0' }} />
    </div>
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>仲裁總共判斷</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>356 次</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>186 次說買，168 次拒絕，2 次再等等</div>
      </div>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>變成買進建議</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>40 筆</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>186 次說買裡，有 99 次信心不到 0.5</div>
      </div>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>帳戶真的買</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>17 筆</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>21 筆打完折太小或資金不足，2 筆沒買到</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>186 次說買，全部都選「等拉回」，沒有一次敢用現價追。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>9/29 和 9/30 有 16 次仲裁是本機模型做的，之後都用雲端模型。</p>
    <PageNo part="AI 組" />
  </div>
);

/* ---------- 10/22 南電 ---------- */

const Debate: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>10/22 南電：AI 正反方吵完，結論是等拉回買進</h2>
    <div style={{ position: 'absolute', left: 80, top: 168, width: 566, height: 600, boxSizing: 'border-box', background: ink, color: '#E6E9EF', padding: '24px 30px' }}>
      <div style={{ fontSize: 22, lineHeight: '32px', color: '#9AA3B2', marginBottom: 10 }}>多方　信心 0.85</div>
      <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color: '#E6E9EF', fontWeight: 400 }}>營收強勁成長：9月年增57.8%，累計年增41.8%，基本面支撐股價</p>
      <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color: '#E6E9EF', fontWeight: 400 }}>法人目標價2500元：大戶連5周加碼，外資調高目標價至1700元</p>
      <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color: '#E6E9EF', fontWeight: 400 }}>技術面回檔佈局：股價距月線僅-0.2 ATR，處於系統建議買進區間</p>
      <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color: '#E6E9EF', fontWeight: 400 }}>產業鏈偏多：輝達AI工廠合作及ABF載板需求，供應鏈傳導正向</p>
    </div>
    <div style={{ position: 'absolute', left: 677, top: 168, width: 566, height: 600, boxSizing: 'border-box', background: ink, color: '#E6E9EF', padding: '24px 30px' }}>
      <div style={{ fontSize: 22, lineHeight: '32px', color: '#9AA3B2', marginBottom: 10 }}>空方　信心 0.65</div>
      <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color: '#E6E9EF', fontWeight: 400 }}>外資近5日現貨賣超4,781億且台指期淨未平倉負89,748口，顯示大盤資金流出壓力。</p>
      <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color: '#E6E9EF', fontWeight: 400 }}>南電外資近5日賣超5,606張，且股價距月線僅-0.2個ATR，反映程度尚未充分。</p>
      <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color: '#E6E9EF', fontWeight: 400 }}>融資餘額7,639張雖微增，但在外資持續賣超下，散戶槓桿風險可能放大波動。</p>
    </div>
    <div style={{ position: 'absolute', left: 1274, top: 168, width: 566, height: 600, boxSizing: 'border-box', background: ink, color: '#E6E9EF', padding: '24px 30px' }}>
      <div style={{ fontSize: 22, lineHeight: '32px', color: '#9AA3B2', marginBottom: 10 }}>仲裁　信心 0.58　結論：等拉回買進</div>
      <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color: '#FFD60A', fontWeight: 700 }}>故採拉回分批承接而非追價。</p>
      <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color: '#E6E9EF', fontWeight: 400 }}>個股外資近5日賣超與大盤資金流出方向一致，籌碼面轉弱</p>
      <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color: '#E6E9EF', fontWeight: 400 }}>大盤外資現貨與期貨淨空部位仍重，系統性風險未解除</p>
      <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color: '#E6E9EF', fontWeight: 400 }}>pullback策略整體歷史勝率僅37%，建議嚴格執行停損</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 806, width: 1760, margin: 0, fontSize: 30, lineHeight: '44px' }}>空方提的外資賣超和期貨淨空單，就是我在手動交易那份報告裡檢討的兩件事。</p>
    <p style={{ position: 'absolute', left: 80, top: 890, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>AI 看到了風險，寫下來了，然後還是買。這點完全學到我。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>內容是系統紀錄的原文節錄，10/22 06:36。</p>
    <PageNo part="AI 組" />
  </div>
);

const AiLog: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>AI 組買了 17 筆：平倉 11 筆，4 賺 7 賠，合計 -17.1 萬</h2>
    <div style={{ position: 'absolute', left: 80, top: 150, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, paddingBottom: 6, fontSize: 24, lineHeight: '36px', color: muted }}>
        <div>買進</div>
        <div>股票</div>
        <div>買法</div>
        <div style={{ textAlign: 'right' }}>信心</div>
        <div style={{ textAlign: 'right' }}>買價</div>
        <div style={{ textAlign: 'right' }}>股數</div>
        <div style={{ textAlign: 'right' }}>出場</div>
        <div>出場原因</div>
        <div style={{ textAlign: 'right' }}>損益（元）</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>9/29</div>
        <div style={{ fontWeight: 700 }}>騰輝電子-KY</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.63</div>
        <div style={{ textAlign: 'right' }}>322.5</div>
        <div style={{ textAlign: 'right' }}>959</div>
        <div style={{ textAlign: 'right' }}>10/2</div>
        <div>到第二目標</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+73,163</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>9/29</div>
        <div style={{ fontWeight: 700 }}>技嘉</div>
        <div>趨勢</div>
        <div style={{ textAlign: 'right' }}>0.60</div>
        <div style={{ textAlign: 'right' }}>362.5</div>
        <div style={{ textAlign: 'right' }}>1,530</div>
        <div style={{ textAlign: 'right' }}>10/7</div>
        <div>賣一半後回到成本</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+16,177</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>9/29</div>
        <div style={{ fontWeight: 700 }}>永豐金</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.60</div>
        <div style={{ textAlign: 'right' }}>44.85</div>
        <div style={{ textAlign: 'right' }}>25,423</div>
        <div style={{ textAlign: 'right' }}>10/21</div>
        <div>時間到期</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+7,250</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>9/29</div>
        <div style={{ fontWeight: 700 }}>統一證</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.58</div>
        <div style={{ textAlign: 'right' }}>55.9</div>
        <div style={{ textAlign: 'right' }}>7,446</div>
        <div style={{ textAlign: 'right' }}>10/21</div>
        <div>時間到期</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-4,659</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>10/5</div>
        <div style={{ fontWeight: 700 }}>華邦電</div>
        <div>趨勢</div>
        <div style={{ textAlign: 'right' }}>0.55</div>
        <div style={{ textAlign: 'right' }}>177.5</div>
        <div style={{ textAlign: 'right' }}>3,233</div>
        <div style={{ textAlign: 'right' }}>10/13</div>
        <div>停損</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-58,075</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>10/8</div>
        <div style={{ fontWeight: 700 }}>技嘉</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.58</div>
        <div style={{ textAlign: 'right' }}>362</div>
        <div style={{ textAlign: 'right' }}>1,104</div>
        <div style={{ textAlign: 'right' }}>10/30</div>
        <div>停損</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-35,311</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>10/12</div>
        <div style={{ fontWeight: 700 }}>致茂</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.58</div>
        <div style={{ textAlign: 'right' }}>2,340</div>
        <div style={{ textAlign: 'right' }}>198</div>
        <div style={{ textAlign: 'right' }}>10/14</div>
        <div>論點失效</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-19,466</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>10/13</div>
        <div style={{ fontWeight: 700 }}>大聯大</div>
        <div>趨勢</div>
        <div style={{ textAlign: 'right' }}>0.62</div>
        <div style={{ textAlign: 'right' }}>116.5</div>
        <div style={{ textAlign: 'right' }}>8,984</div>
        <div style={{ textAlign: 'right' }}>10/30</div>
        <div>停損</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-86,621</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>10/13</div>
        <div style={{ fontWeight: 700 }}>朋億*</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.58</div>
        <div style={{ textAlign: 'right' }}>276.5</div>
        <div style={{ textAlign: 'right' }}>4,716</div>
        <div style={{ textAlign: 'right' }}>10/19</div>
        <div>停損</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-75,708</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>10/20</div>
        <div style={{ fontWeight: 700 }}>中華電</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.52</div>
        <div style={{ textAlign: 'right' }}>152</div>
        <div style={{ textAlign: 'right' }}>4,194</div>
        <div style={{ textAlign: 'right' }}>11/2</div>
        <div>論點失效</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+29,674</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>10/21</div>
        <div style={{ fontWeight: 700 }}>潤泰新</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.55</div>
        <div style={{ textAlign: 'right' }}>29.65</div>
        <div style={{ textAlign: 'right' }}>11,432</div>
        <div style={{ textAlign: 'right' }}>11/3</div>
        <div>停損</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-17,348</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>12/14</div>
        <div style={{ fontWeight: 700 }}>中華電</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.58</div>
        <div style={{ textAlign: 'right' }}>168.5</div>
        <div style={{ textAlign: 'right' }}>5,982</div>
        <div style={{ textAlign: 'right' }}>{''}</div>
        <div>{''}</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: muted }}>持有中</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>12/14</div>
        <div style={{ fontWeight: 700 }}>大成</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.55</div>
        <div style={{ textAlign: 'right' }}>52.4</div>
        <div style={{ textAlign: 'right' }}>26,709</div>
        <div style={{ textAlign: 'right' }}>{''}</div>
        <div>{''}</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: muted }}>持有中</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>12/14</div>
        <div style={{ fontWeight: 700 }}>東和鋼鐵</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.52</div>
        <div style={{ textAlign: 'right' }}>87</div>
        <div style={{ textAlign: 'right' }}>8,316</div>
        <div style={{ textAlign: 'right' }}>{''}</div>
        <div>{''}</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: muted }}>持有中</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>12/15</div>
        <div style={{ fontWeight: 700 }}>可成</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.58</div>
        <div style={{ textAlign: 'right' }}>198.5</div>
        <div style={{ textAlign: 'right' }}>3,279</div>
        <div style={{ textAlign: 'right' }}>{''}</div>
        <div>{''}</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: muted }}>持有中</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>12/15</div>
        <div style={{ fontWeight: 700 }}>興富發</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.58</div>
        <div style={{ textAlign: 'right' }}>39.15</div>
        <div style={{ textAlign: 'right' }}>16,015</div>
        <div style={{ textAlign: 'right' }}>{''}</div>
        <div>{''}</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: muted }}>持有中</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '110px 210px 150px 110px 150px 170px 120px 330px 190px', columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
        <div>12/15</div>
        <div style={{ fontWeight: 700 }}>華航</div>
        <div>拉回</div>
        <div style={{ textAlign: 'right' }}>0.55</div>
        <div style={{ textAlign: 'right' }}>21.8</div>
        <div style={{ textAlign: 'right' }}>14,997</div>
        <div style={{ textAlign: 'right' }}>{''}</div>
        <div>{''}</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: muted }}>持有中</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 938, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>信心最高的兩筆，一筆賺最多，一筆賠最多。信心這種東西，參考就好。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>損益含手續費和證交稅。持有中的 6 筆到 12/16 還沒結算，不算進勝率。</p>
    <PageNo part="AI 組" />
  </div>
);

const Case6672: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>AI 組賺最多的一筆：騰輝電子，4 天賺 7.3 萬</h2>
    <img src={k6672} alt="騰輝電子日 K 線，標出 9 月 29 日買進和 10 月 1 日、2 日賣出" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>黃點：系統買進　白色菱形：系統賣出　虛線：進場前就算好的停損和目標價</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <div style={{ flex: 1.7 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>買進</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>959 股 × 322.5</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>報酬率</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: gain }}>+23.6%</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>損益</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: gain }}>+73,163</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>R 值</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: gain }}>+1.83R</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 936, width: 1110, margin: 0, fontSize: 28, lineHeight: '42px' }}>照規則賣，沒有對錯，只有心痛。AI 不會心痛，我幫它痛。</p>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>AI 當時寫的理由</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>基本</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>8 月營收年增 133.2%，月增 21.1%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>籌碼</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>外資近 5 日買超 5,109 張</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>技術</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>站上月線和季線，但 RSI 69，短線漲多，所以等拉回才買</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '28px 0 24px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>買進後第三個交易日就到第二目標。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>賣掉後繼續漲，10/21 收 627，比賣價高 47%。強勢股照固定目標賣，會太早下車。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>R 是買進價到停損的距離，+1.83R 代表賺到這段距離的 1.83 倍。</p>
    <PageNo part="AI 組" />
  </div>
);

const Case3702: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>AI 組賠最多的一筆：大聯大，失效條件寫了卻沒觸發</h2>
    <img src={k3702} alt="大聯大日 K 線，標出 10 月 13 日買進和 10 月 30 日停損" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>黃點：系統買進　白色菱形：系統賣出　虛線：進場前就算好的停損和目標價</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <div style={{ flex: 1.7 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>買進</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>8,984 股 × 116.5</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>報酬率</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: loss }}>-8.3%</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>損益</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: loss }}>-86,621</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>R 值</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: loss }}>-1.00R</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 936, width: 1110, margin: 0, fontSize: 28, lineHeight: '42px' }}>{''}<br />{''}</p>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>AI 當時寫的理由</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>基本</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>9 月營收年增 146.5%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>籌碼</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>法人連 5 日買超，外資買 8,394 張</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>失效</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>「10/14 CPI高於預期導致台股跌破49,000點」</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '28px 0 24px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>10/14 核心 CPI 高於預期，隔天大盤收 46,970，條件已經成立。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>監控只在有相關新聞時才檢查，不會比對指數。這筆沒有任何失效警報，抱到 10/30 停損。10/15 就賣的話大約賠 1.5 萬。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>「賠 1.5 萬」是用 10/15 收盤價事後試算。</p>
    <PageNo part="AI 組" />
  </div>
);

const Case2412: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>論點失效有用的一次：中華電賺 3 萬出場</h2>
    <img src={k2412} alt="中華電日 K 線，標出 10 月 20 日買進和 10 月 30 日、11 月 2 日賣出" style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>黃點：系統買進　白色菱形：系統賣出　虛線：進場前就算好的停損和目標價</p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>
      <div style={{ flex: 1.7 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>買進</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: 'var(--osd-text)' }}>4,194 股 × 152</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>報酬率</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: gain }}>+4.6%</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>損益</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: gain }}>+29,674</div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>R 值</div>
        <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color: gain }}>+1.23R</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 936, width: 1110, margin: 0, fontSize: 28, lineHeight: '42px' }}>161 賣掉，12/14 又用 168.5 買回來。原來 AI 也會手癢。</p>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>AI 當時寫的理由</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>籌碼</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>大盤重挫時，外資 5 日買超 22,436 張、投信 8,579 張</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>技術</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>RSI 86 嚴重超買，不追價，等拉回 149.5 到 152</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '28px 0 24px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>結果與檢討</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>10/30 碰到第一目標先賣一半。傍晚推播「論點失效」，理由是外資大賣、大盤跌破半年線，11/2 賣完。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>警報也有寫錯：新聞說「史上第七大賣超」，AI 寫成「創紀錄」。</p>
    </div>
    <PageNo part="AI 組" />
  </div>
);

const Arbiter: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>大盤跌下來之後，AI 才開始拒絕買進</h2>
    <img src={arbiter} alt="每週 AI 仲裁結果的比例" style={{ position: 'absolute', left: 80, top: 168, width: 1180, height: 700 }} />
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>10/5 到 10/16</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>90% 說買</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>大盤都收在 46,970 以上</div>
      </div>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>11/23 到 12/11</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>11% 說買</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>大盤最低收 36,814</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0 0 20px' }} />
      <p style={{ margin: '0px 0 0', fontSize: 30, lineHeight: '44px' }}>10/30 大盤收 45,212，已經比高點低 9%，AI 組的停損也多半打完了，拒絕的比例才升高。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>12/14 那週又變成 96% 說買，AI 組持股兩天拉到 48%。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>{'\n'}</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>仲裁成功的 356 次。柱子上方是那週的判斷次數。</p>
    <PageNo part="AI 組" />
  </div>
);

/* ---------- 第二部分：規則組 ---------- */

const RuleEntry: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>規則組怎麼選股：符合五條規則中的任何一條</h2>
    <p style={{ position: 'absolute', left: 80, top: 152, width: 1760, margin: 0, fontSize: 30, lineHeight: '44px' }}>先過基本門檻：股價 10 元以上、20 日平均成交額 5,000 萬以上、至少 60 天資料。</p>
    <div style={{ position: 'absolute', left: 80, top: 222, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '160px 1230px 280px', columnGap: 36, paddingBottom: 12, fontSize: 26, lineHeight: '38px', color: muted }}>
        <div>規則</div>
        <div>進場條件（全部都要符合）</div>
        <div>平均一天符合</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '160px 1230px 280px', columnGap: 36, padding: '22px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>拉回月線</div>
        <div>月線高於季線，收盤在季線上、離月線 0.6 ATR 以內，RSI 38 到 55，20 天是漲的</div>
        <div>36 檔</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '160px 1230px 280px', columnGap: 36, padding: '22px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>法人連買</div>
        <div>外資加投信 5 天裡買超 4 天以上，買超占成交量 8% 以上，收盤在月線上</div>
        <div>52 檔</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '160px 1230px 280px', columnGap: 36, padding: '22px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>營收成長</div>
        <div>月營收年增 30% 以上、累計年增 15% 以上、月增不低於 -10%，收盤在季線上</div>
        <div>90 檔</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '160px 1230px 280px', columnGap: 36, padding: '22px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>突破前高</div>
        <div>收盤超過前 55 天最高價，量是平均的 1.5 倍以上，收盤高於月線、月線高於季線</div>
        <div>10 檔</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '160px 1230px 280px', columnGap: 36, padding: '22px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>投信作帳</div>
        <div>季底前 20 天內，投信 10 天買超占成交量 3% 以上，收盤在月線上</div>
        <div>37 檔（作帳期）</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0 0 24px' }} />
      <p style={{ margin: '0px 0 0', fontSize: 30, lineHeight: '44px' }}>五條都只看個股，而且都要股價站在均線上，也就是買強勢股。沒有一條會看大盤，所以大盤一路跌，它還是繼續選股。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>門檻照 stock-radar 程式碼的 screening.py。我用紀錄裡的 8,869 筆候選重算，條件和分數都對得上。</p>
    <PageNo part="規則組" />
  </div>
);

const RuleScore: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>評分的漏洞：同分太多，名額又被沒買的占走</h2>
    <div style={{ position: 'absolute', left: 80, top: 168, width: 1080 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>怎麼打分數（每條最高 1 分）</h3>
      <div style={{ height: 16 }} />
      <div style={{ display: 'grid', gridTemplateColumns: '170px 874px', columnGap: 36, padding: '21px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>拉回月線</div>
        <div>先給 0.5 分，月線比季線高越多，分數越高</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '170px 874px', columnGap: 36, padding: '21px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>法人連買</div>
        <div>買超占成交量的比例占 70%，5 天都買再加 0.3 分</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '170px 874px', columnGap: 36, padding: '21px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>營收成長</div>
        <div>年增占 60%，累計年增占 40%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '170px 874px', columnGap: 36, padding: '21px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>突破前高</div>
        <div>量放大的倍數一半，高出季線的幅度一半</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '170px 874px', columnGap: 36, padding: '21px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>投信作帳</div>
        <div>投信買超占成交量的比例，10% 就滿分</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '170px 874px', columnGap: 36, padding: '21px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
        <div style={{ fontWeight: 700 }}>加減分</div>
        <div>多中一條加 0.1 分，漲離月線超過 1.5 ATR 開始扣分</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0' }} />
    </div>
    <div style={{ position: 'absolute', left: 1250, top: 168, width: 590 }}>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>第 5 名有 10 檔以上同分</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>19 天</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>分數有上限，很多檔都拿滿分。同分時沒有第二個標準，看誰排前面</div>
      </div>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>沒買的建議占掉的名額</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>平均 4.8 個</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>上限 12 檔，把沒買的也算進去，最多占過 8 個</div>
      </div>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>名額全滿，一檔都不能選</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: 'var(--osd-text)' }}>13 天</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>期間有紀錄的選股日共 46 天。名額是用建議和追蹤紀錄重建的，每天加總剛好不超過 12。</p>
    <PageNo part="規則組" />
  </div>
);

const RuleExample: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>用南電走一遍：規則組為什麼在 10/22 買它</h2>
    <div style={{ position: 'absolute', left: 80, top: 168, width: 970 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 330px 250px', columnGap: 30, paddingBottom: 10, fontSize: 26, lineHeight: '38px', color: muted }}>
        <div>條件</div>
        <div>門檻</div>
        <div>南電</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 330px 250px', columnGap: 30, padding: '10px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '42px' }}>
        <div>月線和季線</div>
        <div>月線比較高</div>
        <div style={{ fontWeight: 700 }}>{'1,358 > 1,196'}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 330px 250px', columnGap: 30, padding: '10px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '42px' }}>
        <div>收盤和季線</div>
        <div>收盤比較高</div>
        <div style={{ fontWeight: 700 }}>{'1,340 > 1,196'}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 330px 250px', columnGap: 30, padding: '10px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '42px' }}>
        <div>離月線多遠</div>
        <div>0.6 ATR 以內</div>
        <div style={{ fontWeight: 700 }}>-0.22 ATR</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 330px 250px', columnGap: 30, padding: '10px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '42px' }}>
        <div>RSI</div>
        <div>38 到 55</div>
        <div style={{ fontWeight: 700 }}>52.5</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 330px 250px', columnGap: 30, padding: '10px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '42px' }}>
        <div>20 天漲幅</div>
        <div>大於 0</div>
        <div style={{ fontWeight: 700 }}>+21.8%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 330px 250px', columnGap: 30, padding: '10px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '42px' }}>
        <div>9 月營收年增</div>
        <div>30% 以上</div>
        <div style={{ fontWeight: 700 }}>57.8%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 330px 250px', columnGap: 30, padding: '10px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '42px' }}>
        <div>累計營收年增</div>
        <div>15% 以上</div>
        <div style={{ fontWeight: 700 }}>41.8%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '330px 330px 250px', columnGap: 30, padding: '10px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '42px' }}>
        <div>營收月增</div>
        <div>-10% 以上</div>
        <div style={{ fontWeight: 700 }}>+4.4%</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0 0 22px' }} />
      <p style={{ margin: '0px 0 0', fontSize: 30, lineHeight: '44px' }}>同時符合「拉回月線」和「營收成長」。</p>
    </div>
    <div style={{ position: 'absolute', left: 1130, top: 162, width: 710 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>接下來</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>分數</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>滿分 1 分，多中一條加 0.1，總分 1.1。當天 15 檔同分，名額只剩 1 個</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>價位</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>買進 1,320 到 1,380，停損 1,185，目標 1,600 和 1,845</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>股數</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>拉回月線最近成績差，風險 1% 打對折。約 5 萬 ÷（1,380 - 1,185）= 257 股</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '100px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>結果</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>10/22 買在 1,370，10/30 跳空跌破停損，賣在 1,160，賠 55,791 元</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '26px 0 22px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>規則沒看到的事</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>那 5 天外資賣超南電 5,606 張，系統有這個數字，但這兩條規則都不檢查。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>每一條都及格，然後賠錢。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>指標是 10/21 收盤後的數字。買進用 10/22 開盤價，停損用 10/30 開盤價。</p>
    <PageNo part="規則組" />
  </div>
);

const RuleLog: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>規則組平倉 25 筆：8 賺 17 賠，合計 -5.9 萬</h2>
    <img src={ruleTrades} alt="規則組 25 筆已平倉交易的損益" style={{ position: 'absolute', left: 80, top: 160, width: 1180, height: 790 }} />
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>賺的 8 筆</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: gain }}>+49.9 萬</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>平均一筆賺 6.2 萬</div>
      </div>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>賠的 17 筆</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: loss }}>-55.7 萬</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>平均一筆賠 3.3 萬</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0 0 20px' }} />
      <p style={{ margin: '0px 0 0', fontSize: 30, lineHeight: '44px' }}>輸的次數是贏的兩倍，靠最賺的四筆補回七成的虧損。</p>
      <p style={{ margin: '26px 0 0', fontSize: 28, lineHeight: '42px' }}><span style={{ color: muted }}>賠最多的是南電。跟程式也是</span>。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>單位萬元，含手續費和證交稅。另有 6 筆到 12/16 還沒結算。</p>
    <PageNo part="規則組" />
  </div>
);

const Signals: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>五條規則裡，只有投信作帳平均是賺的</h2>
    <div style={{ position: 'absolute', left: 80, top: 168, width: 1170 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 120px 110px 140px 260px 1fr', columnGap: 28, paddingBottom: 12, fontSize: 26, lineHeight: '38px', color: muted }}>
        <div>規則</div>
        <div style={{ textAlign: 'right' }}>筆數</div>
        <div style={{ textAlign: 'right' }}>勝率</div>
        <div style={{ textAlign: 'right' }}>平均</div>
        <div style={{ textAlign: 'right' }}>規則組帳戶</div>
        <div style={{ paddingLeft: 16 }}>系統判定</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 120px 110px 140px 260px 1fr', columnGap: 28, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 31, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>投信作帳</div>
        <div style={{ textAlign: 'right' }}>19</div>
        <div style={{ textAlign: 'right' }}>63%</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+0.41R</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+9.7 萬</div>
        <div style={{ paddingLeft: 16 }}>使用中</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 120px 110px 140px 260px 1fr', columnGap: 28, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 31, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>拉回月線</div>
        <div style={{ textAlign: 'right' }}>110</div>
        <div style={{ textAlign: 'right' }}>31%</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-0.21R</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+2.0 萬</div>
        <div style={{ paddingLeft: 16 }}>已停用</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 120px 110px 140px 260px 1fr', columnGap: 28, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 31, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>法人連買</div>
        <div style={{ textAlign: 'right' }}>61</div>
        <div style={{ textAlign: 'right' }}>26%</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-0.25R</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-11.8 萬</div>
        <div style={{ paddingLeft: 16 }}>已停用</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 120px 110px 140px 260px 1fr', columnGap: 28, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 31, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>突破前高</div>
        <div style={{ textAlign: 'right' }}>17</div>
        <div style={{ textAlign: 'right' }}>29%</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-0.36R</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-3.0 萬</div>
        <div style={{ paddingLeft: 16 }}>觀察中</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 120px 110px 140px 260px 1fr', columnGap: 28, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 31, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>營收成長</div>
        <div style={{ textAlign: 'right' }}>51</div>
        <div style={{ textAlign: 'right' }}>16%</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-0.57R</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-2.8 萬</div>
        <div style={{ paddingLeft: 16 }}>已停用</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 120px 110px 140px 260px 1fr', columnGap: 28, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 31, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>新聞題材</div>
        <div style={{ textAlign: 'right' }}>13</div>
        <div style={{ textAlign: 'right' }}>15%</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-0.74R</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: muted }}>AI 組才有</div>
        <div style={{ paddingLeft: 16 }}>使用中</div>
      </div>
    </div>
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>看到的事</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>法人連買賠最多，11 筆平倉只有 2 筆賺。法人買超不代表會漲。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>營收成長勝率只有 16%，營收好也不代表股價會漲。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>投信作帳只有 19 筆，不知道明年還有沒有用。</p>
      <div style={{ height: 2, background: rule, margin: '26px 0 22px' }} />
      <p style={{ margin: '0px 0 0', fontSize: 30, lineHeight: '44px' }}>{'\n'}</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>系統花三個月證明我最愛的理由勝率 16%。謝謝，有點傷。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>筆數、勝率、平均取自 12/12 週報，是每筆建議的 R 值，含上線前回測和 AI 組。帳戶損益只算規則組已平倉的 25 筆，扣完成本。</p>
    <PageNo part="規則組" />
  </div>
);

const RuleRetire: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>規則一條條被停用，11 月中後幾乎只剩突破前高</h2>
    <img src={ruleTimeline} alt="五條規則能用的期間和每筆建議的日期" style={{ position: 'absolute', left: 80, top: 168, width: 1180, height: 700 }} />
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>什麼時候會停用</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>每週六檢討，結案滿 30 筆，而且成績明顯是賠的，就停用。</p>
      <div style={{ height: 2, background: rule, margin: '24px 0 20px' }} />
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>問題</h3>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>要先賠夠多筆才會停。法人連買停用前已經買了 11 筆，賠 11.8 萬。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>停用後幾乎沒有新紀錄，行情變好也很難恢復。</p>
      <p style={{ margin: '14px 0 0', fontSize: 30, lineHeight: '44px' }}>11/19 到 12/10，一天最多剩 9 檔。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>五個員工，三個月內停職三個。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>一檔股票同時符合好幾條時，算在分數最高的那條。</p>
    <PageNo part="規則組" />
  </div>
);

/* ---------- 兩組比較 ---------- */

const Exits: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>停損 20 次賠 79.5 萬，到第二目標 6 次賺回 50.4 萬</h2>
    <div style={{ position: 'absolute', left: 80, top: 168, width: 1160 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 120px 190px 230px 190px', columnGap: 24, paddingBottom: 14, fontSize: 32, lineHeight: '44px', fontWeight: 700 }}>
        <div style={{ fontSize: 26, fontWeight: 400, color: muted }}>出場原因</div>
        <div />
        <div style={{ textAlign: 'right' }}><span style={{ color: '#E0B400' }}>■</span>{' AI 組'}</div>
        <div />
        <div style={{ textAlign: 'right' }}><span style={{ color: blue }}>■</span>{' 規則組'}</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 120px 190px 230px 190px', columnGap: 24, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>停損</div>
        <div style={{ textAlign: 'right', color: muted }}>5 筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-27.3</div>
        <div style={{ textAlign: 'right', color: muted }}>15 筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-52.2</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 120px 190px 230px 190px', columnGap: 24, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>第二目標</div>
        <div style={{ textAlign: 'right', color: muted }}>1 筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+7.3</div>
        <div style={{ textAlign: 'right', color: muted }}>5 筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+43.1</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 120px 190px 230px 190px', columnGap: 24, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>賣一半後回到成本</div>
        <div style={{ textAlign: 'right', color: muted }}>1 筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+1.6</div>
        <div style={{ textAlign: 'right', color: muted }}>2 筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+4.0</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 120px 190px 230px 190px', columnGap: 24, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>論點失效</div>
        <div style={{ textAlign: 'right', color: muted }}>2 筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+1.0</div>
        <div style={{ textAlign: 'right', color: muted }}>{''}</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: muted }}>沒有這條</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 120px 190px 230px 190px', columnGap: 24, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>時間到期</div>
        <div style={{ textAlign: 'right', color: muted }}>2 筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: gain }}>+0.3</div>
        <div style={{ textAlign: 'right', color: muted }}>3 筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-0.8</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '270px 120px 190px 230px 190px', columnGap: 24, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>合計</div>
        <div style={{ textAlign: 'right', color: muted }}>11 筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-17.1</div>
        <div style={{ textAlign: 'right', color: muted }}>25 筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700, color: loss }}>-5.9</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0' }} />
    </div>
    <div style={{ position: 'absolute', left: 1310, top: 168, width: 530 }}>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>停損平均</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: loss }}>-1.03R</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>幾乎都賠在預定的範圍內</div>
      </div>
      <div style={{ marginBottom: 26 }}>
        <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>到第二目標平均</div>
        <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color: gain }}>+2.29R</div>
        <div style={{ fontSize: 26, lineHeight: '38px' }}>賺一次可以抵兩次停損</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0 0 20px' }} />
      <p style={{ margin: '0px 0 0', fontSize: 30, lineHeight: '44px' }}>停損和到第二目標的比例，規則組是 3 比 1，AI 組是 5 比 1。這是主要差距。</p>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>停損紀律滿分，選股剛好不及格，加起來就是穩定地小賠。</p>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>已平倉共 36 筆，以最後一次賣出的原因分類。單位萬元，扣完手續費和稅。</p>
    <PageNo part="兩組比較" />
  </div>
);

/* ---------- 結論 ---------- */

const Limits: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>還不能說 AI 有沒有比較會選股</h2>
    <div style={{ position: 'absolute', left: 80, top: 176, width: 820 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 220px 220px', columnGap: 40, paddingBottom: 12, fontSize: 28, lineHeight: '40px', color: muted }}>
        <div>已平倉交易</div>
        <div style={{ textAlign: 'right' }}>AI 組</div>
        <div style={{ textAlign: 'right' }}>規則組</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 220px 220px', columnGap: 40, padding: '15px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div>筆數</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>11</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>25</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 220px 220px', columnGap: 40, padding: '15px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div>勝率</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>36%</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>32%</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 220px 220px', columnGap: 40, padding: '15px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div>扣成本前</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-12.9 萬</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>+1.3 萬</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 220px 220px', columnGap: 40, padding: '15px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div>扣成本後</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-17.1 萬</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-5.9 萬</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 220px 220px', columnGap: 40, padding: '15px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div>平均每筆</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-0.16R</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-0.06R</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 220px 220px', columnGap: 40, padding: '15px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div>平均持有</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>12 天</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>13 天</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 220px 220px', columnGap: 40, padding: '15px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
        <div>帳戶最大回撤</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-3.0%</div>
        <div style={{ textAlign: 'right', fontWeight: 700 }}>-2.6%</div>
      </div>
      <div style={{ height: 2, background: rule }} />
    </div>
    <div style={{ position: 'absolute', left: 1020, top: 176, width: 820 }}>
      <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>為什麼不能下結論</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>樣本</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>AI 組只平倉 11 筆，少賠一筆大聯大，虧損就剩一半</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>行情</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>只遇過大盤跌 23% 的行情，漲勢和盤整還沒測過</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>成交</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>用日 K 模擬成交，沒算滑價和漲跌停買不到</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '80px 1fr', marginTop: 14 }}>
        <div style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>現金</div>
        <div style={{ fontSize: 30, lineHeight: '44px' }}>大部分時間是空手，比到的多半是誰買得少</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 912, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>兩組都賠，只是 AI 組賠的時候講得出一篇道理。</p>
    <PageNo part="兩組比較" />
  </div>
);

const Next: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>接下來要改的五件事</h2>
    <div style={{ position: 'absolute', left: 80, top: 168, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '210px 690px 780px', columnGap: 40, paddingBottom: 12, fontSize: 28, lineHeight: '40px', color: muted }}>
        <div />
        <div>現在</div>
        <div>改成</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '210px 690px 780px', columnGap: 40, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 31, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>失效條件</div>
        <div>AI 寫成一段文字，監控只在有新聞時才檢查</div>
        <div>有數字的條件（指數、收盤價）每天收盤自動檢查</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '210px 690px 780px', columnGap: 40, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 31, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>規則看大盤</div>
        <div>大盤偏空只會買少一點</div>
        <div>大盤跌破季線時，只買分數最高的一檔，或先不買</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '210px 690px 780px', columnGap: 40, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 31, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>名額和同分</div>
        <div>沒買的建議也占名額，同分看排序</div>
        <div>只算真的有買的，同分就比成交量和法人買超</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '210px 690px 780px', columnGap: 40, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 31, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>滑價</div>
        <div>算 0，績效比真的下單好看</div>
        <div>每次成交先扣 0.1%，再看兩組有沒有賺</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '210px 690px 780px', columnGap: 40, padding: '18px 0', borderTop: `2px solid ${rule}`, fontSize: 31, lineHeight: '46px' }}>
        <div style={{ fontWeight: 700 }}>我的手動單</div>
        <div>南電系統建議 257 股，我買 2,000 股</div>
        <div>張數照系統算的買；系統說不配置，我就不買</div>
      </div>
      <div style={{ height: 2, background: rule, margin: '0' }} />
    </div>
    <p style={{ position: 'absolute', left: 80, top: 850, width: 1760, margin: 0, fontSize: 34, lineHeight: '50px', fontWeight: 700 }}>這學期學到最貴的一件事：風控寫在程式裡沒有用，要連我自己一起管。</p>
    <p style={{ position: 'absolute', left: 80, top: 920, width: 1760, margin: 0, fontSize: 28, lineHeight: '42px' }}>下一版新增功能：偵測到我本人要下單時，先鎖帳號。</p>
    <PageNo />
  </div>
);

const Sources: Page = () => (
  <div style={fill}>
    <h2 style={{ position: 'absolute', left: 80, top: 60, width: 1760, margin: 0, fontFamily: 'var(--osd-font-display)', fontSize: 52, fontWeight: 700, lineHeight: '68px' }}>資料來源</h2>
    <div style={{ position: 'absolute', left: 80, top: 176, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr', columnGap: 40, padding: '17px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>帳戶權益、持股、損益</div>
        <div>equity_daily.csv、positions.csv、trades_detail.csv（手續費和稅也在這裡），只用 9/24 上線後的</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr', columnGap: 40, padding: '17px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>AI 辯論原文</div>
        <div>logs/llm_debate_arbiter_bull_bear.csv，1,581 筆</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr', columnGap: 40, padding: '17px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>建議、沒買的原因、追蹤結果</div>
        <div>logs/recommendations_full.csv、portfolio_orders.csv、tracking_full.csv</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr', columnGap: 40, padding: '17px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>推播原文、論點失效警報</div>
        <div>logs/outbox.log、outbox_messages.csv、invalidation_alerts.csv</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr', columnGap: 40, padding: '17px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>訊號統計、大盤狀態</div>
        <div>logs/signal_stats.csv、market_regime.csv</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr', columnGap: 40, padding: '17px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>個股日 K</div>
        <div>Yahoo Finance，用來畫圖，並核對成交價有落在當天高低點之間</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr', columnGap: 40, padding: '17px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>我的手動交易</div>
        <div>另一份報告「期貨與選擇權實務交易報告」，資料來自股市大富翁</div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr', columnGap: 40, padding: '17px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
        <div style={{ fontWeight: 700 }}>選股規則和價位公式</div>
        <div>github.com/anson1eechun/stock-radar 的 screening.py、levels.py、risk.py</div>
      </div>
    </div>
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1500, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>本報告是課程模擬交易的紀錄和檢討，不是投資建議。</p>
    <PageNo />
  </div>
);

// @notes-begin (generated from humanize/stock-radar/plan.py)
export const notes: (string | undefined)[] = [
  `大家好，我是李鈞盛。這份報告講的是我為這門課寫的選股系統 stock-radar。它有兩個模擬帳戶，各 1,000 萬，一個買之前要經過 AI 審核，一個只照規則。灰線是大盤，黃線和藍線是這兩個帳戶。`,
  `先講結果。9 月 24 日到 12 月 16 日，大盤跌了 23%。AI 組賠 1.7%，規則組賠 0.26%。我自己手動操作賠 35.7%，所以贏過我其實不難。`,
  `不過要先講清楚，賠得少主要是因為沒買。AI 組平均只有 13% 的錢在股票上，有 26 天完全空手。所以這個成績不能說是選股厲害。接下來我先講兩組共用的設定，再分開講 AI 組和規則組。`,
  `系統每天早上 6 點半開始跑，先用規則篩股票，再讓 AI 辯論，7 點 45 分把建議推到 Discord。盤中每 5 分鐘看價格，每 15 分鐘看新聞。它只給建議，不會真的下單，兩個帳戶都是模擬成交。`,
  `價位全部用公式算。基本單位是 ATR，就是一檔股票平均一天的波動。買進區間看買法，停損抓 2 個 ATR。賺到停損距離的 1.5 倍先賣一半，3 倍全部賣掉，15 個交易日沒結果也賣。後面講的 R，就是停損那段距離。`,
  `買多少是先決定最多賠多少。規則組每筆最多賠本金 1%，再除以停損距離，就是股數。大盤偏空、訊號最近成績差、重要數據公布前，各打對折，打到低於本金 3% 就不買。大盤偏不偏空，是看七個指標加起來的分數。`,
  `成本這樣收：手續費買賣各 0.1425%，證交稅賣出 0.3%，一買一賣合計 0.585%。規則組平倉的 25 筆，扣成本前其實小賺 1.3 萬，扣掉 7.1 萬的手續費和稅，才變成賠 5.9 萬。`,
  `成交是用日 K 推算的，不是真的掛單。停損如果開盤就跳空跌破，會用開盤價賣，這點有算進去。但滑價、漲跌停和零股買不到，都沒有算。如果每次成交都差 0.2%，規則組的虧損會從 0.26% 變成 0.81%。`,
  `所以兩組的價位公式、手續費和買進上限都一樣，最大的差別是買之前要不要過 AI。AI 組多看新聞，由仲裁決定買不買，壞消息出現也可以提早賣。規則組符合條件就買。規則組可以拿歷史資料重跑，AI 組不行，因為模型可能已經知道後來發生什麼事。`,
  `第一部分先講 AI 組。`,
  `AI 組先用分數挑出前 8 檔，多方和空方各寫理由，這兩個用我電腦上的模型。最後由雲端的 Claude 當仲裁，看完兩邊再決定。信心 0.5 以上才會推薦。三個月判斷了 356 次，186 次說買，全部都是等拉回，但其中 99 次信心不到 0.5，所以沒推薦。`,
  `這是 10 月 22 日早上的真實紀錄。多方說營收成長、目標價高，空方說外資一直在賣、期貨淨空單很多。仲裁兩邊都看到了，結論還是等拉回買進。空方講的那兩點，剛好就是我手動交易那份報告在檢討的事。`,
  `這是 AI 組全部的交易。平倉 11 筆，賺 4 筆、賠 7 筆，總共賠 17 萬。信心最高的兩筆是騰輝和大聯大，一筆賺最多，一筆賠最多。`,
  `AI 組最好的一筆是騰輝電子。理由是營收年增 133%，外資連續買超，因為短線漲多所以等拉回才買。第三個交易日就到第二目標。賣掉之後又漲了 47%，這是固定目標價的缺點。`,
  `賠最多的是大聯大。AI 買進時自己寫了一個失效條件：CPI 高於預期，導致台股跌破 49,000 點就不成立。隔天真的發生了，大盤收 46,970。但監控只在有相關新聞時才檢查，所以沒有警報，一直抱到停損。當天就賣的話，大概只賠 1.5 萬。`,
  `同樣的機制也有用的時候。中華電碰到第一目標先賣一半，當天傍晚外資大賣，系統推播論點失效，下一個交易日全部賣掉，賺 3 萬。不過警報內容有錯，新聞寫史上第七大賣超，AI 寫成創紀錄。`,
  `這張是每週 AI 說買和說不買的比例。10 月上半大約九成說買，大盤跌了快一成之後，拒絕才變多，12 月初只剩不到一成說買。所以它沒有預測到大跌，是跌了才變保守。`,
  `第二部分是規則組，完全不用 AI。`,
  `規則組有五條規則，符合任何一條就是候選。拉回月線是多頭裡回檔到月線附近。法人連買是 5 天買 4 天以上。營收成長是年增 30% 以上。突破前高是創 55 天新高而且放量。投信作帳只在季底用。五條都只看個股，沒有一條看大盤，所以大盤一直跌，它還是繼續選股。`,
  `候選常常有一兩百檔，要靠分數選。我回頭檢查發現兩個漏洞。第一，分數有上限，有 19 天第 5 名有 10 檔以上同分，等於看排序決定。第二，同時最多 12 檔，但是沒買的建議也占名額，平均占掉快 5 個，有 13 天名額全滿，完全不能選新的。`,
  `用南電走一遍。月線在季線上面，股價剛好拉回月線附近，RSI 52，營收年增 57.8%，每一條都過，總分 1.1。停損算出來是 1,185，換算成 257 股。隔天買在 1,370，10 月 30 日跳空跌破停損，賠 5.6 萬。外資那 5 天賣超 5,606 張，系統有資料，但這兩條規則不看。`,
  `規則組平倉 25 筆，賺 8 筆、賠 17 筆。賠的次數多，但每筆賠得少，靠前四名補回七成。賠最多的剛好也是南電。`,
  `系統每週統計每條規則的成績。只有投信作帳平均是賺的。帳戶賠最多的是法人連買，11 筆只有 2 筆賺。營收成長的勝率只有 16%，偏偏我手動買的四檔股票，理由都有營收成長。`,
  `系統會自動停用成績差的規則。10 月底停掉拉回月線，11 月停掉營收成長和法人連買，之後幾乎只剩突破前高可以用。問題是要先賠夠多筆才會停，而且停用後幾乎沒有新紀錄，行情變好也很難恢復。`,
  `把兩組放在一起看。停損每次大概就賠 1R，有照計畫。到第二目標平均賺 2.3R。規則組是停損 3 次換 1 次到目標，AI 組是 5 次換 1 次，所以 AI 組賠得比較多。`,
  `最後比較兩組。AI 組的勝率高一點，但賠得比較多。規則組扣成本前是小賺的。不過 AI 組只有 11 筆平倉，而且只遇過下跌行情，所以現在還不能下結論。`,
  `（初稿）接下來要改五件事：有數字的失效條件每天自動檢查、規則要看大盤、名額和同分的算法要修、滑價要算進去、我自己下單要照系統算的張數。這學期學到最貴的一件事，是風控不能只管程式，也要管我自己。謝謝大家。`,
  `資料都來自系統自己留下的紀錄，報告時不用念。`,
];
// @notes-end

export const meta: SlideMeta = {
  title: 'AI 選股系統模擬交易報告',
  createdAt: '2026-12-16T12:30:00.000Z',
};

export default [
  Cover, Result, Exposure,
  System, Levels, Sizing, Costs, Fills, Groups,
  PartAi, AiFlow, Debate, AiLog, Case6672, Case3702, Case2412, Arbiter,
  PartRule, RuleEntry, RuleScore, RuleExample, RuleLog, Signals, RuleRetire,
  Exits, Limits, Next,
  Sources,
] satisfies Page[];
