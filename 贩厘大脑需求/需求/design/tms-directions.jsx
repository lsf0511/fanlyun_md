/* 贩厘云 TMS — 三个视觉方向。数据驱动渲染，三套 token 主题。 */

const navItems = ["工作台", "运单", "批次", "调度", "财务", "报表"];

const sideGroups = [
  { sec: "运营", items: [["工作台", false], ["运单管理", true], ["批次管理", false], ["调度中心", false]] },
  { sec: "履约", items: [["仓储管理", false], ["回单中心", false], ["异常处理", false]] },
  { sec: "结算", items: [["财务结算", false], ["报表中心", false]] },
];

const rows = [
  { no: "YD24052901", cust: "华润万家", from: "上海", to: "杭州", goods: "日用百货", spec: "120件 · 3.2t", fee: "4,820", disp: "王磊",
    status: ["待调度", "blue"], receipt: ["待回", "gray"], next: ["去调度", "go"], ops: [["详情", ""], ["编辑", ""]] },
  { no: "YD24052902", cust: "顺丰优选", from: "上海", to: "南京", goods: "生鲜冷链", spec: "80件 · 1.8t", fee: "3,150", disp: "陈晓",
    status: ["运输中", "orange"], receipt: ["待回", "gray"], next: ["查看轨迹", ""], ops: [["详情", ""], ["编辑", ""]], sel: true },
  { no: "YD24052903", cust: "京东物流", from: "苏州", to: "合肥", goods: "家用电器", spec: "35件 · 2.1t", fee: "2,760", disp: "陈晓",
    status: ["已签收", "green"], receipt: ["已回", "green"], next: ["生成对账", "go"], ops: [["详情", ""], ["复制", ""]] },
  { no: "YD24052904", cust: "美的集团", from: "宁波", to: "武汉", goods: "大家电", spec: "60件 · 5.4t", fee: "7,300", disp: "刘洋",
    status: ["异常", "red"], receipt: ["待回", "gray"], next: ["处理异常", "danger"], ops: [["详情", ""], ["编辑", ""]] },
  { no: "YD24052905", cust: "永辉超市", from: "杭州", to: "福州", goods: "冷冻食品", spec: "200件 · 6.0t", fee: "8,940", disp: "—",
    status: ["待提货", "purple"], receipt: ["—", "muted"], next: ["安排提货", "go"], ops: [["详情", ""], ["编辑", ""]] },
  { no: "YD24052906", cust: "苏宁易购", from: "南京", to: "济南", goods: "3C数码", spec: "45件 · 0.9t", fee: "2,180", disp: "王磊",
    status: ["待审核", "yellow"], receipt: ["—", "muted"], next: ["去审核", "go"], ops: [["详情", ""], ["编辑", ""]] },
  { no: "YD24052907", cust: "沃尔玛", from: "上海", to: "青岛", goods: "日化用品", spec: "150件 · 4.2t", fee: "5,620", disp: "刘洋",
    status: ["运输中", "orange"], receipt: ["待回", "gray"], next: ["查看轨迹", ""], ops: [["详情", ""], ["编辑", ""]] },
];

const kpis = [
  ["今日新建", "38", "单", false, "blue", "plus"],
  ["待调度", "12", "单", false, "orange", "truck"],
  ["运输中", "64", "单", false, "green", "box"],
  ["待回单", "21", "单", false, "purple", "clock"],
  ["异常待处理", "3", "单", true, "red", "alert"],
];

function svgIcon(n) {
  const p = {
    plus: '<path d="M5 12h14"/><path d="M12 5v14"/>',
    truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    alert: '<path d="m10.29 3.86-8.18 14A2 2 0 0 0 3.82 21h16.36a2 2 0 0 0 1.71-3.14l-8.18-14a2 2 0 0 0-3.42 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12 2.5 2.5 4.5-4.5"/>',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${p[n] || p.box}</svg>`;
}

function tag([txt, cls]) {
  if (cls === "muted") return `<span class="muted">—</span>`;
  return `<span class="tag ${cls}"><span class="dot"></span>${txt}</span>`;
}
function opsHtml(ops) {
  return `<span class="ops">${ops.map(([t, c]) => `<a class="${c}">${t}</a>`).join("")}</span>`;
}
function nextHtml([txt, cls]) {
  if (!cls) return `<button class="act">${txt}</button>`;
  return `<button class="act ${cls}">${txt} ›</button>`;
}

/* opts: { sidebar, hero, kpiCompact, extraCol } */
function screen(opts) {
  const o = opts || {};
  const showDisp = o.extraCol;

  const head = `
    <div class="page-head">
      <div>
        ${o.hero ? `<div class="crumb">运营 / 运单</div>` : ``}
        <h1>运单管理</h1>
        <div class="desc">共 1,284 条运单 · 实时同步</div>
      </div>
      <button class="btn primary">＋ 新建运单</button>
    </div>`;

  const kpiHtml = o.warm
    ? `<div class="kpis">
      ${kpis.map(([l, v, u, alert, color, icon]) => `
        <div class="kpi soft soft-card ${color}">
          <span class="ico-tile ${color}">${svgIcon(icon)}</span>
          <div><div class="l">${l}</div><div class="v num">${v}<small>${u}</small></div></div>
        </div>`).join("")}
    </div>`
    : `<div class="kpis">
      ${kpis.map(([l, v, u, alert, color]) => `
        <div class="kpi subtle soft-card ${color}">
          <div class="l">${l}</div>
          <div class="v num">${v}<small>${u}</small></div>
        </div>`).join("")}
    </div>`;

  const toolbar = `
    <div class="toolbar">
      <span class="field">运单状态 <span class="chev">▾</span></span>
      <span class="field">所属客户 <span class="chev">▾</span></span>
      <span class="field">创建日期 <span class="chev">▾</span></span>
      <span class="field search">搜索运单号 / 客户</span>
      <span class="spacer"></span>
      <button class="btn ghost">批量调度</button>
      <button class="btn ghost">导出</button>
    </div>`;

  const cols = `
    <thead><tr>
      <th style="width:38px"><span class="cbx"></span></th>
      <th>运单号</th>
      <th>客户</th>
      <th>线路</th>
      <th>货物</th>
      ${showDisp ? `<th>调度员</th>` : ``}
      <th class="r">运费(元)</th>
      <th>运单状态</th>
      <th>回单</th>
      <th>下一步动作</th>
      <th>操作</th>
    </tr></thead>`;

  const body = rows.map(r => `
    <tr class="${r.sel ? "sel" : ""}">
      <td><span class="cbx ${r.sel ? "on" : ""}"></span></td>
      <td class="num wb-no">${r.no}</td>
      <td class="cust">${r.cust}</td>
      <td><span class="route">${r.from} <span class="arr">→</span> ${r.to}</span></td>
      <td>${r.goods}<div class="sub num">${r.spec}</div></td>
      ${showDisp ? `<td>${r.disp}</td>` : ``}
      <td class="r fee num">${r.fee}</td>
      <td>${tag(r.status)}</td>
      <td>${tag(r.receipt)}</td>
      <td>${nextHtml(r.next)}</td>
      <td>${opsHtml(r.ops)}</td>
    </tr>`).join("");

  const table = `<div class="panel"><table>${cols}<tbody>${body}</tbody></table></div>`;

  const pager = `
    <div class="pager">
      <span>已选 1 项 · 共 1,284 条</span>
      <span class="pages">
        <span class="pg">‹</span>
        <span class="pg on">1</span><span class="pg">2</span><span class="pg">3</span><span class="pg">…</span><span class="pg">86</span>
        <span class="pg">›</span>
      </span>
    </div>`;

  const mainInner = `<div class="main">
      ${head}
      ${kpiHtml}
      ${toolbar}
      ${table}
      ${pager}
    </div>`;

  if (o.sidebar) {
    const side = `
      <div class="sidebar">
        <div class="side-brand"><span class="logo">厘</span>贩厘云</div>
        ${sideGroups.map(g => `
          <div class="side-sec">${g.sec}</div>
          ${g.items.map(([t, on]) => `<div class="side-item ${on ? "on" : ""}"><span class="dot"></span>${t}</div>`).join("")}
        `).join("")}
      </div>`;
    const ctop = `
      <div class="console-top">
        <span style="font-size:13.5px;font-weight:600">运单管理</span>
        <span class="spacer" style="flex:1"></span>
        <span class="searchbox">🔍 搜索运单号 / 客户 / 线路</span>
        <span class="ico">🔔</span>
        <span class="avatar">调</span>
      </div>`;
    return `<div style="display:flex;width:100%;height:100%;overflow:hidden">${side}<div style="flex:1;min-width:0;display:flex;flex-direction:column;overflow:hidden;background:var(--bg)">${ctop}<div class="body">${mainInner}</div></div></div>`;
  }

  const topbar = `
    <div class="topbar">
      <div class="brand"><span class="logo">厘</span>贩厘云<span class="sys">TMS</span></div>
      <nav class="nav">${navItems.map(n => `<a class="${n === "运单" ? "on" : ""}">${n}</a>`).join("")}</nav>
      <span class="spacer"></span>
      <span class="searchbox">🔍 搜索运单号 / 客户</span>
      <span class="ico">🔔</span>
      <span class="avatar">调</span>
    </div>`;
  return `${topbar}<div class="body">${mainInner}</div>`;
}

const themeA = `
  --bg:#F4F5F6; --surface:#FFFFFF; --border:#E8EAEC; --border-soft:#EEF0F1; --field-bg:#FBFBFC; --th-bg:#FAFAFB;
  --fg:#1C1D1F; --fg2:#585E66; --fg3:#9AA0A7;
  --primary:#E0601E; --primary-strong:#C2510F; --primary-hover:#C8500F; --primary-tint:#FBEADF;
  --nav-on-bg:#FBEADF; --row-sel:#FCF3EC; --cbx:#CDD2D8;
  --radius:9px; --radius-sm:6px; --tag-r:6px; --nav-r:7px; --logo-r:8px; --row-h:52px;
  --shadow-sm:0 1px 2px rgba(20,24,28,.04); --shadow-primary:0 1px 2px rgba(224,96,30,.25);
  --c-blue:#1D6FD6; --c-blue-bg:#E9F1FD; --c-orange:#C2570F; --c-orange-bg:#FCEDE0; --c-green:#1F8A4C; --c-green-bg:#E6F4EA;
  --c-red:#D03A2F; --c-red-bg:#FCE9E7; --c-purple:#6D45C9; --c-purple-bg:#EFEAFB; --c-yellow:#9A6B00; --c-yellow-bg:#FBF1D6; --c-gray-bg:#F0F1F2;
  --ai-bg:#FFFFFF; --ai-border:#E8EAEC; --ai-bubble:#F4F5F6;`;

const themeB = `
  --bg:#F6F3EF; --surface:#FFFFFF; --border:#ECE6DF; --border-soft:#F2EDE6; --field-bg:#FBF8F4; --th-bg:#FBF8F4;
  --fg:#23201D; --fg2:#6A645D; --fg3:#A8A097;
  --primary:#E0601E; --primary-strong:#C2510F; --primary-hover:#C8500F; --primary-tint:#FBE7D6;
  --nav-on-bg:#FBE7D6; --row-sel:#FCF1E8; --cbx:#D6CEC4;
  --radius:13px; --radius-sm:9px; --tag-r:8px; --nav-r:20px; --logo-r:10px; --row-h:56px;
  --shadow-sm:0 4px 16px rgba(150,100,50,.06); --shadow-primary:0 4px 12px rgba(224,96,30,.28);
  --c-blue:#1D6FD6; --c-blue-bg:#E9F1FD; --c-orange:#C2570F; --c-orange-bg:#FBE7D6; --c-green:#1F8A4C; --c-green-bg:#E6F4EA;
  --c-red:#D03A2F; --c-red-bg:#FBE7E2; --c-purple:#6D45C9; --c-purple-bg:#EFEAFB; --c-yellow:#9A6B00; --c-yellow-bg:#FBF1D6; --c-gray-bg:#F1EEEA;
  --ai-bg:#FCF4ED; --ai-border:#F2E4D6; --ai-bubble:#FBEEE1;`;

function parseStyle(str) {
  const o = {};
  str.split(";").forEach(d => {
    const i = d.indexOf(":");
    if (i > -1) o[d.slice(0, i).trim()] = d.slice(i + 1).trim();
  });
  return o;
}

function ListScreen({ theme, opts }) {
  return (
    <div className={"tms" + (opts.warm ? " warm" : "")}
      style={{ ...parseStyle(theme), height: (opts.h || 808) + "px" }}
      dangerouslySetInnerHTML={{ __html: screen(opts) }} />
  );
}

Object.assign(window, { ListScreen, themeA, themeB, parseStyle, svgIcon });
