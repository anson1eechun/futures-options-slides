import type { DesignSystem, Page, SlideMeta } from '@open-slide/core';
import { useSlidePageNumber } from '@open-slide/core';
import type { ReactNode } from 'react';
import arbiter from './assets/arbiter.png';
import equity from './assets/equity.png';
import exposure from './assets/exposure.png';
import k2412 from './assets/k_2412.png';
import k3702 from './assets/k_3702.png';
import k6672 from './assets/k_6672.png';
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

// Extra palette outside the DesignSystem shape. 台股慣例：紅漲（賺）綠跌（賠）。黃色是 AI 組，藍色是純規則組。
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

const PageNo = () => {
  const { current, total } = useSlidePageNumber();
  return (
    <span style={{ position: 'absolute', right: 80, top: 1002, fontSize: 22, lineHeight: '30px', color: muted }}>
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
    <p style={{ position: 'absolute', left: 80, top: 1002, width: 1600, margin: 0, fontSize: 22, lineHeight: '30px', color: muted }}>
      {source}
    </p>
    <PageNo />
  </div>
);

const Heading = ({ children }: { children: string }) => (
  <h3 style={{ margin: 0, fontSize: 32, fontWeight: 700, lineHeight: '44px' }}>{children}</h3>
);

const Reason = ({ tag, w = 80, children }: { tag: string; w?: number; children: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: `${w}px 1fr`, marginTop: 14 }}>
    <span style={{ fontSize: 30, lineHeight: '44px', fontWeight: 700 }}>{tag}</span>
    <span style={{ fontSize: 30, lineHeight: '44px' }}>{children}</span>
  </div>
);

const Text = ({ children, top = 14 }: { children: string; top?: number }) => (
  <p style={{ margin: `${top}px 0 0`, fontSize: 30, lineHeight: '44px' }}>{children}</p>
);

const Fact = ({ label, value, color = 'var(--osd-text)', grow = 1 }: { label: string; value: string; color?: string; grow?: number }) => (
  <div style={{ flex: grow }}>
    <div style={{ fontSize: 24, lineHeight: '34px', color: muted }}>{label}</div>
    <div style={{ fontSize: 38, lineHeight: '52px', fontWeight: 700, color }}>{value}</div>
  </div>
);

/** 右欄的大數字。 */
const Big = ({ label, value, color = 'var(--osd-text)', note }: { label: string; value: string; color?: string; note?: string }) => (
  <div style={{ marginBottom: 26 }}>
    <div style={{ fontSize: 28, lineHeight: '40px', color: muted }}>{label}</div>
    <div style={{ fontSize: 64, lineHeight: '80px', fontWeight: 700, color }}>{value}</div>
    {note && <div style={{ fontSize: 26, lineHeight: '38px' }}>{note}</div>}
  </div>
);

const Line = ({ m = '26px 0 22px' }: { m?: string }) => <div style={{ height: 2, background: rule, margin: m }} />;

/** 幹話專用。每一頁的句子放在各自的 children，改這裡會一次改到全部。 */
const Os = ({ left = 80, top = 936, width = 1110, children }: { left?: number; top?: number; width?: number; children: string }) => (
  <p style={{ position: 'absolute', left, top, width, margin: 0, fontSize: 28, lineHeight: '42px' }}>
    <span style={{ color: muted }}>內心 OS：</span>
    {children}
  </p>
);

/** 系統當下留下的紀錄，照原文節錄。 */
const Quote = ({ left, top, width, height, head, children }: { left: number; top: number; width: number; height: number; head: string; children: ReactNode }) => (
  <div style={{ position: 'absolute', left, top, width, height, boxSizing: 'border-box', background: ink, color: '#E6E9EF', padding: '24px 30px' }}>
    <div style={{ fontSize: 22, lineHeight: '32px', color: '#9AA3B2', marginBottom: 10 }}>{head}</div>
    {children}
  </div>
);

const Q = ({ children, color = '#E6E9EF', bold = false }: { children: string; color?: string; bold?: boolean }) => (
  <p style={{ margin: '0 0 14px', fontSize: 28, lineHeight: '43px', color, fontWeight: bold ? 700 : 400 }}>{children}</p>
);

const RIGHT = { position: 'absolute', left: 1310, top: 168, width: 530 } as const;

/** 單筆交易頁：左邊日 K 和四個數字，右邊 AI 的理由和結果。 */
const Trade = ({ title, chart, alt, facts, reasons, reviews, os, source }: { title: string; chart: string; alt: string; facts: ReactNode; reasons: ReactNode; reviews: ReactNode; os: string; source: string }) => (
  <Frame title={title} source={source}>
    <img src={chart} alt={alt} style={{ position: 'absolute', left: 80, top: 168, width: 1110, height: 554 }} />
    <p style={{ position: 'absolute', left: 80, top: 734, width: 1110, margin: 0, fontSize: 22, lineHeight: '32px', color: muted }}>
      黃點：系統買進　白色菱形：系統賣出　虛線：進場前就算好的停損和目標價
    </p>
    <div style={{ position: 'absolute', left: 80, top: 808, width: 1110, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 20 }}>{facts}</div>
    <Os>{os}</Os>
    <div style={{ position: 'absolute', left: 1240, top: 162, width: 600 }}>
      <Heading>AI 當時寫的理由</Heading>
      {reasons}
      <Line m="28px 0 24px" />
      <Heading>結果與檢討</Heading>
      {reviews}
    </div>
  </Frame>
);

/* ---------- 封面 ---------- */

const Cover: Page = () => (
  <div style={{ ...fill, background: ink, color: '#F4F6F5' }}>
    <svg viewBox="0 0 1920 520" style={{ position: 'absolute', left: 0, top: 400, width: 1920, height: 520 }} role="img" aria-label="加權指數、AI 組和純規則組 9 月 24 日到 12 月 16 日的走勢">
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
      資訊四丁　李鈞盛{STUDENT_ID && `　${STUDENT_ID}`}
    </p>
    <p style={{ position: 'absolute', left: 104, top: 994, width: 1400, margin: 0, fontSize: 22, lineHeight: '32px', color: '#9AA3B2' }}>
      報酬率走勢，9/24 到 12/16　黃線：AI 組　藍線：純規則組　灰線：加權指數
    </p>
  </div>
);

/* ---------- 結果 ---------- */

const Result: Page = () => (
  <Frame title="大盤跌 23%，兩個帳戶都只小賠" source="資料：equity_daily.csv，9/24 到 12/16，含手續費、稅和未平倉部位。我的手動帳戶是另一份報告，從 10/8 開始。">
    <img src={equity} alt="AI 組、純規則組和加權指數的報酬率走勢" style={{ position: 'absolute', left: 80, top: 168, width: 1180, height: 700 }} />
    <div style={RIGHT}>
      <Big label="AI 組" value="-1.70%" color={loss} note="1,000 萬剩 983.0 萬" />
      <Big label="純規則組" value="-0.26%" color={loss} note="1,000 萬剩 997.4 萬" />
      <Big label="加權指數" value="-23.2%" note="48,025 跌到 36,867" />
      <Line m="4px 0 18px" />
      <div style={{ fontSize: 28, lineHeight: '42px' }}>我自己手動操作：-35.7%</div>
    </div>
    <Os top={912} width={1760}>寫了一套風控系統給程式用，忘記給自己也裝一套。</Os>
  </Frame>
);

const Exposure: Page = () => (
  <Frame title="賠得少，主要是因為大部分時間沒買" source="資料：equity_daily.csv 的持股市值除以權益；大盤狀態取自 market_regime.csv，共 47 天有紀錄。">
    <img src={exposure} alt="兩組每天的持股比例" style={{ position: 'absolute', left: 80, top: 168, width: 1180, height: 700 }} />
    <div style={RIGHT}>
      <Big label="平均持股比例" value="13% / 21%" note="AI 組 / 純規則組，其他都是現金" />
      <Big label="AI 組完全沒持股" value="26 天" note="有紀錄的交易日共 48 天" />
      <Line m="0 0 20px" />
      <Text top={0}>系統把 47 天裡的 29 天判定為偏空，偏空時買進金額自動減半。</Text>
      <Text>所以這個成績不能說是選股比大盤強。</Text>
    </div>
    <Os top={912} width={1760}>空手 26 天，是它這學期最好的一筆操作。</Os>
  </Frame>
);

/* ---------- 系統怎麼跑 ---------- */

const JobRow = ({ when, what, out }: { when: string; what: string; out: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '270px 830px 580px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
    <span style={{ fontWeight: 700 }}>{when}</span>
    <span>{what}</span>
    <span>{out}</span>
  </div>
);

const System: Page = () => (
  <Frame title="系統每天自動跑，只推播建議，不會下單" source="排程見 stock-radar 的 README。推播數取自 outbox_messages.csv，AI 發言數取自辯論紀錄，期間 9/25 到 12/16。">
    <div style={{ position: 'absolute', left: 80, top: 160, width: 1760 }}>
      <JobRow when="06:30" what="看大盤狀態，用規則篩出候選股，再讓 AI 正反方辯論" out="今天要不要買、買哪幾檔" />
      <JobRow when="07:45" what="算好買進區間、停損和目標價" out="推播建議到 Discord" />
      <JobRow when="盤中每 5 分鐘" what="比對現價有沒有碰到買進區間、停損、目標價" out="到價就推播" />
      <JobRow when="每 15 分鐘" what="收新聞，檢查有沒有推翻當初買進的理由" out="有的話推播「論點失效」" />
      <JobRow when="14:45 起" what="抓收盤行情和三大法人，用日 K 模擬成交" out="更新兩個帳戶的損益" />
      <JobRow when="週六 10:00" what="統計每種選股訊號的勝率" out="表現差的訊號減碼或淘汰" />
    </div>
    <div style={{ position: 'absolute', left: 80, top: 720, width: 1760, display: 'flex', gap: 24, borderTop: `2px solid ${rule}`, paddingTop: 30 }}>
      <Fact label="Discord 推播" value="609 則" />
      <Fact label="AI 發言紀錄" value="1,581 筆" />
      <Fact label="推出的買進建議" value="105 筆" />
      <Fact label="帳戶真的買進" value="48 筆" />
    </div>
    <Os top={900} width={1760}>它每天 06:30 上工，我每天 06:30 還在睡。</Os>
  </Frame>
);

const DiffRow = ({ what, ai, plain }: { what: string; ai: string; plain: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '190px 770px 720px', columnGap: 40, padding: '20px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
    <span style={{ fontWeight: 700 }}>{what}</span>
    <span>{ai}</span>
    <span>{plain}</span>
  </div>
);

const Groups: Page = () => (
  <Frame title="兩組最大的差別：買之前要不要過 AI 這關" source="資料：stock-radar 的 README、recommendations_full.csv、portfolio_orders.csv。單筆風險是碰到停損時會賠掉的本金比例。">
    <div style={{ position: 'absolute', left: 80, top: 160, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '190px 770px 720px', columnGap: 40, paddingBottom: 16, fontSize: 32, lineHeight: '44px', fontWeight: 700 }}>
        <span />
        <span><span style={{ color: '#E0B400' }}>■</span> AI 組</span>
        <span><span style={{ color: blue }}>■</span> 純規則組</span>
      </div>
      <DiffRow what="候選股" ai="同一套篩選：拉回月線、法人連買、營收成長等六種訊號" plain="同左" />
      <DiffRow what="決定買不買" ai="多方、空方各寫一份理由，再由仲裁決定買或拒絕" plain="符合規則就買，不問 AI" />
      <DiffRow what="買賣價位" ai="程式用規則算，AI 不能自己填數字" plain="同左" />
      <DiffRow what="單筆風險" ai="看 AI 的信心，0.5% 到 0.8%" plain="固定 1%" />
      <DiffRow what="減碼" ai="大盤偏空、訊號表現差、重要數據公布前，各打對折" plain="同左" />
      <DiffRow what="不下單" ai="打完折，部位低於本金 3% 就不買" plain="同左" />
      <DiffRow what="出場" ai="停損、兩個目標價、時間到期，多一條「論點失效」" plain="停損、兩個目標價、時間到期" />
    </div>
    <Os top={930} width={1760}>不讓 AI 自己填數字，因為我不信任它。早知道連我的數字也一起管。</Os>
  </Frame>
);

/* ---------- 10/22 南電 ---------- */

const Debate: Page = () => (
  <Frame title="10/22 南電：AI 正反方吵完，結論是等拉回買進" source="資料：llm_debate_arbiter_bull_bear.csv 第 9122、9123、9126 筆，10/22 06:36，內容為原文節錄。">
    <Quote left={80} top={168} width={566} height={600} head="多方　信心 0.85">
      <Q>營收強勁成長：9月年增57.8%，累計年增41.8%，基本面支撐股價</Q>
      <Q>法人目標價2500元：大戶連5周加碼，外資調高目標價至1700元</Q>
      <Q>技術面回檔佈局：股價距月線僅-0.2 ATR，處於系統建議買進區間</Q>
      <Q>產業鏈偏多：輝達AI工廠合作及ABF載板需求，供應鏈傳導正向</Q>
    </Quote>
    <Quote left={677} top={168} width={566} height={600} head="空方　信心 0.65">
      <Q>外資近5日現貨賣超4,781億且台指期淨未平倉負89,748口，顯示大盤資金流出壓力。</Q>
      <Q>南電外資近5日賣超5,606張，且股價距月線僅-0.2個ATR，反映程度尚未充分。</Q>
      <Q>融資餘額7,639張雖微增，但在外資持續賣超下，散戶槓桿風險可能放大波動。</Q>
    </Quote>
    <Quote left={1274} top={168} width={566} height={600} head="仲裁　信心 0.58　結論：等拉回買進">
      <Q color="#FFD60A" bold>故採拉回分批承接而非追價。</Q>
      <Q>個股外資近5日賣超與大盤資金流出方向一致，籌碼面轉弱</Q>
      <Q>大盤外資現貨與期貨淨空部位仍重，系統性風險未解除</Q>
      <Q>pullback策略整體歷史勝率僅37%，建議嚴格執行停損</Q>
    </Quote>
    <p style={{ position: 'absolute', left: 80, top: 806, width: 1760, margin: 0, fontSize: 30, lineHeight: '44px' }}>
      空方提的外資賣超和期貨淨空單，就是我在手動交易那份報告裡檢討的兩件事。
    </p>
    <Os top={890} width={1760}>AI 看到了風險，寫下來了，然後還是買。這點完全學到我。</Os>
  </Frame>
);

const SideRow = ({ what, sys, me }: { what: string; sys: string; me: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '150px 330px 330px', columnGap: 20, padding: '14px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
    <span style={{ color: muted }}>{what}</span>
    <span>{sys}</span>
    <span>{me}</span>
  </div>
);

const SameDay: Page = () => (
  <Frame title="同一天同一檔：系統買 257 股，我買 2,000 股" source="資料：outbox.log（10/22 07:45 推播原文節錄）、user_actions.csv、positions.csv；我的部分是股市大富翁帳戶，含未實現損益。">
    <Quote left={80} top={168} width={850} height={290} head="Discord 推播　純規則組 #147 南電">
      <Q>買進區間 1320–1380｜停損 1185（-12.2%）</Q>
      <Q color="#FFD60A" bold>帳戶配置 257 股，約 35.5 萬，權益 3.5%，單筆風險 0.50%</Q>
      <Q>失效條件：收盤跌破季線 1195</Q>
    </Quote>
    <Quote left={80} top={482} width={850} height={252} head="Discord 推播　AI 組 #148 南電">
      <Q color="#FFD60A" bold>帳戶：不配置</Q>
      <Q>風險調整後部位只有 2.5%，低於最小部位 3%；訊號仍會追蹤績效</Q>
    </Quote>
    <div style={{ position: 'absolute', left: 990, top: 168, width: 850 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '150px 330px 330px', columnGap: 20, paddingBottom: 14, fontSize: 32, lineHeight: '44px', fontWeight: 700 }}>
        <span />
        <span>純規則組</span>
        <span>我</span>
      </div>
      <SideRow what="買進" sys="1,370 元 × 257 股" me="1,340 元 × 2,000 股" />
      <SideRow what="金額" sys="35 萬" me="268 萬" />
      <SideRow what="停損" sys="10/30 賣在 1,160" me="沒有設" />
      <div style={{ display: 'grid', gridTemplateColumns: '150px 330px 330px', columnGap: 20, padding: '14px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '60px' }}>
        <span style={{ color: muted }}>損益</span>
        <span style={{ fontSize: 44, fontWeight: 700, color: loss }}>-5.6 萬</span>
        <span style={{ fontSize: 44, fontWeight: 700, color: loss }}>-115.8 萬</span>
      </div>
      <Line m="10px 0 24px" />
      <Heading>我那天按了什麼</Heading>
      <Reason tag="08:26" w={110}>在 Discord 按「略過」</Reason>
      <Reason tag="10:01" w={110}>手動買進 2 張南電</Reason>
      <Reason tag="10:35" w={110}>回頭按「已進場」</Reason>
    </div>
    <Os top={900} width={1760}>系統叫我少買，我按了略過，然後買了它的 8 倍。</Os>
  </Frame>
);

/* ---------- 交易紀錄 ---------- */

const COLS = '110px 210px 150px 110px 150px 170px 120px 330px 190px';

const AiRow = ({ d, name, kind, conf, price, qty, out, why, pl }: { d: string; name: string; kind: string; conf: string; price: string; qty: string; out: string; why: string; pl: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: COLS, columnGap: 27, padding: '2px 0', borderTop: `1px solid ${rule}`, fontSize: 25, lineHeight: '38px' }}>
    <span>{d}</span>
    <span style={{ fontWeight: 700 }}>{name}</span>
    <span>{kind}</span>
    <span style={{ textAlign: 'right' }}>{conf}</span>
    <span style={{ textAlign: 'right' }}>{price}</span>
    <span style={{ textAlign: 'right' }}>{qty}</span>
    <span style={{ textAlign: 'right' }}>{out}</span>
    <span>{why}</span>
    <span style={{ textAlign: 'right', fontWeight: 700, color: pl.startsWith('+') ? gain : pl.startsWith('-') ? loss : muted }}>{pl}</span>
  </div>
);

const AiLog: Page = () => (
  <Frame title="AI 組買了 17 筆：平倉 11 筆，4 賺 7 賠，合計 -17.1 萬" source="資料：positions.csv。損益含手續費和證交稅；持有中的 6 筆到 12/16 還沒結算，不算進勝率。">
    <div style={{ position: 'absolute', left: 80, top: 150, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: COLS, columnGap: 27, paddingBottom: 6, fontSize: 24, lineHeight: '36px', color: muted }}>
        <span>買進</span>
        <span>股票</span>
        <span>買法</span>
        <span style={{ textAlign: 'right' }}>信心</span>
        <span style={{ textAlign: 'right' }}>買價</span>
        <span style={{ textAlign: 'right' }}>股數</span>
        <span style={{ textAlign: 'right' }}>出場</span>
        <span>出場原因</span>
        <span style={{ textAlign: 'right' }}>損益（元）</span>
      </div>
      <AiRow d="9/29" name="騰輝電子-KY" kind="拉回" conf="0.63" price="322.5" qty="959" out="10/2" why="到第二目標" pl="+73,163" />
      <AiRow d="9/29" name="技嘉" kind="趨勢" conf="0.60" price="362.5" qty="1,530" out="10/7" why="賣一半後回到成本" pl="+16,177" />
      <AiRow d="9/29" name="永豐金" kind="拉回" conf="0.60" price="44.85" qty="25,423" out="10/21" why="時間到期" pl="+7,250" />
      <AiRow d="9/29" name="統一證" kind="拉回" conf="0.58" price="55.9" qty="7,446" out="10/21" why="時間到期" pl="-4,659" />
      <AiRow d="10/5" name="華邦電" kind="趨勢" conf="0.55" price="177.5" qty="3,233" out="10/13" why="停損" pl="-58,075" />
      <AiRow d="10/8" name="技嘉" kind="拉回" conf="0.58" price="362" qty="1,104" out="10/30" why="停損" pl="-35,311" />
      <AiRow d="10/12" name="致茂" kind="拉回" conf="0.58" price="2,340" qty="198" out="10/14" why="論點失效" pl="-19,466" />
      <AiRow d="10/13" name="大聯大" kind="趨勢" conf="0.62" price="116.5" qty="8,984" out="10/30" why="停損" pl="-86,621" />
      <AiRow d="10/13" name="朋億*" kind="拉回" conf="0.58" price="276.5" qty="4,716" out="10/19" why="停損" pl="-75,708" />
      <AiRow d="10/20" name="中華電" kind="拉回" conf="0.52" price="152" qty="4,194" out="11/2" why="論點失效" pl="+29,674" />
      <AiRow d="10/21" name="潤泰新" kind="拉回" conf="0.55" price="29.65" qty="11,432" out="11/3" why="停損" pl="-17,348" />
      <AiRow d="12/14" name="中華電" kind="拉回" conf="0.58" price="168.5" qty="5,982" out="" why="" pl="持有中" />
      <AiRow d="12/14" name="大成" kind="拉回" conf="0.55" price="52.4" qty="26,709" out="" why="" pl="持有中" />
      <AiRow d="12/14" name="東和鋼鐵" kind="拉回" conf="0.52" price="87" qty="8,316" out="" why="" pl="持有中" />
      <AiRow d="12/15" name="可成" kind="拉回" conf="0.58" price="198.5" qty="3,279" out="" why="" pl="持有中" />
      <AiRow d="12/15" name="興富發" kind="拉回" conf="0.58" price="39.15" qty="16,015" out="" why="" pl="持有中" />
      <AiRow d="12/15" name="華航" kind="拉回" conf="0.55" price="21.8" qty="14,997" out="" why="" pl="持有中" />
    </div>
    <Os top={938} width={1760}>信心最高的兩筆，一筆賺最多，一筆賠最多。信心這種東西，參考就好。</Os>
  </Frame>
);

const RuleLog: Page = () => (
  <Frame title="純規則組平倉 25 筆：8 賺 17 賠，合計 -5.9 萬" source="資料：positions.csv。單位萬元，含手續費和證交稅，依損益排序。另有 6 筆到 12/16 還沒結算。">
    <img src={ruleTrades} alt="純規則組 25 筆已平倉交易的損益" style={{ position: 'absolute', left: 80, top: 160, width: 1180, height: 790 }} />
    <div style={RIGHT}>
      <Big label="賺的 8 筆" value="+49.9 萬" color={gain} note="平均一筆賺 6.2 萬" />
      <Big label="賠的 17 筆" value="-55.7 萬" color={loss} note="平均一筆賠 3.3 萬" />
      <Line m="0 0 20px" />
      <Text top={0}>輸的次數是贏的兩倍，靠最賺的四筆補回七成的虧損。</Text>
      <p style={{ margin: '26px 0 0', fontSize: 28, lineHeight: '42px' }}>
        <span style={{ color: muted }}>內心 OS：</span>賠最多的是南電。這檔跟我有仇，跟程式也有仇。
      </p>
    </div>
  </Frame>
);

/* ---------- 個案 ---------- */

const Case6672: Page = () => (
  <Trade
    title="AI 組賺最多的一筆：騰輝電子，4 天賺 7.3 萬"
    source="資料：建議 #108、trades_detail.csv；日 K 依 Yahoo Finance 繪製。R 是停損距離，+1.83R 代表賺到 1.83 倍的停損距離。"
    chart={k6672}
    alt="騰輝電子日 K 線，標出 9 月 29 日買進和 10 月 1 日、2 日賣出"
    os="照規則賣，沒有對錯，只有心痛。AI 不會心痛，我幫它痛。"
    facts={
      <>
        <Fact label="買進" value="959 股 × 322.5" grow={1.7} />
        <Fact label="報酬率" value="+23.6%" color={gain} />
        <Fact label="損益" value="+73,163" color={gain} />
        <Fact label="R 值" value="+1.83R" color={gain} />
      </>
    }
    reasons={
      <>
        <Reason tag="基本">8 月營收年增 133.2%，月增 21.1%</Reason>
        <Reason tag="籌碼">外資近 5 日買超 5,109 張</Reason>
        <Reason tag="技術">站上月線和季線，但 RSI 69，短線漲多，所以等拉回才買</Reason>
      </>
    }
    reviews={
      <>
        <Text>買進後第三個交易日就到第二目標。</Text>
        <Text>賣掉後繼續漲，10/21 收 627，比賣價高 47%。強勢股照固定目標賣，會太早下車。</Text>
      </>
    }
  />
);

const Case3702: Page = () => (
  <Trade
    title="AI 組賠最多的一筆：大聯大，失效條件寫了卻沒觸發"
    source="資料：建議 #134、invalidation_alerts.csv、outbox.log；日 K 依 Yahoo Finance 繪製。「賠 1.5 萬」是用 10/15 收盤價事後試算。"
    chart={k3702}
    alt="大聯大日 K 線，標出 10 月 13 日買進和 10 月 30 日停損"
    os="自己寫的停損條件自己不看。這系統果然是我寫的。"
    facts={
      <>
        <Fact label="買進" value="8,984 股 × 116.5" grow={1.7} />
        <Fact label="報酬率" value="-8.3%" color={loss} />
        <Fact label="損益" value="-86,621" color={loss} />
        <Fact label="R 值" value="-1.00R" color={loss} />
      </>
    }
    reasons={
      <>
        <Reason tag="基本">9 月營收年增 146.5%</Reason>
        <Reason tag="籌碼">法人連 5 日買超，外資買 8,394 張</Reason>
        <Reason tag="失效">「10/14 CPI高於預期導致台股跌破49,000點」</Reason>
      </>
    }
    reviews={
      <>
        <Text>10/14 核心 CPI 高於預期，隔天大盤收 46,970，條件已經成立。</Text>
        <Text>監控只在有相關新聞時才檢查，不會比對指數。這筆沒有任何失效警報，抱到 10/30 停損。10/15 就賣的話大約賠 1.5 萬。</Text>
      </>
    }
  />
);

const Case2412: Page = () => (
  <Trade
    title="論點失效有用的一次：中華電賺 3 萬出場"
    source="資料：建議 #144、outbox.log（10/30 17:56 推播）；日 K 依 Yahoo Finance 繪製。"
    chart={k2412}
    alt="中華電日 K 線，標出 10 月 20 日買進和 10 月 30 日、11 月 2 日賣出"
    os="161 賣掉，12/14 又用 168.5 買回來。原來 AI 也會手癢。"
    facts={
      <>
        <Fact label="買進" value="4,194 股 × 152" grow={1.7} />
        <Fact label="報酬率" value="+4.6%" color={gain} />
        <Fact label="損益" value="+29,674" color={gain} />
        <Fact label="R 值" value="+1.23R" color={gain} />
      </>
    }
    reasons={
      <>
        <Reason tag="籌碼">大盤重挫時，外資 5 日買超 22,436 張、投信 8,579 張</Reason>
        <Reason tag="技術">RSI 86 嚴重超買，不追價，等拉回 149.5 到 152</Reason>
      </>
    }
    reviews={
      <>
        <Text>10/30 碰到第一目標先賣一半。傍晚推播「論點失效」，理由是外資大賣、大盤跌破半年線，11/2 賣完。</Text>
        <Text>警報也有寫錯：新聞說「史上第七大賣超」，AI 寫成「創紀錄」。</Text>
      </>
    }
  />
);

/* ---------- 分析 ---------- */

const ExitBar = ({ label, n, width, value, color }: { label: string; n: string; width: number; value: string; color: string }) => (
  <div style={{ display: 'flex', alignItems: 'center', height: 100 }}>
    <span style={{ width: 170, fontSize: 30, lineHeight: '42px' }}>{label}</span>
    <span style={{ width: 100, fontSize: 30, lineHeight: '42px', color: muted }}>{n}</span>
    <div style={{ width, height: 52, background: color }} />
    <span style={{ marginLeft: 18, fontSize: 32, lineHeight: '44px', fontWeight: 700, color }}>{value}</span>
  </div>
);

const Exits: Page = () => (
  <Frame title="停損 20 次賠 79.5 萬，到第二目標 6 次賺回 50.4 萬" source="資料：positions.csv，兩組已平倉共 36 筆，以最後一次賣出的原因分類。R 是停損距離。">
    <div style={{ position: 'absolute', left: 80, top: 176, width: 1130 }}>
      <div style={{ fontSize: 30, lineHeight: '42px', color: muted, marginBottom: 16 }}>各出場原因的損益（萬元，兩組合計）</div>
      <ExitBar label="停損" n="20 筆" width={700} value="-79.5" color={loss} />
      <ExitBar label="第二目標" n="6 筆" width={444} value="+50.4" color={gain} />
      <ExitBar label="回到成本" n="3 筆" width={50} value="+5.7" color={gain} />
      <ExitBar label="論點失效" n="2 筆" width={9} value="+1.0" color={gain} />
      <ExitBar label="時間到期" n="5 筆" width={5} value="-0.5" color={loss} />
    </div>
    <div style={RIGHT}>
      <Big label="停損平均" value="-1.03R" color={loss} note="幾乎都賠在預定的範圍內" />
      <Big label="到第二目標平均" value="+2.29R" color={gain} note="賺一次可以抵兩次停損" />
      <Line m="0 0 20px" />
      <Text top={0}>只算這兩種出場，要打平，每 10 筆要有 3 筆到第二目標。實際是 26 筆裡只有 6 筆，大約 10 筆裡 2 筆。</Text>
    </div>
    <Os top={912} width={1760}>停損紀律滿分，選股剛好不及格，加起來就是穩定地小賠。</Os>
  </Frame>
);

const Arbiter: Page = () => (
  <Frame title="大盤跌下來之後，AI 才開始拒絕買進" source="資料：llm_debate_arbiter_bull_bear.csv，仲裁成功的 356 次。12/14 那週只有三天；10/26 那週只有一天有紀錄。">
    <img src={arbiter} alt="每週 AI 仲裁結果的比例" style={{ position: 'absolute', left: 80, top: 168, width: 1180, height: 700 }} />
    <div style={RIGHT}>
      <Big label="10/5 到 10/16" value="90% 說買" note="大盤都收在 46,970 以上" />
      <Big label="11/23 到 12/11" value="11% 說買" note="大盤最低收 36,814" />
      <Line m="0 0 20px" />
      <Text top={0}>10/30 大盤收 45,212，已經比高點低 9%，AI 組的停損也多半打完了，拒絕的比例才升高。</Text>
      <Text>12/14 那週又變成 96% 說買，AI 組持股兩天拉到 48%。</Text>
    </div>
    <Os top={912} width={1760}>它沒有預測到大跌，是被打了才怕。至少它會怕。</Os>
  </Frame>
);

const CompareBar = ({ label, sub, width, value, color }: { label: string; sub: string; width: number; value: string; color: string }) => (
  <div style={{ marginBottom: 44 }}>
    <div style={{ fontSize: 32, lineHeight: '44px', fontWeight: 700 }}>{label}</div>
    <div style={{ fontSize: 26, lineHeight: '38px', color: muted, marginBottom: 10 }}>{sub}</div>
    <div style={{ display: 'flex', alignItems: 'center' }}>
      <div style={{ width: 900, height: 56, background: '#DDE3E1' }}>
        <div style={{ width, height: 56, background: color }} />
      </div>
      <span style={{ marginLeft: 22, fontSize: 40, lineHeight: '56px', fontWeight: 700 }}>{value}</span>
    </div>
  </div>
);

const Filter: Page = () => (
  <Frame title="被擋掉沒買的 39 筆，只有 2 筆會賺" source="資料：portfolio_orders.csv、tracking_full.csv。上線後共跳過 55 筆建議：54 筆因為部位太小，1 筆因為資金不足；其中 39 筆已結案。">
    <div style={{ position: 'absolute', left: 80, top: 176, width: 1180 }}>
      <div style={{ fontSize: 30, lineHeight: '42px', color: muted, marginBottom: 26 }}>賺錢的比例</div>
      <CompareBar label="帳戶有買" sub="36 筆，平均 -0.09R" width={300} value="33%" color={gain} />
      <CompareBar label="帳戶跳過" sub="39 筆，平均 -0.88R" width={46} value="5%" color={gain} />
    </div>
    <div style={{ position: 'absolute', left: 80, top: 640, width: 1180 }}>
      <Line m="0 0 24px" />
      <Text top={0}>跳過的兩筆贏家：騰輝電子（純規則組，+2.38R）和安碁資訊（+1.81R）。</Text>
      <Text>這是事後看的結果，樣本也不多，不能當成規則一直有效的證明。</Text>
    </div>
    <div style={RIGHT}>
      <Heading>為什麼會被擋掉</Heading>
      <Reason tag="1" w={44}>大盤偏空，金額打對折</Reason>
      <Reason tag="2" w={44}>訊號最近表現差，再打對折</Reason>
      <Reason tag="3" w={44}>CPI、非農公布前，再打對折</Reason>
      <Reason tag="4" w={44}>打完折低於本金 3%，不下單</Reason>
      <Line />
      <Text top={0}>壞消息越多，部位越小，小到一個程度就不買了。結果這條規則擋掉的，幾乎都是會賠錢的單。</Text>
    </div>
    <Os top={912} width={1760}>整套系統最會選股的，是那行「低於 3% 不買」。</Os>
  </Frame>
);

const SIG = '360px 150px 130px 170px 1fr';

const SignalRow = ({ name, n, win, r, state, color }: { name: string; n: string; win: string; r: string; state: string; color: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: SIG, columnGap: 30, padding: '17px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
    <span style={{ fontWeight: 700 }}>{name}</span>
    <span style={{ textAlign: 'right' }}>{n}</span>
    <span style={{ textAlign: 'right' }}>{win}</span>
    <span style={{ textAlign: 'right', fontWeight: 700, color }}>{r}</span>
    <span style={{ paddingLeft: 30 }}>{state}</span>
  </div>
);

const Signals: Page = () => (
  <Frame title="六種選股訊號，只有投信作帳平均是賺的" source="資料：signal_stats.csv，12/12 週報。算的是每一筆建議的 R 值，筆數含上線前的歷史回放，和帳戶損益是不同的算法。">
    <div style={{ position: 'absolute', left: 80, top: 168, width: 1130 }}>
      <div style={{ display: 'grid', gridTemplateColumns: SIG, columnGap: 30, paddingBottom: 12, fontSize: 26, lineHeight: '38px', color: muted }}>
        <span>訊號</span>
        <span style={{ textAlign: 'right' }}>筆數</span>
        <span style={{ textAlign: 'right' }}>勝率</span>
        <span style={{ textAlign: 'right' }}>平均</span>
        <span style={{ paddingLeft: 30 }}>系統判定</span>
      </div>
      <SignalRow name="投信作帳" n="19" win="63%" r="+0.41R" state="使用中" color={gain} />
      <SignalRow name="拉回月線" n="110" win="31%" r="-0.21R" state="已淘汰" color={loss} />
      <SignalRow name="法人連買" n="61" win="26%" r="-0.25R" state="已淘汰" color={loss} />
      <SignalRow name="突破前高" n="17" win="29%" r="-0.36R" state="觀察中" color={loss} />
      <SignalRow name="營收成長" n="51" win="16%" r="-0.57R" state="已淘汰" color={loss} />
      <SignalRow name="新聞題材" n="13" win="15%" r="-0.74R" state="使用中" color={loss} />
    </div>
    <div style={RIGHT}>
      <Heading>看到的事</Heading>
      <Text>系統只做多，遇到下跌行情，大部分訊號都賠。</Text>
      <Text>營收成長的勝率只有 16%，營收好不代表股價會漲。</Text>
      <Text>投信作帳集中在季底和年底，只有 19 筆，不知道明年還有沒有用。</Text>
      <Line />
      <Text top={0}>我手動買南電、尖點、陽明、金像電，每一筆都拿營收成長當理由。</Text>
    </div>
    <Os top={912} width={1760}>系統花三個月證明我最愛的理由勝率 16%。謝謝，有點傷。</Os>
  </Frame>
);

const TookRow = ({ name, r, color }: { name: string; r: string; color: string }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 0', borderTop: `2px solid ${rule}`, fontSize: 30, lineHeight: '44px' }}>
    <span>{name}</span>
    <span style={{ fontWeight: 700, color }}>{r}</span>
  </div>
);

const Buttons: Page = () => (
  <Frame title="我按略過的，比我按進場的準" source="資料：user_actions.csv、tracking_full.csv。共 26 筆建議按過按鈕，按兩次的算最後一次。">
    <div style={{ position: 'absolute', left: 80, top: 176, width: 820 }}>
      <Heading>按「略過」21 筆</Heading>
      <div style={{ fontSize: 150, lineHeight: '190px', fontWeight: 700 }}>14 / 16</div>
      <Text top={0}>已結案的 16 筆裡，14 筆真的賠錢。</Text>
      <Text>錯過的是台塑化（+1.73R）和中華電（+1.23R）。</Text>
      <Line m="30px 0 26px" />
      <Text top={0}>不過上線後已結案的 75 筆建議，本來就有 61 筆賠錢，閉著眼睛按略過也有八成會對。</Text>
    </div>
    <div style={{ position: 'absolute', left: 1020, top: 176, width: 820 }}>
      <Heading>按「已進場」5 筆</Heading>
      <div style={{ height: 14 }} />
      <TookRow name="10/8 技嘉" r="-1.15R" color={loss} />
      <TookRow name="10/22 尖點" r="-1.00R" color={loss} />
      <TookRow name="10/22 南電" r="-1.14R" color={loss} />
      <TookRow name="11/26 訊達" r="還沒結案" color={muted} />
      <TookRow name="12/3 安碁資訊" r="+1.81R" color={gain} />
      <Line m="0 0 26px" />
      <Text top={0}>表裡是系統模擬的結果。我自己的帳戶只真的買了尖點和南電，而且兩檔買之前都先按了略過。</Text>
    </div>
    <Os top={912} width={1760}>第一直覺是對的，可惜我有第二直覺。</Os>
  </Frame>
);

const Ops: Page = () => (
  <Frame title="三個月跑了 8,552 次排程，失敗 134 次，還有兩段沒在跑" source="資料：job_runs.csv、llm_debate_arbiter_bull_bear.csv、stock-radar.log，9/25 到 12/16。費用只含仲裁和情境劇本用的雲端模型。">
    <div style={{ position: 'absolute', left: 80, top: 176, width: 1760, display: 'flex', gap: 24 }}>
      <Big label="失敗率" value="1.6%" note="134 / 8,552 次" />
      <div style={{ width: 130 }} />
      <Big label="雲端 AI 費用" value="11.5 美元" note="其他都在自己電腦上跑" />
      <div style={{ width: 130 }} />
      <Big label="有紀錄的交易日" value="48 / 55 天" note="少了 7 天的帳戶紀錄" />
    </div>
    <div style={{ position: 'absolute', left: 80, top: 420, width: 1760 }}>
      <JobRow when="9/29" what="網路連不上證交所和櫃買中心，一天失敗 98 次" out="隔天恢復，占全部失敗的七成" />
      <JobRow when="10/27 到 10/29" what="系統幾乎沒有執行紀錄" out="10/30 恢復後，一次處理多筆停損" />
      <JobRow when="11/16 到 11/17" what="完全沒有執行紀錄" out="隔天 11/18 大盤急殺" />
      <JobRow when="12/16" what="資料庫被鎖住，一次盤中監控寫入失敗" out="下一輪自動恢復" />
    </div>
    <p style={{ position: 'absolute', left: 80, top: 836, width: 1760, margin: 0, fontSize: 30, lineHeight: '44px' }}>
      如果是真的下單，沒在跑的那幾天等於沒有停損。
    </p>
    <Os top={906} width={1760}>平常都好好的，要跌的時候先請假。這點也很像我。</Os>
  </Frame>
);

/* ---------- 結論 ---------- */

const VsRow = ({ what, ai, plain }: { what: string; ai: string; plain: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '300px 220px 220px', columnGap: 40, padding: '15px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '46px' }}>
    <span>{what}</span>
    <span style={{ textAlign: 'right', fontWeight: 700 }}>{ai}</span>
    <span style={{ textAlign: 'right', fontWeight: 700 }}>{plain}</span>
  </div>
);

const Limits: Page = () => (
  <Frame title="還不能說 AI 有沒有比較會選股" source="資料：positions.csv、summary_by_group.csv、equity_daily.csv。">
    <div style={{ position: 'absolute', left: 80, top: 176, width: 820 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '300px 220px 220px', columnGap: 40, paddingBottom: 12, fontSize: 28, lineHeight: '40px', color: muted }}>
        <span>已平倉交易</span>
        <span style={{ textAlign: 'right' }}>AI 組</span>
        <span style={{ textAlign: 'right' }}>純規則組</span>
      </div>
      <VsRow what="筆數" ai="11" plain="25" />
      <VsRow what="勝率" ai="36%" plain="32%" />
      <VsRow what="損益" ai="-17.1 萬" plain="-5.9 萬" />
      <VsRow what="平均每筆" ai="-0.16R" plain="-0.06R" />
      <VsRow what="平均持有" ai="12 天" plain="13 天" />
      <VsRow what="帳戶最大回撤" ai="-3.0%" plain="-2.6%" />
      <div style={{ height: 2, background: rule }} />
    </div>
    <div style={{ position: 'absolute', left: 1020, top: 176, width: 820 }}>
      <Heading>為什麼不能下結論</Heading>
      <Reason tag="樣本">AI 組只平倉 11 筆，少賠一筆大聯大，虧損就剩一半</Reason>
      <Reason tag="行情">只遇過大盤跌 23% 的行情，漲勢和盤整還沒測過</Reason>
      <Reason tag="成交">用日 K 模擬成交，沒算滑價和漲跌停買不到</Reason>
      <Reason tag="現金">大部分時間是空手，比到的多半是誰買得少</Reason>
    </div>
    <Os top={912} width={1760}>兩組都賠，只是 AI 組賠的時候講得出一篇道理。</Os>
  </Frame>
);

const ChangeRow = ({ what, now, next }: { what: string; now: string; next: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '230px 660px 790px', columnGap: 40, padding: '24px 0', borderTop: `2px solid ${rule}`, fontSize: 32, lineHeight: '48px' }}>
    <span style={{ fontWeight: 700 }}>{what}</span>
    <span>{now}</span>
    <span>{next}</span>
  </div>
);

const Next: Page = () => (
  <Frame title="接下來要改的四件事" source="前三項來自大聯大、10/22 南電和停機紀錄，第四項來自目前的樣本數。">
    <div style={{ position: 'absolute', left: 80, top: 176, width: 1760 }}>
      <div style={{ display: 'grid', gridTemplateColumns: '230px 660px 790px', columnGap: 40, paddingBottom: 14, fontSize: 28, lineHeight: '40px', color: muted }}>
        <span />
        <span>現在</span>
        <span>改成</span>
      </div>
      <ChangeRow what="失效條件" now="AI 寫成一段文字，監控只在有新聞時才檢查" next="有數字的條件（指數、收盤價）每天收盤自動檢查" />
      <ChangeRow what="我的手動單" now="系統建議 257 股，我買 2,000 股" next="張數照系統算的買；系統說不配置，我就不買" />
      <ChangeRow what="停機" now="系統停掉時，自己沒辦法通知我" next="另外放一支小程式，一小時沒有執行紀錄就通知我" />
      <ChangeRow what="比較兩組" now="AI 組只有 11 筆平倉" next="累積到 30 筆以上再比較，並分開統計偏空和中性行情" />
    </div>
    <p style={{ position: 'absolute', left: 80, top: 842, width: 1760, margin: 0, fontSize: 34, lineHeight: '50px', fontWeight: 700 }}>
      這學期學到最貴的一件事：風控寫在程式裡沒有用，要連我自己一起管。
    </p>
    <Os top={912} width={1760}>下一版新增功能：偵測到我本人要下單時，先鎖帳號。</Os>
  </Frame>
);

const SourceRow = ({ what, from }: { what: string; from: string }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '430px 1fr', columnGap: 40, padding: '17px 0', borderTop: `2px solid ${rule}`, fontSize: 28, lineHeight: '42px' }}>
    <span style={{ fontWeight: 700 }}>{what}</span>
    <span>{from}</span>
  </div>
);

const Sources: Page = () => (
  <Frame title="資料來源" source="本報告是課程模擬交易的紀錄和檢討，不是投資建議。">
    <div style={{ position: 'absolute', left: 80, top: 176, width: 1760 }}>
      <SourceRow what="帳戶權益、持股、損益" from="equity_daily.csv、positions.csv、trades_detail.csv，只用 9/24 上線後的紀錄" />
      <SourceRow what="AI 辯論原文" from="logs/llm_debate_arbiter_bull_bear.csv，1,581 筆" />
      <SourceRow what="建議、跳過原因、追蹤結果" from="logs/recommendations_full.csv、portfolio_orders.csv、tracking_full.csv" />
      <SourceRow what="推播原文、論點失效警報" from="logs/outbox.log、outbox_messages.csv、invalidation_alerts.csv" />
      <SourceRow what="我的按鈕紀錄" from="logs/user_actions.csv" />
      <SourceRow what="訊號統計、大盤狀態、排程" from="logs/signal_stats.csv、market_regime.csv、job_runs.csv" />
      <SourceRow what="個股日 K" from="Yahoo Finance，用來畫圖，並核對成交價有落在當天高低點之間" />
      <SourceRow what="我的手動交易" from="另一份報告「期貨與選擇權實務交易報告」，資料來自股市大富翁" />
      <SourceRow what="系統原始碼" from="github.com/anson1eechun/stock-radar" />
    </div>
  </Frame>
);

// @notes-begin (generated from humanize/stock-radar/plan.py)
export const notes: (string | undefined)[] = [
  `大家好，我是李鈞盛。這份報告講的是我為這門課寫的選股系統 stock-radar。它有兩個模擬帳戶，各 1,000 萬，一個買之前要經過 AI 審核，一個只照規則。灰線是大盤，黃線和藍線是這兩個帳戶。`,
  `先講結果。9 月 24 日到 12 月 16 日，大盤跌了 23%。AI 組賠 1.7%，純規則組賠 0.26%。我自己手動操作賠 35.7%，所以贏過我其實不難。`,
  `不過要先講清楚，賠得少主要是因為沒買。AI 組平均只有 13% 的錢在股票上，有 26 天完全空手。所以這個成績不能說是選股厲害。`,
  `系統每天早上 6 點半開始跑，先用規則篩股票，再讓 AI 辯論，7 點 45 分把建議推到 Discord。盤中每 5 分鐘看價格，每 15 分鐘看新聞。它只給建議，不會真的下單，兩個帳戶都是模擬成交。`,
  `兩組用同一批候選股、同一套停損和目標價。主要差別是 AI 組要先經過多方、空方和仲裁三個角色。價位全部由程式計算，AI 不能自己填數字。碰到大盤偏空這種情況，買的金額會打折，太小就不買。`,
  `這是 10 月 22 日早上的真實紀錄。多方說營收成長、目標價高，空方說外資一直在賣、期貨淨空單很多。仲裁兩邊都看到了，結論還是等拉回買進。空方講的那兩點，剛好就是我手動交易那份報告在檢討的事。`,
  `同一天，純規則組買了 257 股南電，AI 組因為部位太小沒買，我買了兩張。系統賠 5.6 萬，我賠 115.8 萬。而且我早上 8 點 26 分在 Discord 按了略過，10 點 01 分又自己跑去買。選到同一檔股票，差別在買多少和有沒有停損。`,
  `這是 AI 組全部的交易。平倉 11 筆，賺 4 筆、賠 7 筆，總共賠 17 萬。信心最高的兩筆是騰輝和大聯大，一筆賺最多，一筆賠最多。`,
  `純規則組平倉 25 筆，賺 8 筆、賠 17 筆。賠的次數多，但每筆賠得少，靠前四名補回七成。賠最多的剛好也是南電。`,
  `AI 組最好的一筆是騰輝電子。理由是營收年增 133%，外資連續買超，因為短線漲多所以等拉回才買。第三個交易日就到第二目標。賣掉之後又漲了 47%，這是固定目標價的缺點。`,
  `賠最多的是大聯大。AI 買進時自己寫了一個失效條件：CPI 高於預期，導致台股跌破 49,000 點就不成立。隔天真的發生了，大盤收 46,970。但監控只在有相關新聞時才檢查，所以沒有警報，一直抱到停損。當天就賣的話，大概只賠 1.5 萬。`,
  `同樣的機制也有用的時候。中華電碰到第一目標先賣一半，當天傍晚外資大賣，系統推播論點失效，下一個交易日全部賣掉，賺 3 萬。不過警報內容有錯，新聞寫史上第七大賣超，AI 寫成創紀錄。`,
  `把兩組 36 筆放在一起看。停損 20 次，每次大概就賠 1R，有照計畫。到第二目標平均賺 2.3R。要打平，10 筆裡要有 3 筆到目標，實際只有 2 筆多一點，所以是小賠。`,
  `這張是每週 AI 說買和說不買的比例。10 月上半大約九成說買，大盤跌了快一成之後，拒絕才變多，12 月初只剩不到一成說買。所以它沒有預測到大跌，是跌了才變保守。`,
  `這是我覺得最意外的結果。有一批建議因為打折後部位太小，帳戶沒有買。這些沒買的已經結案 39 筆，只有 2 筆會賺。這是事後看的，樣本也不多，但至少這三個月，控制部位比選股有用。`,
  `系統每週統計每種訊號的成績。六種裡面只有投信作帳平均是賺的。營收成長的勝率只有 16%，偏偏我手動買的四檔股票，理由都有營收成長。`,
  `每則建議底下有兩個按鈕，略過和已進場。我按略過而且已經結案的 16 筆，有 14 筆真的賠錢。按進場的 5 筆，3 筆賠、1 筆賺、1 筆還沒結束。不過系統的建議本來就有八成賠錢，所以也不算我厲害。`,
  `穩定度的部分，失敗率 1.6%，大部分集中在 9 月 29 日網路連不上。比較嚴重的是有兩段時間完全沒在跑，其中一段隔天就是 11 月 18 日的急殺。如果是真的下單，那幾天等於沒有停損。`,
  `最後比較兩組。AI 組的勝率高一點，但賠得比較多。只有 11 筆平倉，而且只遇過下跌行情，所以現在還不能下結論。`,
  `（初稿）接下來要改四件事：有數字的失效條件每天自動檢查、我自己下單要照系統算的張數、系統停掉要通知我、AI 組累積到 30 筆再比較。這學期學到最貴的一件事，是風控不能只管程式，也要管我自己。謝謝大家。`,
  `資料都來自系統自己留下的紀錄，報告時不用念。`,
];
// @notes-end

export const meta: SlideMeta = {
  title: 'AI 選股系統模擬交易報告',
  createdAt: '2026-12-16T12:30:00.000Z',
};

export default [
  Cover, Result, Exposure, System, Groups, Debate, SameDay, AiLog, RuleLog, Case6672, Case3702, Case2412,
  Exits, Arbiter, Filter, Signals, Buttons, Ops, Limits, Next, Sources,
] satisfies Page[];
