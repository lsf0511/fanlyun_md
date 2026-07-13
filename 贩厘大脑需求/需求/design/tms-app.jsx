/* 画布编排：工作台 + 运单管理，A / B 两版并排对比。 */
const { DesignCanvas, DCSection, DCArtboard } = window;

function App() {
  return (
    <DesignCanvas>
      <DCSection id="workbench" title="工作台 · 含 AI 查询入口" subtitle="点建议或直接输入，AI 给出带结果的回答 — A / B 对比">
        <DCArtboard id="wb-a" label="A · 清爽专业　工作台" width={1280} height={900}>
          <Workbench theme={window.themeA} warm={false} />
        </DCArtboard>
        <DCArtboard id="wb-b" label="B · 暖性科技　工作台" width={1280} height={900}>
          <Workbench theme={window.themeB} warm={true} />
        </DCArtboard>
      </DCSection>

      <DCSection id="list" title="运单管理" subtitle="高信息密度列表 · 操作显性 · A / B 对比">
        <DCArtboard id="li-a" label="A · 清爽专业　运单列表" width={1280} height={856}>
          <window.ListScreen theme={window.themeA} opts={{ warm: false, h: 856 }} />
        </DCArtboard>
        <DCArtboard id="li-b" label="B · 暖性科技　运单列表" width={1280} height={856}>
          <window.ListScreen theme={window.themeB} opts={{ warm: true, h: 856 }} />
        </DCArtboard>
      </DCSection>

      <DCSection id="tpl-a" title="页面模板 · A 清爽专业" subtitle="选定方向，补齐核心页面：运单详情（节点轨迹）+ 新建运单表单">
        <DCArtboard id="dt-a" label="A · 运单详情　基本信息 / 节点轨迹 / 异常 / 费用" width={1280} height={924}>
          <window.DetailPage />
        </DCArtboard>
        <DCArtboard id="fm-a" label="A · 单票寄件 / 下单　寄方·收方 / 运单信息 / 增值服务 / 预估运费" width={1280} height={1064}>
          <window.FormPage />
        </DCArtboard>
      </DCSection>

      <DCSection id="h5" title="移动端 H5 · 司机回单" subtitle="极简口语化 · 大按钮 · 选单 → 拍照上传 → 确认 → 成功">
        <DCArtboard id="h5-1" label="① 待回单（选单）" width={390} height={760}>
          <window.H5 render={window.h5Pick} h={760} />
        </DCArtboard>
        <DCArtboard id="h5-2" label="② 拍照上传回单" width={390} height={760}>
          <window.H5 render={window.h5Upload} h={760} />
        </DCArtboard>
        <DCArtboard id="h5-3" label="③ 确认提交" width={390} height={760}>
          <window.H5 render={window.h5Confirm} h={760} />
        </DCArtboard>
        <DCArtboard id="h5-4" label="④ 提交成功" width={390} height={760}>
          <window.H5 render={window.h5Done} h={760} />
        </DCArtboard>
      </DCSection>
    </DesignCanvas>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
