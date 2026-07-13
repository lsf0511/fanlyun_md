/* 贩厘云 TMS — 司机回单 H5（A 风格，极简口语化）。四步静态流程。 */

function h5ic(n) {
  const p = {
    camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"/><circle cx="12" cy="13" r="3.5"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M3 12h18"/>',
    arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${p[n] || p.check}</svg>`;
}

function h5status(dark) {
  return `<div class="h5-status"><span>9:41</span><span class="r">5G <span class="bat"></span></span></div>`;
}

/* 1 · 待回单列表（选单） */
function h5Pick() {
  const cards = [
    { no: "YD24052904", co: "美的集团", route: "宁波 → 武汉", spec: "60 件 · 5.4t" },
    { no: "YD24052903", co: "京东物流", route: "苏州 → 合肥", spec: "35 件 · 2.1t" },
  ];
  return `${h5status()}
    <div class="h5-nav">回单上传<span class="sub">司机端</span></div>
    <div class="h5-body">
      <div class="h5-greet">张师傅，您有 2 单待回单 👋</div>
      <div class="h5-greet-sub">拍张签收照片就好，30 秒搞定～</div>
      ${cards.map(c => `
        <div class="h5-card">
          <div class="top"><span class="wbno num">${c.no}</span><span class="h5-tag orange"><span class="dot"></span>待回单</span></div>
          <div class="ln">${c.co} · ${c.route}</div>
          <div class="mt">${c.spec} · 货已签收</div>
          <button class="h5-btn sm">${h5ic("camera")} 拍照上传回单</button>
        </div>`).join("")}
      <button class="h5-btn ghost" style="margin-top:4px">${h5ic("scan")} 扫运单码选单</button>
    </div>`;
}

/* 2 · 拍照上传 */
function h5Upload() {
  return `${h5status()}
    <div class="h5-nav"><span class="bk">‹</span>上传回单<span class="sub">YD24052904</span></div>
    <div class="h5-body">
      <div class="h5-card" style="margin-bottom:18px">
        <div class="ln">美的集团 · 宁波 → 武汉</div>
        <div class="mt">60 件 · 5.4t · 货已签收</div>
      </div>
      <div class="h5-sec-t">拍下签收回单</div>
      <div class="h5-hint">请拍清楚收货人签字和盖章，最多 3 张</div>
      <div class="h5-grid">
        <div class="h5-photo">签收回单照片<span class="x">×</span></div>
        <div class="h5-cam">${h5ic("camera")} 拍照 / 相册</div>
      </div>
    </div>
    <div class="h5-foot"><button class="h5-btn">${h5ic("arrow")} 下一步</button></div>`;
}

/* 3 · 确认提交 */
function h5Confirm() {
  return `${h5status()}
    <div class="h5-nav"><span class="bk">‹</span>确认回单</div>
    <div class="h5-body">
      <div class="h5-card">
        <div class="ln">美的集团 · 宁波 → 武汉</div>
        <div class="mt">YD24052904 · 60 件 · 5.4t</div>
      </div>
      <div class="h5-sec-t">已上传 1 张照片</div>
      <div class="h5-thumb-row" style="margin:10px 2px 18px"><div class="h5-thumb"></div></div>
      <div class="h5-sec-t">备注（选填）</div>
      <div class="h5-hint" style="margin-bottom:8px">货物有破损、缺件等情况，在这里说一下</div>
      <div class="h5-input">如有异常，点这里填写…</div>
      <div class="h5-confirm"><span class="h5-cbx"></span><span>我确认货物已由收货人签收无误</span></div>
    </div>
    <div class="h5-foot"><button class="h5-btn">${h5ic("check")} 确认提交回单</button></div>`;
}

/* 4 · 提交成功 */
function h5Done() {
  return `${h5status()}
    <div class="h5-nav">提交成功</div>
    <div class="h5-body" style="background:#F4F5F6">
      <div class="h5-ok">
        <div class="circ">${h5ic("check")}</div>
        <h2>回单已提交！</h2>
        <p>辛苦啦张师傅 🙏<br/>审核通过后，这单运费会自动结算</p>
        <div class="recap">
          <div class="h5-recap-row"><span class="k">运单号</span><span class="v num">YD24052904</span></div>
          <div class="h5-recap-row"><span class="k">回单照片</span><span class="v">1 张</span></div>
          <div class="h5-recap-row"><span class="k">提交时间</span><span class="v num">05-29 18:42</span></div>
        </div>
        <button class="h5-btn" style="margin-top:24px">继续下一单（还有 1 单）</button>
        <button class="h5-btn ghost" style="margin-top:12px">返回首页</button>
      </div>
    </div>`;
}

function H5({ render, h }) {
  return <div className="h5" style={{ height: (h || 844) + "px" }} dangerouslySetInnerHTML={{ __html: render() }} />;
}

Object.assign(window, { h5Pick, h5Upload, h5Confirm, h5Done, H5 });
