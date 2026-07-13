/* 贩厘云 TMS — A 方向页面模板：运单详情（含节点轨迹）+ 单票寄件/下单页（对照真实产品结构）。 */

function topbarHTML(active) {
  const nav = ["工作台", "运单", "批次", "调度", "财务", "报表"];
  return `<div class="topbar">
    <div class="brand"><span class="logo">厘</span>贩厘云<span class="sys">TMS</span></div>
    <nav class="nav">${nav.map(n => `<a class="${n === active ? "on" : ""}">${n}</a>`).join("")}</nav>
    <span class="spacer"></span>
    <span class="searchbox">🔍 搜索运单号 / 客户</span>
    <span class="ico">🔔</span>
    <span class="avatar">调</span>
  </div>`;
}

/* 本页所需图标（Lucide 线性） */
function ic(n) {
  const p = {
    plane: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4Z"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v8"/>',
    clip: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6"/><path d="M9 16h6"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>',
    upload: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M17 8 12 3 7 8"/><path d="M12 3v12"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
    edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    ruler: '<path d="M21.3 8.7 8.7 21.3a1 1 0 0 1-1.4 0l-4.6-4.6a1 1 0 0 1 0-1.4L15.3 2.7a1 1 0 0 1 1.4 0l4.6 4.6a1 1 0 0 1 0 1.4Z"/><path d="m7.5 10.5 2 2"/><path d="m10.5 7.5 2 2"/><path d="m13.5 4.5 2 2"/>',
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p[n] || p.box}</svg>`;
}

/* ---------- 运单详情 ---------- */
const tlNodes = [
  { st: "done", nm: "已下单", tm: "05-27 09:12", meta: "上海仓 · 开单员 王磊" },
  { st: "done", nm: "已调度", tm: "05-27 10:40", meta: "调度 刘洋 · 指派车辆 沪B·8821" },
  { st: "done", nm: "已提货", tm: "05-27 14:05", meta: "宁波·美的仓 · 司机 张建国" },
  { st: "done", nm: "运输中", tm: "05-28 08:20", meta: "途经 杭州中转场" },
  { st: "cur", nm: "异常上报 · 货损", tm: "05-28 19:30", meta: "武汉收货点上报：外包装破损，内部家电外壳划伤 3 件" },
  { st: "pending", nm: "待签收", tm: "预计 05-29", meta: "" },
  { st: "pending", nm: "待回单", tm: "—", meta: "" },
];
const infoFields = [
  ["客户", "美的集团", false], ["线路", "宁波 → 武汉", false],
  ["货物", "大家电（冰箱 / 洗衣机）", false], ["件数 · 重量", "60 件 · 5.4 t", true],
  ["运输方式", "整车直达", false], ["计费方式", "按车计费", false],
  ["创建时间", "2024-05-27 09:12", true], ["开单员 / 调度员", "王磊 / 刘洋", false],
];

function detailHTML() {
  const tl = tlNodes.map((n, i) => `
    <div class="node ${n.st}">
      <div class="rail">
        <div class="pt ${n.st === "cur" ? "cur" : n.st === "pending" ? "todo" : ""}"></div>
        ${i < tlNodes.length - 1 ? `<div class="line"></div>` : ``}
      </div>
      <div class="ct">
        <div class="nm">${n.nm}</div>
        <div class="meta"><span class="tm">${n.tm}</span>${n.meta ? " · " + n.meta : ""}</div>
      </div>
    </div>`).join("");
  const info = infoFields.map(([k, v, num]) => `
    <div class="info"><div class="k">${k}</div><div class="v ${num ? "num" : ""}">${v}</div></div>`).join("");
  return `${topbarHTML("运单")}
  <div class="body"><div class="main">
    <div class="crumb-bar"><a>运单管理</a><span>/</span><span class="cur">YD24052904</span></div>
    <div class="detail-head">
      <h1>YD24052904</h1>
      <span class="tag red"><span class="dot"></span>异常</span>
      <span class="sp"></span>
      <button class="btn primary">处理异常</button>
      <button class="btn ghost">打印面单</button>
      <button class="btn ghost">编辑</button>
    </div>
    <div class="detail-cols">
      <div class="col-main">
        <div class="card">
          <div class="card-h"><span class="t">基本信息</span><span class="lnk">编辑</span></div>
          <div class="card-b"><div class="info-grid">${info}</div></div>
        </div>
        <div class="card">
          <div class="card-h"><span class="t">节点轨迹</span><span class="lnk">查看地图</span></div>
          <div class="card-b"><div class="tl">${tl}</div></div>
        </div>
      </div>
      <div class="col-rail">
        <div class="card"><div class="card-b">
          <div class="st-row"><span class="k">运单状态</span><span class="tag red"><span class="dot"></span>异常</span></div>
          <div class="st-row"><span class="k">回单状态</span><span class="tag gray"><span class="dot"></span>待回</span></div>
          <div class="st-row"><span class="k">审核状态</span><span class="tag green"><span class="dot"></span>已审核</span></div>
        </div></div>
        <div class="card alert-card">
          <div class="card-h"><span class="t">异常信息</span><button class="act danger">立即处理 ›</button></div>
          <div class="card-b ar">
            <b>货损 · 3 件</b><br/>上报人：武汉收货点<br/>上报时间：2024-05-28 19:30<br/>
            描述：外包装破损，内部家电外壳划伤，已拍照取证。
          </div>
        </div>
        <div class="card">
          <div class="card-h"><span class="t">费用</span></div>
          <div class="card-b">
            <div class="fee-row"><span class="k">运费</span><span class="v">¥7,300</span></div>
            <div class="fee-row"><span class="k">代收货款</span><span class="v">¥0</span></div>
            <div class="fee-row"><span class="k">已收</span><span class="v">¥0</span></div>
            <div class="fee-row total"><span class="k">应收合计</span><span class="v">¥7,300</span></div>
          </div>
        </div>
      </div>
    </div>
  </div></div>`;
}

/* ---------- 单票寄件 / 下单页 ---------- */
function lbl(t, req, help) {
  return `<div class="lbl-row"><span class="t">${t}</span>${req ? `<span class="req-pill">必填</span>` : ``}${help ? `<span class="help">?</span>` : ``}</div>`;
}
function fld(label, req, help, inner) { return `<div class="fitem">${lbl(label, req, help)}${inner}</div>`; }
function inp(v, ph) { return `<div class="inp${ph ? " ph" : ""}">${v}</div>`; }
function sel(v, ph) { return `<div class="inp${ph ? " ph" : ""}">${v}<span class="chev">▾</span></div>`; }
function up(t) { return `<div class="upload">${ic("upload")}${t}</div>`; }
function svc(nm, desc, on) {
  return `<div class="svc"><div><div class="nm">${nm}</div><div class="desc">${desc}</div></div><span class="sw${on ? " on" : ""}"></span></div>`;
}
const unit = u => `<span style="color:var(--fg3)">${u}</span>`;

function formHTML() {
  return `${topbarHTML("运单")}
  <div class="body"><div class="main">
    <div class="ord-head">
      <div class="wb">
        <span class="lab">运单号：</span><span class="no">KY4001031470658</span>
        <span class="mini">${ic("copy")} 复制</span>
        <span class="mini">${ic("eye")} 预览运单信息</span>
      </div>
      <div class="rt">
        <span class="tmpl">寄件模板 <span class="ord-sel">常规模板<span class="chev">▾</span></span></span>
        <span class="mini">${ic("book")} 操作指引</span>
      </div>
    </div>

    <div class="ord-cols">
      <div class="ord-card">
        <div class="ch">
          <span class="ico-tile orange">${ic("plane")}</span><span class="ct">寄方信息</span>
          <span class="acts"><span class="a on">${ic("check")}保存到地址簿</span><span class="a">${ic("edit")}智能填写</span><span class="a">${ic("book")}地址簿</span></span>
        </div>
        <div class="cb"><div class="fg4">
          ${fld("寄件公司", 0, 0, inp("上海贩厘"))}
          ${fld("寄件人", 1, 0, inp("请输入寄件人真实姓名", true))}
          ${fld("手机号码", 1, 0, inp("150 0076 3436"))}
          ${fld("固定电话", 0, 0, inp("固定电话 &nbsp;-&nbsp; 分机号", true))}
          <div class="fitem addr">${lbl("详细地址", 1, 0)}
            <div class="addr-row">${sel("上海 / 上海市 / 闵行区")}${inp("剑川路951号1号楼612室 上海贩厘科技有限公司")}</div></div>
          ${fld("取货联系人", 0, 0, inp("请输入取货联系人姓名", true))}
          ${fld("取货联系人手机", 0, 0, inp("150 0076 3436"))}
          ${fld("取货联系人固定电话", 0, 0, inp("固定电话 - 分机号", true))}
          ${fld("取货资料", 0, 0, up("上传取货资料"))}
        </div></div>
      </div>

      <div class="ord-card">
        <div class="ch">
          <span class="ico-tile blue">${ic("box")}</span><span class="ct">收方信息</span>
          <span class="acts"><span class="a on">${ic("check")}保存到地址簿</span><span class="a">${ic("edit")}智能填写</span><span class="a">${ic("book")}地址簿</span></span>
        </div>
        <div class="cb"><div class="fg4">
          ${fld("收件公司", 0, 0, inp("请输入收件公司", true))}
          ${fld("收件人", 1, 0, inp("请输入收件人", true))}
          ${fld("手机号码", 0, 0, inp("手机 / 固话二选一", true))}
          ${fld("固定电话", 0, 0, inp("手机 / 固话二选一", true))}
          <div class="fitem addr">${lbl("详细地址", 1, 0)}
            <div class="addr-row">${sel("请选择省市区", true)}${inp("请输入详细地址", true)}</div></div>
          ${fld("派货资料", 0, 0, up("上传派货资料"))}
        </div></div>
      </div>
      <div class="ord-swap">⇆</div>
    </div>

    <div class="ord-sec">
      <div class="ch"><span class="ico-tile purple">${ic("clip")}</span><span class="ct">运单信息</span></div>
      <div class="cb">
        <div class="fg-line">
          ${fld("寄件方式", 1, 0, sel("上门取件"))}
          ${fld("货好时间", 0, 1, sel("请选择货好时间", true))}
          ${fld("付款方式", 1, 0, sel("寄方付"))}
          ${fld("托寄物", 1, 1, inp("请输入托寄物", true))}
          ${fld("总件数", 0, 0, inp(`1~9999 ${unit("件")}`, true))}
          ${fld("总重量", 0, 1, inp(`重量影响派车取货 ${unit("kg")}`, true))}
          ${fld("总体积", 0, 0, inp(`请输入总体积 ${unit("m³")}`, true))}
          ${fld("规格尺寸", 0, 1, `<div class="upload">${ic("ruler")}添加规格尺寸</div>`)}
        </div>
        <div style="margin-top:18px">${lbl("运单加密", 0, 0)}<div class="lock-btn">${ic("lock")}设置寄件信息加密</div></div>
        <div class="svc-hint" style="margin-top:18px">
          <span class="ico-tile purple" style="width:24px;height:24px;border-radius:7px">${ic("shield")}</span>
          <span class="ld">服务方式</span><span class="req-pill">必填</span>
          <span style="color:var(--fg3)">请先填写【寄 / 收信息】及【托寄物】获取服务方式</span>
        </div>
      </div>
    </div>

    <div class="ord-sec">
      <div class="ch"><span class="ico-tile purple">${ic("shield")}</span><span class="ct">增值服务</span>
        <span class="note">如需了解详情，可查看 <a>《服务介绍》</a></span></div>
      <div class="cb"><div class="svc-row">
        ${svc("物品保价", "按货值保障，破损/丢失赔付", true)}
        ${svc("回单服务", "签收后回传纸质单据", false)}
        ${svc("代收货款", "代收并按约定结算", false)}
        ${svc("包装服务", "专业加固 / 木架包装", false)}
      </div></div>
    </div>

    <div class="ord-foot" style="border:1px solid var(--border);border-radius:var(--radius);box-shadow:var(--shadow-sm)">
      <div class="est"><div class="v"><span class="yi">预估 ¥</span>--</div>
        <div class="hint">请先填写必填项（重量、件数）获取预估运费</div></div>
      <span class="sp"></span>
      <button class="btn ghost">清空</button>
      <button class="btn ghost">保存草稿</button>
      <button class="btn ghost">保存草稿并打印</button>
      <button class="btn ghost" style="border-color:var(--primary);color:var(--primary-strong)">提交下单</button>
      <button class="btn primary">提交下单并打印</button>
    </div>
  </div></div>`;
}

function DetailPage() {
  return <div className="tms" style={{ ...window.parseStyle(window.themeA), height: "924px" }}
    dangerouslySetInnerHTML={{ __html: detailHTML() }} />;
}
function FormPage() {
  return <div className="tms" style={{ ...window.parseStyle(window.themeA), height: "1064px" }}
    dangerouslySetInnerHTML={{ __html: formHTML() }} />;
}

Object.assign(window, { DetailPage, FormPage });
