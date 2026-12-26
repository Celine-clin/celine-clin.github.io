# Celine 官网（深空光刻 / Dark Fab）

英文默认、可切换语言的 B2B 官网，基于选定风格卡 **B · 深空光刻** 实现。**线上已经是单文件版**：GitHub Pages 根地址的 `index.html` 就是完整的 `Celine.html`；`site/` 的十三份多页 HTML 保留为编辑与重新生成单文件用的源码模板，不再是线上入口。

## 线上地址

- **正式站点（GitHub Pages）：** https://celine-clin.github.io/
- **GitHub 仓库：** https://github.com/Celine-clin/celine-clin.github.io
- **部署方式：** `main` 分支根目录只放单文件 `index.html`、`robots.txt`、`sitemap.xml`、`.nojekyll`、`README.md`；GitHub Pages 自动构建，HTTPS 已启用。最新部署提交以 GitHub 仓库 `main` 的实际记录为准。

## 立即查看

- 在线访问：https://celine-clin.github.io/ （与本地 [Celine.html](Celine.html) 字节一致）
- **单文件版：** [Celine.html](Celine.html)（约 5.93 MB，双击即可离线打开；13 个页面视图、4 种语言、CSS/JS/字体/图片/下载文件全部内嵌）
- 多页源码本地预览：`http://127.0.0.1:4173/`（在 `site/` 工作目录启动静态服务；仅是编辑预览，不是线上结构）
- 英文桌面预览：[previews/celine-desktop-hero.png](previews/celine-desktop-hero.png)、[previews/celine-desktop-full.png](previews/celine-desktop-full.png)
- 英文移动端预览：[previews/celine-mobile-hero.png](previews/celine-mobile-hero.png)、[previews/celine-mobile-full.png](previews/celine-mobile-full.png)
- 更多页面预览：[previews/](previews/)
- **2026-12-25 新增预览：** [FAQ 桌面整页](previews/faq-desktop-full.png)、[How It Works 桌面整页（纵向图文版）](previews/how-it-works-desktop-full.png)、[How It Works 桌面首屏含前 3 步](previews/how-it-works-desktop-top.png)、[询价页整页](previews/quote-desktop-full.png)、[导航 Process 索引悬停](previews/nav-process-dropdown.png)、[FAQ 移动整页](previews/faq-mobile-full.png)、[How It Works 移动整页](previews/how-it-works-mobile-full.png)
- **2026-12-25 最终浏览器回归：** [previews/site-v2-qa.json](previews/site-v2-qa.json) 共 **42 项通过、0 失败**（针对最终纵向图文版 How It Works：6 步自上而下、每步标题+一句话+已加载图片、四语言、9 个宽度、图片在单文件内加载、12 个多页页面 smoke test 和 5 个单文件路由）。此前的首版全站 QA 为 98/0，记录在本轮更新时被最终版报告覆盖；本轮测试同样没有发送真实询盘。
- **2026-12-26 Day-2 新增预览：** [Shipping & Delivery 桌面整页](previews/shipping-desktop-full.png)、[Shipping & Delivery 手机整页](previews/shipping-mobile-full.png)、[Get a Quote 桌面整页（新字段）](previews/quote-desktop-full.png)、[Get a Quote 手机整页](previews/quote-mobile-full.png)、[Shipping 下拉索引](previews/nav-shipping-dropdown.png)、[FAQ 新增 Shipping 相关入口](previews/faq-desktop-full.png)
- **2026-12-26 Day-2 浏览器回归：** [previews/site-day2-qa.json](previews/site-day2-qa.json) 共 **93 项通过、0 失败、0 个未捕获异常**。覆盖 Shipping 四块与四语言、9 项导航在 1121–1920 宽度的 4 种语言适配、Get a Quote 8 个指定字段、7 个新必填项逐项阻断、双通道 mock payload（未发送真实询盘）、13 个多页 smoke 与 13 个单文件路由。详见下文 Day-2 更新记录。
- 多页源码压缩包（非当前线上单文件）：[Celine-Website.zip](Celine-Website.zip)
- Claude SEO 初筛报告：[seo-audit/CLAUDE-SEO-AUDIT.md](seo-audit/CLAUDE-SEO-AUDIT.md)、[部署后修复记录](seo-audit/POST-FIX-NOTES.md)；豆包建议数据核对：[seo-audit/DOUBAO-DATA-REVIEW.md](seo-audit/DOUBAO-DATA-REVIEW.md)

## 单文件内的 13 个页面视图与多页源码

| 页面视图 | `site/` 源码文件 | 内容 |
|---|---|---|
| 首页 | `index.html` | Hero、规模数据、八大页面入口、报价 3 步流程 + 六步旅程入口、6 块实拍板墙、CTA、规格速查与下载入口 |
| 01 制造能力 | `capabilities.html` | PCB/PCBA 能力与服务、PCB 制造能力表、SMT 能力表、设备平台表、四种表面处理对比 |
| 02 制程工艺 | `process.html` | 五阶段可交互制程 Tabs、输入/输出/责任岗位表、送件前准备清单、三类被质量门拦截的问题 |
| 03 质量体系 | `quality.html` | 质量指标、六道质量门、检测矩阵（平台/检测项/频率来源）、8D/CAPA 四步、报告数据适用范围 |
| 04 行业方案 | `industries.html` | 六大行业方案、每行业的 3 个制造风险与对应标准关注点 |
| 05 产品实拍 | `gallery.html` | 12 块真实板卡、分类筛选、灯箱、板卡工艺说明与参数确认提示 |
| 06 关于我们 | `about.html` | 公司故事、工厂实拍、四个价值观、四段里程碑、客户验厂邀约 |
| 07 从询盘到出货 | `how-it-works.html` | 六步客户旅程：询盘、报价、打样、确认、生产、出货；纵向时间线，每一步一张指引图片 + 标题 + 一句话；顶部保留不承诺固定交期的说明，底部 Get a Quote |
| 08 常见问题 | `faq.html` | 一行大标题 Frequently Asked Questions、四组共 8 条常显问答、Contact us 按钮、底部「继续探索」主题索引；移动端自动排成单列 |
| 09 运输与交期 | `shipping.html` | Shipping & Delivery 大标题；Packaging、Lead time、Freight & trade terms（EXW/FOB）、How to track 四块；强调最终以报价单为准 |
| Resources | `resources.html` | 4 个真实可下载资源、5 篇工程指南、5 条 FAQ、HDI / ENIG / AOI / ICT / DIP 术语表 |
| Standards & Certifications | `certifications.html` | 六项标准解读、需要核实的证书范围、对素材中历史扫描件的诚实说明 |
| Get a Quote | `quote.html` | 一页式报价表单：数量、层数、板卡尺寸、板厚、表面处理、目标交期、Gerber 文件状态、邮箱为必填；另保留项目类型、元件采购、测试、附件名、摘要与双通道提交 |

补充：

- 线上使用同一文件内的查询路由：`/?page=capabilities`、`/?page=process`、`/?page=quality`、`/?page=industries`、`/?page=gallery`、`/?page=about`、`/?page=how-it-works`、`/?page=faq`、`/?page=shipping`、`/?page=resources`、`/?page=certifications`、`/?page=quote` 与默认首页。主导航切换视图时会同步高亮当前项；多页源码里对应 `shipping.html`、`quote.html` 等。
- 旧单页锚点（如 `/#quality`、`/#contact`）也会转发到对应视图。旧的 `/capabilities.html` 等多页地址已随这次单文件部署下线；多页源码仍保存在 `site/` 和 Git 历史中。
- `404.html` 只存在于多页源码；线上单文件部署的站点地图只列根 URL，`robots.txt` 指向该 sitemap。

## 全站通用模块

- **规格速查条**位于每页页脚前：2–32 层、HDI 3/3 mil、0.3 mm、80,000 CPH、6+ 种表面处理、SMT 线 100% AOI，并标注“以 DFM/报价确认为准”。
- **导航页面索引（2026-12-25，2026-12-26 增至 9 项）**：桌面端 9 个主导航项（Capabilities、Process、Quality、Industries、Gallery、About、How It Works、FAQ、Shipping）悬停或用键盘聚焦时，下方展开「PAGE INDEX」深色玻璃索引面板，可直接跳到该页的主要章节；Shipping 索引为 Packaging / Lead time / Freight & trade terms / Tracking。内容随语言切换；≤1120 px 自动收起为移动菜单。
- **下载区入口**在每个页面都可到达：Capability Statement PDF、DFM Checklist PDF、BOM Template XLSX、Standards & Compliance Overview PDF，位于 `site/downloads/`。
- **参考资料**在 `resources.html`：FAQ、术语、工程指南；没有为 SERP 富结果添加已过时的 FAQPage。
- **报价流程**：首页展示“提交文件 → DFM 评审 → 报价”。询价表单提交后会同时通过 FormSubmit 发送到 **3435552427@qq.com**、并提交到班级统一询盘系统；附件的文件内容不会上传，只有文件名会作为文字随邮件发出。

## 单文件版（Celine.html = 线上根 index.html）

- 由 `source/build-single.py` 从当前 `site/` 的 13 个页面生成。本地 `Celine.html` 与线上 `index.html` 保持字节一致（当前 6,218,982 字节）。
- 所有页面位于同一个 HTML 内：顶部导航、页脚按钮、首页入口和 CTA 使用 `?page=capabilities` / `?page=how-it-works` / `?page=faq` 等内部查询参数切换视图；只需要这一个文件，不需要旁边的资源文件夹。
- 原页面里的 `#quality` 等旧锚点也会转发到对应的单文件视图；语言链接写成 `?page=process&lang=es` 这样的自包含地址。
- CSS、JS、i18n 译文、4 个 WOFF2 字体、所有 WebP/PNG/SVG 图片、4 个 PDF/XLSX 下载文件均以 data URI 内嵌；离线打开时不会请求任何外部主机，线上也不需要旁边任何资源目录。
- 表单、附件文件名摘要、语言切换、移动菜单、制程 Tabs、案例筛选和灯箱、FAQ 仍可交互。浏览器需要启用 JavaScript。
- 重新生成：在当前目录执行 `python source/build-single.py`；生成的 `Celine.html` 需要同步发布为 GitHub Pages 的根 `index.html`。

## 询盘接入（QQ 邮箱 + 班级系统）

- 按用户最新要求，遵循 `sxd25-询盘接入.md` 做双通道投递：邮箱为 **3435552427@qq.com**，同时提交到班级统一询盘系统 `https://inquiry-proxy.cpu152650311.workers.dev/inquiry`。
- 根据新版《sxd25-询盘接入-只需要填写名字.md》：`SOURCE` 直接填真实姓名，不需要编号、白名单或前缀。因此 `site/assets/js/site.js` 的 `CLASS_SOURCE` 为 **`黄炽林`**，班级 payload 的 `source` 就是 `黄炽林`，不使用 `sxd25-` 前缀，也不添加 `student_name`。
- 表单仍为 `/` 根单文件内的 `?page=quote` 视图；点击 **Send Inquiry** 后，通过 FormSubmit AJAX（`https://formsubmit.co/ajax/3435552427@qq.com`）发送邮件，页面不跳转、不显示 `mailto:` 链接。
- 邮件包含必填的姓名、邮箱、需求描述，以及项目类型、层数、数量、**板卡尺寸、板厚、表面处理、Gerber 文件状态**、目标交期、元件采购、测试要求、附件文件名等扩展字段；`_replyto` 设置为客户填写的邮箱，方便直接回复。Get a Quote 的中英西德四语都补齐了字段名、选项、占位提示、校验错误、摘要标签。
- 已加隐藏 `_honey` 蜜罐、重复提交锁、20 秒超时、失败保留输入可重试；成功后会显示“已发送”、生成仅作留存的摘要副本并清空表单。只有**两个渠道都确认成功**才显示感谢状态；如果只成功一个，会明确提示哪个渠道未确认并保留输入以便重试。
- 班级系统 payload 还含 name、email、company、完整 message（项目详情与扩展字段）、site_url、page、_honey。浏览器端会等待两端返回；已用模拟网络验证成功/单向失败/双向失败/蜜罐/重复提交等状态。
- **Contact us 区块增强（2026-12-25）**：FAQ 末尾的 Contact us 按钮跳到报价页 `#contact-us`。询价页新增 GET IN TOUCH TODAY 表单抬头、WHAT HAPPENS NEXT 三步说明（审阅需求 → 回复下一步 → 你确认才生产）、六步流程链接，以及必须勾选的同意联系复选框；未勾选时在提交前给出本地化错误提示，不发任何请求。未改变双通道接口、`source: "黄炽林"` 或原有字段。
- **FormSubmit 首次激活**：第一次真实提交后，QQ 邮箱收到 FormSubmit 确认邮件；点击 **Activate Form** 后已重新测试成功：HTTP 200 `{"success":"true","message":"The form was submitted successfully."}`，并发出 `TEST-01` 测试邮件。
- **历史表单连通性验证（2026-12-23，Day-2 只升级字段，未改接口）**：当时部署提交 `5d9f9921edfb5cc0506c29bf892541f02a7e1407`；邮箱通道确认返回 `success:true`。班级系统用 `source: "黄炽林"`、`name: "TEST-01"`、`message: "TEST from 黄炽林"` 实际提交成功：返回 `success:true`、`debug.google_sheets:true`；此前用 `sxd25-黄炽林` 的测试不符合新说明，已改正并移除。
- 这是第三方表单服务，不承诺绝对可达；若表单服务故障，页面会提示发送失败并保留用户输入，不会谎报成功。邮箱地址会出现在公开页面脚本中，需自行承担被爬虫发现的风险。

## SEO / 分享（与当前单文件线上结构对应）

- 线上根页面保留规范 canonical、`index, follow`、Open Graph（含 1200×630 分享图）与 Twitter Card；JS 切换视图时会更新 title、description 与页面语言。
- 根页面有 Organization + WebSite JSON-LD。`robots.txt` 指向 `sitemap.xml`，sitemap 只列根 URL `https://celine-clin.github.io/`。
- 以前多加的 10 页 canonical / BreadcrumbList / 多 URL sitemap 只对应 `site/` 多页源码，已不随当前线上单文件部署；若未来恢复多页架构可重新启用。
- 首页首屏板卡图已从 467KB PNG 换成 73.6KB WebP，并保留原 PNG 源文件。
- 多语言仍是客户端切换，没有独立语言 URL/hreflang；单文件内各视图共享一个可索引文档，深度视图的搜索可见性弱于独立页面。

## 语言与交互

- 英文为默认语言，右上角语言选择器支持 English / 简体中文 / Español / Deutsch；每个语言包 **649 条**，覆盖 Shipping、Get a Quote 新字段与所有新增 UI 提示。
- 语言选择保存在 `localStorage` 并同步到 URL（如 `?lang=es`、`?lang=de`、`?lang=zh-CN`），站内页面链接自动携带语言参数。
- 移动菜单、五阶段制程 Tabs、键盘方向键、案例筛选、灯箱、FAQ 展开、报价表单扩展字段、摘要生成/复制/重置均可用。
- 响应式已在 1440、1120、900、700、420、390 宽度规则下适配；宽表在小屏内横向滚动，不产生整页横向溢出。
- 字体按所有页面与三套译文重新子集化为 WOFF2；支持 `prefers-reduced-motion`。

## 2026-12-26 · Day 2：Shipping & Delivery + Get a Quote

- 按作业页要求新增 **Shipping & Delivery** 页面 `site/shipping.html` / 单文件 `?page=shipping`：
  - 大标题下四个深色玻璃主题块：**Packaging**（包装与需提前说明的 ESD / 防潮 / 缓冲 / 标签要求）、**Lead time**（生产周期 + 运输周期分开讲，不写固定天数）、**Freight & trade terms**（EXW、FOB 责任说明、影响运费的因素）、**How to track**（查邮件 → 承运商/货代网站 → 停滞时带订单/发票号联系 Celine）。
  - 复用原创 `how-shipment.svg` 装箱物流插图；顶部 `The quotation is the final word` 与每块末尾都提示：包装、交期、运费、Incoterm 及指定地点以报价单/订单确认为准。
  - 主导航加入第 9 项 **09 Shipping** 并配四项目录下拉（Packaging / Lead time / Freight & trade terms / Tracking）；页脚 More、FAQ 底部 Continue exploring 也增加入口。导航间隙在桌面微调，9 项在四种语言、1121–1920 宽度都无溢出；≤1120 回到原移动菜单。
  - `shipping.*` / `nav.*` / `page.shipping.*` / `meta.shipping.*` 全有四语言；新增 `nav-shipping-dropdown.png`。
- **Get a Quote 报价页**：现有 `site/quote.html` 从 Request a Quote 正式升级（不另造重复表单）：
  - H1、title、meta description、Twitter 标题、面包屑都改为 **Get a Quote**。
  - 指定字段齐全并必填：**数量 `quantity`、层数 `layers`、尺寸 `dimensions`、板厚 `thickness`、表面处理 `surface-finish`、目标交期 `timeline`、是否有 Gerber 文件 `gerber-status`、邮箱 `email`**；另有姓名、项目类型、项目描述、同意联系。表面处理选项含 ENIG / 无铅 HASL / OSP / 沉银 ImAg / 沉锡 ImSn / 硬金 / 暂不确定；Gerber 选项含已准备好 / 部分 / 还没有 / 不确定；尺寸与板厚是文本输入，允许写“暂不确定 / 请推荐”。
  - 原来的元件采购、测试要求、附件文件名保留为 Optional；附件仍只发送文件名，不上传文件内容。
  - `site.js` 增加 7 项新必填校验与本地化错误、ARIA invalid、focus 定位；提交前校验失败 **0 次请求**。提交时新增 `Board dimensions`、`Board thickness`、`Surface finish`、`Gerber files` 写入 FormSubmit payload 与班级 message，摘要也能显示；`CLASS_SOURCE = "黄炽林"`、两个原始接口地址未改。
- 新增 `how-*.webp` 图片之外没有引入外部素材；原始素材未改。新 `tools/add_shipping_day2.py`、`tools/add_day2_translations.py` 是本轮可复现的构建辅助脚本；`Day2-提示词.md` 记录实际使用的需求提示词。
- 最终数据：`Celine.html` **6,218,982 字节（约 5.93 MB）**，`Celine-Website.zip` **3,514,772 字节**，每个语言包 **649 条**，单文件 **13 个视图**。README、复盘 Markdown/Word 与预览已同步更新。
- 最终真 Chrome 回归：[previews/site-day2-qa.json](previews/site-day2-qa.json) **93 项通过、0 失败、0 未捕获 JS 异常**。涵盖 Shipping 四块/四语言、Get a Quote 新控件、每个新必填项缺失时错误与阻断、本地/中文错误、双通道 mock 成功 payload 与摘要、9 项导航 × 7 个宽度 × 4 语言、Shipping 手机单列、移动菜单 9 项、13 个多页 smoke、13 个单文件路由与中文 Shipping 单文件路由。测试期间 `fetch` 被 mock，**未发送真实询盘**；没有真实邮件/班级记录写入。

## 重要说明：哪些数据没有编造

1. **认证扫描件**：素材里的 ISO 9001:2008 证书有效期至 2018-06-01，CE/RoHS 是 2014 年、旧公司名/特定测试型号文件。因此没有把这些旧件包装成当前证书，而是创建 Standards 页面解释标准、证书核实项与文档状态。等拿到当前证书后替换即可。
2. **无可信来源的数字未发布**：MOQ、标准交期、24h 无条件 DFM SLA、AQL 0.65、逐型号设备台数、全厂 FPY、月产能、2011 年起步、部门人数、每块板的具体层数/铜厚/阻抗等均未写入。已发布的 98.7% FPY 仅注明为消费电子产品线；AQL 等级按项目确认。
3. **联系方式**：公开页面没有展示电话、街道地址或地图坐标；询盘通过表单邮件发送到用户指定的 3435552427@qq.com。没有编造工程师姓名、WhatsApp 或微信。
4. **客户案例/评价**：没有真实可公开数据，因此没有编造客户名、节省成本、良率提升或证言；现有图片来自提供的实拍素材。
5. **表单**：询盘文字由浏览器提交给 FormSubmit 后转发到 QQ 邮箱，并同时提交到班级系统；附件的文件内容不会上传，只把文件名并入邮件。班级 `source` 按新版说明使用真实姓名 `黄炽林`，不使用数字编号。
6. **业务数据**：45,000 m²、9 条 SMT、4 条 DIP、600+ 团队、60+ 国家、500,000+ 交付及标准/设备名称来自你提供的素材包，正式对外前建议按最新官方口径复核。

## 文件结构

```text
GitHub main（当前线上只有这些文件）
  index.html                 与 Celine.html 相同的单文件整站
  robots.txt / sitemap.xml   只列根 URL 的抓取配置
  .nojekyll / README.md      GitHub Pages 配置与说明

本地工作区
Celine.html                  单文件整站（会上传为线上 index.html）
Celine-Website.zip           多页源码打包（不包含当前线上部署）
site/
  index.html                 首页
  capabilities.html          制造能力
  process.html               制程工艺
  quality.html               质量体系
  industries.html            行业方案
  gallery.html               产品实拍
  about.html                 关于我们
  how-it-works.html          从询盘到出货（纵向图文六步）
  faq.html                   常见问题
  shipping.html              运输与交期（Day 2 新增）
  quote.html                 报价表单（原 contact 内容升级）
  resources.html             资源与下载 + 指南 + FAQ + 术语
  certifications.html        标准与认证说明
  contact.html               旧地址 → quote.html 的兼容跳转
  404.html                   品牌化 404
  robots.txt / sitemap.xml   抓取与站点地图
  downloads/                 4 个可下载 PDF/XLSX
  assets/
    css/site.css             设计系统、模块样式与响应式
    js/i18n.js               译文包（由 source/i18n 生成）
    js/site.js               语言切换、表单、交互
    fonts/                   WOFF2 字符子集字体
    img/                     WebP/PNG 实拍板卡、og-celine.jpg、favicon
source/
  i18n/                      翻译源 JSON
  build-i18n.py              重建 i18n.js
  build-single.py            从 site/ 重新生成单文件 Celine.html
previews/                    桌面/移动端与新增页面预览
seo-audit/                   Claude SEO 初筛报告、豆包建议数据核对、证据 JSON
.dsh/skills/claude-seo/      Claude SEO v3.0.0 项目级 skill（不随 site/ 部署）
```

## 修改翻译 / 添加语言

1. 编辑 `source/i18n/zh-CN.json`、`es.json`、`de.json`；key 对应 `data-i18n` 文本节点或 `data-i18n-attr` 属性。
2. 在 `site/index.html` 的语言 `<select>` 中增加 `<option>`（所有页面共用相同选择器）。
3. 在 `site/assets/js/site.js` 的 `normalizeLang()`、`INTL_LOCALES` 中补语言代码和日期区域设置；若在 JS 内新增 `t("key")`，还要补 `EN_UI` 的英文默认。
4. 执行 `python source/build-i18n.py` 重建 `site/assets/js/i18n.js`，并核对新增语言 key 的覆盖。

## GitHub 凭据

- GitHub 账号：`Celine-clin`
- Token 按用户要求保存在 Windows 用户级环境变量 `GH_TOKEN` 与 `GITHUB_TOKEN` 中；未写入项目文件、压缩包或公开仓库。
- **安全提醒：** 该凭据权限范围很广，并且曾在对话中明文出现。建议部署完成后到 GitHub → Settings → Developer settings → Personal access tokens 撤销并重新生成一个最小权限 Token，再更新用户环境变量。
