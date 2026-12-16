"""第二份簡報（stock-radar）的大綱和講稿來源：寫出 humanize-ppt 的契約，並把講稿寫進 open-slide 的 notes。

用法：python3 humanize/stock-radar/plan.py
"""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
RUN = HERE / "run"
DECK = HERE.parents[1] / "trading-slides/slides/stock-radar-report/index.tsx"

# (role, title, intent, notes, image)
SLIDES = [
    ("hook", "AI 選股系統模擬交易報告", "交代這是另一個實驗：程式自己跑，不是我手動買。",
     "大家好，我是李鈞盛。這份報告講的是我為這門課寫的選股系統 stock-radar。它有兩個模擬帳戶，各 1,000 萬，一個買之前要經過 AI 審核，一個只照規則。灰線是大盤，黃線和藍線是這兩個帳戶。", ""),
    ("problem", "大盤跌 23%，兩個帳戶都只小賠", "先講結果。",
     "先講結果。9 月 24 日到 12 月 16 日，大盤跌了 23%。AI 組賠 1.7%，純規則組賠 0.26%。我自己手動操作賠 35.7%，所以贏過我其實不難。", "equity.png"),
    ("insight", "賠得少，主要是因為大部分時間沒買", "主動說明成績好看的真正原因，避免被誤會成選股強。",
     "不過要先講清楚，賠得少主要是因為沒買。AI 組平均只有 13% 的錢在股票上，有 26 天完全空手。所以這個成績不能說是選股厲害。", "exposure.png"),
    ("method", "系統每天自動跑，只推播建議，不會下單", "讓聽眾知道系統一天在做什麼。",
     "系統每天早上 6 點半開始跑，先用規則篩股票，再讓 AI 辯論，7 點 45 分把建議推到 Discord。盤中每 5 分鐘看價格，每 15 分鐘看新聞。它只給建議，不會真的下單，兩個帳戶都是模擬成交。", ""),
    ("method", "兩組最大的差別：買之前要不要過 AI 這關", "說明對照實驗的設計。",
     "兩組用同一批候選股、同一套停損和目標價。主要差別是 AI 組要先經過多方、空方和仲裁三個角色。價位全部由程式計算，AI 不能自己填數字。碰到大盤偏空這種情況，買的金額會打折，太小就不買。", ""),
    ("evidence", "10/22 南電：AI 正反方吵完，結論是等拉回買進", "用一個真實例子看 AI 怎麼討論。",
     "這是 10 月 22 日早上的真實紀錄。多方說營收成長、目標價高，空方說外資一直在賣、期貨淨空單很多。仲裁兩邊都看到了，結論還是等拉回買進。空方講的那兩點，剛好就是我手動交易那份報告在檢討的事。", ""),
    ("insight", "同一天同一檔：系統買 257 股，我買 2,000 股", "全場重點：差別在部位大小和停損。",
     "同一天，純規則組買了 257 股南電，AI 組因為部位太小沒買，我買了兩張。系統賠 5.6 萬，我賠 115.8 萬。而且我早上 8 點 26 分在 Discord 按了略過，10 點 01 分又自己跑去買。選到同一檔股票，差別在買多少和有沒有停損。", ""),
    ("evidence", "AI 組買了 17 筆：平倉 11 筆，4 賺 7 賠，合計 -17.1 萬", "給完整紀錄。",
     "這是 AI 組全部的交易。平倉 11 筆，賺 4 筆、賠 7 筆，總共賠 17 萬。信心最高的兩筆是騰輝和大聯大，一筆賺最多，一筆賠最多。", ""),
    ("evidence", "純規則組平倉 25 筆：8 賺 17 賠，合計 -5.9 萬", "看出賺少次、賺大筆的結構。",
     "純規則組平倉 25 筆，賺 8 筆、賠 17 筆。賠的次數多，但每筆賠得少，靠前四名補回七成。賠最多的剛好也是南電。", "rule_trades.png"),
    ("evidence", "AI 組賺最多的一筆：騰輝電子，4 天賺 7.3 萬", "成功案例。",
     "AI 組最好的一筆是騰輝電子。理由是營收年增 133%，外資連續買超，因為短線漲多所以等拉回才買。第三個交易日就到第二目標。賣掉之後又漲了 47%，這是固定目標價的缺點。", "k_6672.png"),
    ("evidence", "AI 組賠最多的一筆：大聯大，失效條件寫了卻沒觸發", "找到系統的一個漏洞。",
     "賠最多的是大聯大。AI 買進時自己寫了一個失效條件：CPI 高於預期，導致台股跌破 49,000 點就不成立。隔天真的發生了，大盤收 46,970。但監控只在有相關新聞時才檢查，所以沒有警報，一直抱到停損。當天就賣的話，大概只賠 1.5 萬。", "k_3702.png"),
    ("evidence", "論點失效有用的一次：中華電賺 3 萬出場", "同一個機制成功的例子，也指出 AI 會寫錯。",
     "同樣的機制也有用的時候。中華電碰到第一目標先賣一半，當天傍晚外資大賣，系統推播論點失效，下一個交易日全部賣掉，賺 3 萬。不過警報內容有錯，新聞寫史上第七大賣超，AI 寫成創紀錄。", "k_2412.png"),
    ("insight", "停損 20 次賠 79.5 萬，到第二目標 6 次賺回 50.4 萬", "拆解損益結構。",
     "把兩組 36 筆放在一起看。停損 20 次，每次大概就賠 1R，有照計畫。到第二目標平均賺 2.3R。要打平，10 筆裡要有 3 筆到目標，實際只有 2 筆多一點，所以是小賠。", ""),
    ("insight", "大盤跌下來之後，AI 才開始拒絕買進", "說明 AI 是跟著市場反應，沒有預測。",
     "這張是每週 AI 說買和說不買的比例。10 月上半大約九成說買，大盤跌了快一成之後，拒絕才變多，12 月初只剩不到一成說買。所以它沒有預測到大跌，是跌了才變保守。", "arbiter.png"),
    ("insight", "被擋掉沒買的 39 筆，只有 2 筆會賺", "最意外的發現：部位控管比選股有用。",
     "這是我覺得最意外的結果。有一批建議因為打折後部位太小，帳戶沒有買。這些沒買的已經結案 39 筆，只有 2 筆會賺。這是事後看的，樣本也不多，但至少這三個月，控制部位比選股有用。", ""),
    ("insight", "六種選股訊號，只有投信作帳平均是賺的", "檢討訊號，也連回手動交易的理由。",
     "系統每週統計每種訊號的成績。六種裡面只有投信作帳平均是賺的。營收成長的勝率只有 16%，偏偏我手動買的四檔股票，理由都有營收成長。", ""),
    ("insight", "我按略過的，比我按進場的準", "檢討自己的判斷。",
     "每則建議底下有兩個按鈕，略過和已進場。我按略過而且已經結案的 16 筆，有 14 筆真的賠錢。按進場的 5 筆，3 筆賠、1 筆賺、1 筆還沒結束。不過系統的建議本來就有八成賠錢，所以也不算我厲害。", ""),
    ("evidence", "三個月跑了 8,552 次排程，失敗 134 次，還有兩段沒在跑", "交代系統穩定度和成本。",
     "穩定度的部分，失敗率 1.6%，大部分集中在 9 月 29 日網路連不上。比較嚴重的是有兩段時間完全沒在跑，其中一段隔天就是 11 月 18 日的急殺。如果是真的下單，那幾天等於沒有停損。", ""),
    ("limits", "還不能說 AI 有沒有比較會選股", "誠實講限制。",
     "最後比較兩組。AI 組的勝率高一點，但賠得比較多。只有 11 筆平倉，而且只遇過下跌行情，所以現在還不能下結論。", ""),
    ("action", "接下來要改的四件事", "收在具體改進。",
     "（初稿）接下來要改四件事：有數字的失效條件每天自動檢查、我自己下單要照系統算的張數、系統停掉要通知我、AI 組累積到 30 筆再比較。這學期學到最貴的一件事，是風控不能只管程式，也要管我自己。謝謝大家。", ""),
    ("appendix", "資料來源", "備查。", "資料都來自系統自己留下的紀錄，報告時不用念。", ""),
]


def ts_string(text):
    return "`" + text.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${") + "`"


def main():
    src = DECK.read_text(encoding="utf-8")
    for s in SLIDES:
        assert s[1] in src, f"標題和簡報不一致：{s[1]}"
    RUN.mkdir(parents=True, exist_ok=True)
    plan = [{"slide_id": f"S{i:02d}", "role": role, "title": title, "speaker_intent": intent,
             "media": f"trading-slides/slides/stock-radar-report/assets/{image}" if image else "", "recommended_renderer": "open-slide"}
            for i, (role, title, intent, _n, image) in enumerate(SLIDES, 1)]
    (RUN / "slide_plan.json").write_text(json.dumps(plan, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    (RUN / "deck_brief.md").write_text(
        "# Deck Brief\n\n"
        "- 題目：期貨與選擇權實務期末報告，AI 選股系統 stock-radar 的模擬交易\n"
        "- 場合：課堂期末報告，一個人報告\n"
        "- 聽眾：授課老師和同學，沒看過這個系統\n"
        "- 目標：讓聽眾看懂系統怎麼決定買賣、成績從哪裡來、哪裡還不能下結論\n"
        "- 核心張力：系統選到的股票跟我差不多，差別在買多少、有沒有停損\n"
        "- 成功標準：聽眾記得「同一天同一檔，系統買 257 股，我買 2,000 股」\n"
        "- 數字口徑：只用上線後帳戶實際平倉的交易；歷史回放不混進來\n", encoding="utf-8")
    (RUN / "ast_outline.md").write_text(
        "# AST Outline\n\n## State\n- Initial：以為用 AI 選股就會賺錢，或以為小賠代表選股很強。\n"
        "- Desired：知道成績主要來自空手和部位控管，AI 有沒有用還要更多樣本。\n\n## Transfer\n"
        + "\n".join(f"- {p['slide_id']} / {p['role']}：{p['title']}。{p['speaker_intent']}" for p in plan) + "\n", encoding="utf-8")
    (RUN / "speaker_intent.md").write_text(
        "# Speaker Intent\n\n" + "\n".join(f"## {p['slide_id']} {p['title']}\n\n- Intent: {p['speaker_intent']}\n- Say: {s[3]}\n" for p, s in zip(plan, SLIDES)), encoding="utf-8")
    block = ("// @notes-begin (generated from humanize/stock-radar/plan.py)\nexport const notes: (string | undefined)[] = [\n"
             + ",\n".join("  " + ts_string(s[3]) for s in SLIDES) + ",\n];\n// @notes-end")
    new, n = re.subn(r"// @notes-begin.*?// @notes-end", lambda _: block, src, flags=re.S)
    assert n == 1, "notes markers not found"
    DECK.write_text(new, encoding="utf-8")
    chars = [len(s[3]) for s in SLIDES]
    print(f"{len(plan)} 頁，講稿共 {sum(chars)} 字，每頁 {min(chars)}-{max(chars)} 字")


if __name__ == "__main__":
    main()
