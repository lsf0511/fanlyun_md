/* 贩厘云 TMS — 工作台 + AI 查询入口（可交互）。A / B 两版共用，主题靠 CSS 变量切换。 */
const { useState, useRef, useEffect } = React;

const NAV = ["工作台", "运单", "批次", "调度", "财务", "报表"];

/* 根据问题返回一段拟真回答（可带内联结果） */
function aiAnswer(q, warm) {
  const s = q.toLowerCase();
  if (/异常|出问题|预警/.test(q)) {
    return {
      text: warm ? "找到 3 单异常待处理，最急的是这单，要不先看看？" : "为你找到 3 单异常待处理，最紧急的一单如下：",
      result: { kind: "orders", rows: [
        { no: "YD24052904", cu: "美的集团 · 宁波→武汉", tag: ["异常", "red"], act: "去处理" },
        { no: "YD24052911", cu: "格力电器 · 珠海→长沙", tag: ["异常", "red"], act: "去处理" },
      ] },
    };
  }
  if (/回单/.test(q)) {
    return {
      text: warm ? "有 5 单回单超 3 天还没回来，今天催一催吧～" : "有 5 单回单已超 3 天未回，建议今日催办：",
      result: { kind: "orders", rows: [
        { no: "YD24052203", cu: "京东物流 · 苏州→合肥", tag: ["待回 6 天", "yellow"], act: "催回单" },
        { no: "YD24052198", cu: "永辉超市 · 杭州→福州", tag: ["待回 4 天", "yellow"], act: "催回单" },
      ] },
    };
  }
  if (/运费|对账|华润|合计|多少钱/.test(q)) {
    return {
      text: warm ? "华润万家这个月一共 9 单，运费合计如下：" : "华润万家 本月运单统计：",
      result: { kind: "stat", stats: [["¥42,680", "运费合计"], ["9", "运单数"], ["6", "已结算"], ["3", "待对账"]] },
    };
  }
  if (/冷链|生鲜|运输中|在途|温/.test(q)) {
    return {
      text: warm ? "在途的冷链单有 8 单，其中 1 单温控有点偏高，帮你标出来了：" : "当前运输中的冷链单共 8 单，1 单温控预警：",
      result: { kind: "orders", rows: [
        { no: "YD24052902", cu: "顺丰优选 · 上海→南京", tag: ["温控预警", "red"], act: "查看轨迹" },
        { no: "YD24052931", cu: "盒马鲜生 · 上海→无锡", tag: ["运输中", "orange"], act: "查看轨迹" },
      ] },
    };
  }
  return {
    text: warm
      ? "好嘞，我按你说的查了下，结果可以在「运单管理」里看。要我直接帮你筛出来吗？"
      : "已按描述查询完成，结果可在「运单管理」查看。需要我直接为你筛选吗？",
  };
}

const CHIPS = [
  "今天有哪些异常单？",
  "华润万家本月运费合计",
  "哪些回单超 3 天没回？",
  "运输中的冷链单",
];

function Result({ r }) {
  if (r.kind === "stat") {
    return (
      <div className="ai-stat">
        {r.stats.map(([v, k], i) => (
          <div className="s" key={i}><div className="v">{v}</div><div className="k">{k}</div></div>
        ))}
      </div>
    );
  }
  return (
    <div className="ai-result">
      {r.rows.map((row, i) => (
        <div className="rr" key={i}>
          <span className="no">{row.no}</span>
          <span className="cu">{row.cu}</span>
          <span className={"tag " + row.tag[1]}><span className="dot"></span>{row.tag[0]}</span>
          <span className="sp"></span>
          <button className="act go">{row.act} ›</button>
        </div>
      ))}
    </div>
  );
}

function Workbench({ theme, warm }) {
  const init = warm
    ? "你好呀，王磊~ 想查运单、运费还是回单？直接用大白话问我就行，不用记单号 😊"
    : "你好，王磊。运单、运费、回单、异常都可以直接问我，例如「今天有哪些异常单」。";
  const seedQ = "今天有哪些异常单？";
  const [msgs, setMsgs] = useState([
    { role: "ai", text: init },
    { role: "user", text: seedQ },
    { role: "ai", ...aiAnswer(seedQ, warm) },
  ]);
  const [val, setVal] = useState("");
  const threadRef = useRef(null);

  useEffect(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [msgs]);

  function send(text) {
    const t = (text || "").trim();
    if (!t) return;
    const a = aiAnswer(t, warm);
    setMsgs(m => [...m, { role: "user", text: t }, { role: "ai", ...a }]);
    setVal("");
  }

  return (
    <div className={"tms" + (warm ? " warm" : "")} style={{ ...window.parseStyle(theme), height: "900px" }}>
      {/* top bar */}
      <div className="topbar">
        <div className="brand"><span className="logo">厘</span>贩厘云<span className="sys">TMS</span></div>
        <nav className="nav">{NAV.map(n => <a className={n === "工作台" ? "on" : ""} key={n}>{n}</a>)}</nav>
        <span className="spacer"></span>
        <span className="searchbox">🔍 搜索运单号 / 客户</span>
        <span className="ico">🔔</span>
        <span className="avatar">调</span>
      </div>

      <div className="body">
        <div className="main">
          {/* greeting */}
          <div className="greet">
            <div>
              <h1>{warm ? "下午好，王磊 👋" : "工作台"}</h1>
              <div className="sub">{warm ? "今天辛苦啦，有 12 单待调度、3 单异常等你看看。" : "今日概览 · 12 单待调度 · 3 单异常待处理 · 21 单待回单"}</div>
            </div>
            <div className="date"><b>5 月 29 日</b> 周四<br />上海 · 晴 24°C</div>
          </div>

          {/* AI assistant */}
          <div className="ai-card">
            <div className="ai-head">
              <span className="ai-badge">✦</span>
              <div>
                <div className="ai-title">AI 助手</div>
                <div className="ai-sub">{warm ? "用大白话问，立刻帮你查到" : "自然语言查询运单 · 运费 · 回单 · 异常"}</div>
              </div>
            </div>

            <div className="ai-thread" ref={threadRef}>
              {msgs.map((m, i) => (
                <div className={"msg " + m.role} key={i}>
                  {m.role === "ai" && <span className="ai-ava">✦</span>}
                  <div className="bubble">
                    {m.text}
                    {m.result && <Result r={m.result} />}
                  </div>
                </div>
              ))}
            </div>

            <div className="chips">
              {CHIPS.map(c => (
                <button className="chip" key={c} onClick={() => send(c)}><span className="pl">↗</span>{c}</button>
              ))}
            </div>

            <div className="ai-input">
              <input
                value={val}
                placeholder={warm ? "问问我，比如「帮我看看运输中的冷链单」…" : "输入问题，例如「华润万家本月运费合计」…"}
                onChange={e => setVal(e.target.value)}
                onKeyDown={e => { if (e.key === "Enter") send(val); }}
              />
              <button className="ai-send" onClick={() => send(val)}>发送</button>
            </div>
          </div>

          {/* important to-dos */}
          <div className="sec-label">重要待办</div>
          <div className="todo-grid">
            {[
              { lbl: "异常待处理", n: "3", color: "red", icon: "alert", act: "立即处理", cls: "danger", alert: true },
              { lbl: "待调度", n: "12", color: "orange", icon: "truck", act: "去调度", cls: "go" },
              { lbl: "待回单 · 超时 5", n: "21", color: "purple", icon: "clock", act: "去催办", cls: "go" },
              { lbl: "待审核运单", n: "8", color: "blue", icon: "check", act: "去审核", cls: "go" },
            ].map(t => warm ? (
              <div className={"todo soft soft-card " + t.color} key={t.lbl}>
                <span className={"ico-tile " + t.color} dangerouslySetInnerHTML={{ __html: window.svgIcon(t.icon) }}></span>
                <div className="lbl">{t.lbl}</div>
                <div className="n">{t.n} <small>单</small></div>
                <button className={"act " + t.cls}>{t.act} ›</button>
              </div>
            ) : (
              <div className={"todo subtle soft-card " + t.color} key={t.lbl}>
                <div className="lbl">{t.lbl}</div>
                <div className="n">{t.n} <small>单</small></div>
                <button className={"act " + t.cls}>{t.act} ›</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { Workbench });
