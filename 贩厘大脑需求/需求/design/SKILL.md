---
name: fanliyun-tms-design
description: Use this skill to generate well-branded interfaces and assets for 贩厘云 TMS (a B2B logistics transportation-management backend), for production or throwaway prototypes/mocks. Contains design guidelines, color/type tokens, fonts, icon conventions, and high-fidelity UI-kit components (workbench with AI query, waybill list, waybill detail with node timeline, consignment/order form, driver proof-of-delivery H5).
user-invocable: true
---

阅读本目录的 `README.md`(品牌气质、内容/语气、视觉基础、图标),并浏览其它文件:
- `colors_and_type.css` — 颜色/字体/间距/圆角/阴影 token,直接引用 CSS 变量。
- `设计规范.html` — 13 节完整设计规范(人读)。
- `TMS 设计方向.html` + `tms-*.jsx` — 高保真 UI 套件(工作台/列表/详情/下单/H5),可复制片段。
- `preview/` — 设计系统预览卡片。

核心原则(务必遵守):
- B 端 TMS 后台,高信息密度、低学习成本、**操作显性**——「操作」「下一步动作」必须是带文字的常驻按钮,禁止纯图标、hover 显现、右键菜单。
- 主色暖橙 `#E0601E`,克制使用;语义色(蓝/绿/红/紫/黄/灰)成对「字+浅底」。
- 中文 Noto Sans SC + 数字 IBM Plex Sans(等宽数字);图标用 Lucide 线性。
- 两种气质:A 清爽专业(主)/ B 暖性科技;同一套 token,靠卡片与背景区分。

若产出视觉物料(原型/切图/演示),复制资产并生成静态 HTML 供用户查看;若写生产代码,引用本规范与 token 成为该品牌的设计专家。
若用户无额外说明就调用本技能,先问清要做什么、问几个问题,再以资深 B 端设计师身份输出 HTML 物料或生产代码。
