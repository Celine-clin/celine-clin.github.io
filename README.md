# Celine 官网（深空光刻 / Dark Fab）

英文默认、可切换语言的 B2B 官网，基于选定风格卡 **B · 深空光刻** 实现。**线上是轻量的多页静态版**：GitHub Pages 根地址直接提供 `site/` 的 28 个 HTML 文件（26 个可切换视图 + 404 错误页 + contact 兼容重定向；`/price` 使用 `price/index.html`），CSS、JS、字体和图片按需加载。`Celine.html` 保留为 26 视图单文件离线备份，不再作为线上入口，避免用户每次先下载整包才看到首页。

## 线上地址

- **正式站点（GitHub Pages）：** https://celine-clin.github.io/
- **GitHub 仓库：** https://github.com/Celine-clin/celine-clin.github.io
- **部署方式：** `main` 分支根目录直接放 `site/` 的静态多页源码（27 个根目录 HTML + `price/index.html`、`assets/`、`downloads/`、`robots.txt`、`sitemap.xml`），另有 `.nojekyll`、项目 `README.md`；GitHub Pages 自动构建，HTTPS 已启用。旧 `?page=` 分享链接由根 `index.html` 最前面的 `hosted-route-shim` 脚本转到对应页面（保留 `lang` 与 `#hash`）；离线单文件在构建时会剥掉这个 shim。

## 立即查看

- 在线访问：https://celine-clin.github.io/ （轻量多页首页；例如 `/shipping.html`、`/quote.html` 或兼容的 `/?page=shipping`、`/?page=quote`）
- **离线单文件备份：** [Celine.html](Celine.html)（约 8.37 MB，双击即可离线打开；26 个页面视图、4 种语言、CSS/JS/字体/图片/下载文件全部内嵌）
- 多页本地预览：在 `site/` 启动静态服务（例如 `python -m http.server 4173 --directory site`），然后访问 `http://127.0.0.1:4173/`；这就是当前线上的同款轻量结构。
- 英文桌面预览：[previews/celine-desktop-hero.png](previews/celine-desktop-hero.png)、[previews/celine-desktop-full.png](previews/celine-desktop-full.png)
- 英文移动端预览：[previews/celine-mobile-hero.png](previews/celine-mobile-hero.png)、[previews/celine-mobile-full.png](previews/celine-mobile-full.png)
- 更多页面预览：[previews/](previews/)
- **2026-12-25 新增预览：** [FAQ 桌面整页](previews/faq-desktop-full.png)、[How It Works 桌面整页（纵向图文版）](previews/how-it-works-desktop-full.png)、[How It Works 桌面首屏含前 3 步](previews/how-it-works-desktop-top.png)、[询价页整页](previews/quote-desktop-full.png)、[导航 Process 索引悬停](previews/nav-process-dropdown.png)、[FAQ 移动整页](previews/faq-mobile-full.png)、[How It Works 移动整页](previews/how-it-works-mobile-full.png)
- **2026-12-25 最终浏览器回归：** [previews/site-v2-qa.json](previews/site-v2-qa.json) 共 **42 项通过、0 失败**（针对最终纵向图文版 How It Works：6 步自上而下、每步标题+一句话+已加载图片、四语言、9 个宽度、图片在单文件内加载、12 个多页页面 smoke test 和 5 个单文件路由）。此前的首版全站 QA 为 98/0，记录在本轮更新时被最终版报告覆盖；本轮测试同样没有发送真实询盘。
- **2026-12-26 Day-2 新增预览：** [Shipping & Delivery 桌面整页](previews/shipping-desktop-full.png)、[Shipping & Delivery 手机整页](previews/shipping-mobile-full.png)、[Get a Quote 桌面整页（新字段）](previews/quote-desktop-full.png)、[Get a Quote 手机整页](previews/quote-mobile-full.png)、[Shipping 下拉索引](previews/nav-shipping-dropdown.png)、[FAQ 新增 Shipping 相关入口](previews/faq-desktop-full.png)
- **2026-12-26 Day-2 浏览器回归：** [previews/site-day2-qa.json](previews/site-day2-qa.json) 共 **93 项通过、0 失败、0 个未捕获异常**。覆盖 Shipping 四块与四语言、9 项导航在 1121–1920 宽度的 4 种语言适配、Get a Quote 8 个指定字段、7 个新必填项逐项阻断、双通道 mock payload（未发送真实询盘）、13 个多页 smoke 与 13 个单文件路由。详见下文 Day-2 更新记录。
- **2026-12-26 线上加载修复验证：** 轻量多页与原单文件离线路由回归 **20 项通过、0 失败**；覆盖 13 个旧 `?page=` 兼容跳转、保留 `lang` + `hash`、旧 `contact` 转 `quote`、未知 page 留在首页、`Celine.html` 不被宿主 shim 重定向。真实 Chrome 冷缓存实测线上最终版：旧 `/?page=shipping` 与 `/?page=quote` 分别跳到 `/shipping.html`、`/quote.html`，约 **1.4 秒**已 parsed/DOM interactive 并读出正确 H1；全部资源约 **24.6–25.3 秒** complete（约435 KB传输，最大是282 KB Noto字体但 `font-display: swap` 不阻塞文字显示）；原单文件 6.2 MB（gzip 4.4 MB）在 40 秒内只下到 0.4–0.9 MB、无法完整打开。
- **2026-12-29 Day-3 最终预览（六行业 v2）：** [Industries We Serve 桌面整页](previews/industries-desktop-full.png)、[手机整页](previews/industries-mobile-full.png)、[Industries 下拉索引](previews/nav-industries-dropdown.png)；六个子页各有 `previews/<slug>-desktop-full.png` 与 `*-mobile-full.png`。最终六张无水印裁切图核对表：[day3-clean-images-check.jpg](previews/day3-clean-images-check.jpg)。
- **2026-12-29 Day-3 最终浏览器回归（六行业 v2）：** [previews/site-day3-qa.json](previews/site-day3-qa.json) 共 **132 项通过、0 失败、0 未捕获异常**。覆盖六卡片/六子页、6张1600×800无水印派生图、四语言、响应式、手机懒加载、hosted-shim 新6路由与旧3路由退休、19个单文件路由等。
- **2026-12-30 Day-4 新增预览：** [Design Guides 桌面首屏](previews/design-guides-desktop-top.png)、[选型指南桌面整页](previews/design-guides-desktop-full.png)、[选型指南手机整页](previews/design-guides-mobile-full.png)、[Blog 桌面整页](previews/blog-desktop-full.png)、[Blog 手机整页](previews/blog-mobile-full.png)、[4层/6层文章桌面整页](previews/blog-four-layer-vs-six-layer-pcb-desktop-full.png)、[原型转量产文章桌面整页](previews/blog-prototype-to-production-handoff-desktop-full.png)、[原型转量产文章手机整页](previews/blog-prototype-to-production-handoff-mobile-full.png)。
- **2026-12-30 Day-4 浏览器回归：** [previews/site-day4-qa.json](previews/site-day4-qa.json) 共 **89 项通过、0 失败、0 未捕获异常**。覆盖长文长度/章节、叠层选择器点击与方向键、8项清单勾选/完成/重置、TOC 点击与滚动进度、Blog 分类筛选、中文全文、23 页面 smoke、hosted-shim 新4路由、23 单文件路由等。
- **2026-12-30 Day-4 首页最终入口预览与回归：** [首页最终 11 卡桌面截图](previews/home-editorial-links-desktop.png)、[手机截图](previews/home-editorial-links-mobile.png)、[previews/site-home-editorial-qa.json](previews/site-home-editorial-qa.json) 共 **17 项通过、0 失败、0 未捕获异常**。首页 11 张卡按顶部导航顺序排列，运输交期 09、选型指南 10、博客 11；真实点击、四语、1024/768/390 宽和离线中文路由均通过。
- **2026-12-30 顶部导航最终预览与回归：** [10 选型指南下拉菜单](previews/nav-guides-dropdown.png)、[手机菜单底部](previews/nav-editorial-mobile-menu.png)、[previews/site-nav-editorial-qa.json](previews/site-nav-editorial-qa.json) 共 **16 项通过、0 失败、0 未捕获异常**。全站 23 个真实页面顶部导航统一为 01–11；两种新下拉、当前页高亮、四语适配、手机菜单与离线选中状态均通过。
- **2026-12-31 最终发布预览与回归：** [首页询盘转化区](previews/home-conversion-desktop.png)、[首页转化区手机](previews/home-conversion-mobile.png)、[/price 报价器](previews/price-calculator-desktop.png)、[中文报价器](previews/price-calculator-zh-desktop.png)、[关于我们下拉](previews/nav-about-dropdown-final.png)、[AI 聊天](previews/ai-chat-desktop.png)、[隐私政策](previews/privacy-desktop.png)、[中文隐私政策](previews/privacy-zh-desktop.png)、[中文 404](previews/404-zh-desktop.png)、[previews/final-2026-12-31-qa.json](previews/final-2026-12-31-qa.json) 共 **39 项通过、0 失败、0 未捕获异常**。后续补齐 Legal/404、报价器四语与顶部导航字号后，追加 [legal-i18n-qa.json](previews/legal-i18n-qa.json) **16/0**、[quick-price-label-i18n-qa.json](previews/quick-price-label-i18n-qa.json) **12/0**、[price-i18n-qa.json](previews/price-i18n-qa.json) **11/0**（含 27 页中文审计）。
- 当前线上同版源码压缩包：[Celine-Website.zip](Celine-Website.zip)
- Claude SEO 初筛报告：[seo-audit/CLAUDE-SEO-AUDIT.md](seo-audit/CLAUDE-SEO-AUDIT.md)、[部署后修复记录](seo-audit/POST-FIX-NOTES.md)；豆包建议数据核对：[seo-audit/DOUBAO-DATA-REVIEW.md](seo-audit/DOUBAO-DATA-REVIEW.md)

## 26 个页面视图与多页源码

| 页面视图 | `site/` 源码文件 | 内容 |
|---|---|---|
| 首页 | `index.html` | Hero、规模数据、新询盘转化区（Quick Price Calculator 主 CTA、六步交付链、单一 FAQ 弱链接）、报价 3 步流程、6 块实拍板墙、CTA、规格速查与下载入口 |
| 01 制造能力 | `capabilities.html` | PCB/PCBA 能力与服务、PCB 制造能力表、SMT 能力表、设备平台表、四种表面处理对比 |
| 02 制程工艺 | `process.html` | 五阶段可交互制程 Tabs、输入/输出/责任岗位表、送件前准备清单、三类被质量门拦截的问题 |
| 03 质量体系 | `quality.html` | 质量指标、六道质量门、检测矩阵（平台/检测项/频率来源）、8D/CAPA 四步、报告数据适用范围 |
| 04 行业总页 Industries We Serve | `industries.html` | 大标题 Industries We Serve；6 张用户图片裁切卡片（Telecommunication equipment / Industrial automation & control / Medical electronics / IoT electronics / Consumer electronics / Automotive electronics）+ 4 项制造服务 + 6 行行业对比表；底部 Get a Quote |
| 04.1 Telecommunication Equipment PCB | `telecommunication-equipment-pcb.html` | 通信塔示意场景（去水印）+ 三段：用什么板 / 最在意什么 / Celine 能做什么；底部 Get a Quote |
| 04.2 Industrial Automation & Control PCB | `industrial-automation-control-pcb.html` | 自动化工厂示意场景 + PLC/I-O、驱动器、运动控制、网关；底部 Get a Quote |
| 04.3 Medical Electronics PCB | `medical-electronics-pcb.html` | 临床监护示意场景 + 低噪声模拟前端、可靠性、可追溯性；底部 Get a Quote |
| 04.4 IoT Electronics PCB | `iot-electronics-pcb.html` | 工业 IoT 网关示意场景 + 无线节点、网关、边缘终端、功耗与紧凑布局；底部 Get a Quote |
| 04.5 Consumer Electronics PCB | `consumer-electronics-pcb.html` | 互联家居示意场景 + 智能家居、音视频、可穿戴与消费电子；底部 Get a Quote |
| 04.6 Automotive Electronics PCB | `automotive-electronics-pcb.html` | EV 充电示意场景 + BMS、车载充电、电机控制、ADAS 与汽车电子；底部 Get a Quote |
| 05 产品实拍 | `gallery.html` | 12 块真实板卡、分类筛选、灯箱、板卡工艺说明与参数确认提示 |
| 06 关于我们 | `about.html` | 公司故事、工厂实拍、四个价值观、四段里程碑、客户验厂邀约 |
| 从询盘到出货（关于我们下拉） | `how-it-works.html` | 六步客户旅程：询盘、报价、打样、确认、生产、出货；纵向时间线；首屏新增显眼的 Quick Price Calculator 按钮 → `/price/`；底部 Get a Quote |
| 08 常见问题 | `faq.html` | 一行大标题 Frequently Asked Questions、四组共 8 条常显问答、Contact us 按钮、底部「继续探索」主题索引；移动端自动排成单列 |
| 09 运输与交期 | `shipping.html` | Shipping & Delivery 大标题；Packaging、Lead time、Freight & trade terms（EXW/FOB）、How to track 四块；强调最终以报价单为准 |
| Resources | `resources.html` | 4 个真实可下载资源、5 篇工程指南、5 条 FAQ、HDI / ENIG / AOI / ICT / DIP 术语表 |
| Standards & Certifications | `certifications.html` | 六项标准解读、需要核实的证书范围、对素材中历史扫描件的诚实说明 |
| Get a Quote | `quote.html` | 一页式报价表单：数量、层数、板卡尺寸、板厚、表面处理、目标交期、Gerber 文件状态、邮箱为必填；另保留项目类型、元件采购、测试、附件名、摘要与双通道提交 |
| Design Guides | `design-guides.html` | 大标题 Design Guides + 1 篇长文（H2/H3 五章节，约1380词）+ 左侧目录/阅读进度 + 交互式叠层选择器 + 8项本地预检清单 + 文末 Send inquiry |
| Blog | `blog.html` | 大标题 Blog；两篇文章卡（标题+日期+一句摘要+配图）+ 分类筛选 + 三个写作主题 + Design Guides 导流 + Send inquiry |
| Blog · 4层还是6层 | `blog-four-layer-vs-six-layer-pcb.html` | 日期 2026-12-23；5个带小标题章节，约1015词；目录、进度条、末尾 Send inquiry |
| Blog · 原型转量产 | `blog-prototype-to-production-handoff.html` | 日期 2026-12-30；5个带小标题章节，约986词；目录、进度条、末尾 Send inquiry |
| Privacy Policy | `privacy.html` | 独立隐私政策页：收集什么、用途、共享、保留与安全、权利、联系方式；页脚版权行互链 |
| Terms of Service | `terms.html` | 独立服务条款页：网站使用、报价/订单、付款、交期、验收与售后、知识产权、责任、联系方式 |
| Quick Price Calculator | `price/index.html` | 独立 `/price` 路由；左侧参数选择，右侧实时参考总价与预估交期；参数可回填原询盘表单；英文默认，中文/西语/德语完整 UI 与动态摘要 |
| 404 | `404.html` | 无导航入口的错误页；大标题 Page not found、一句说明、唯一 Back to Home 按钮；含全站页脚/合规链接 |

补充：

- 线上规范地址是独立页面：共 26 个主要视图（包含新增 `/privacy.html`、`/terms.html`、`/price/`），`/price` 由 `price/index.html` 提供；旧链接 `/?page=shipping` 等会在解析 CSS 前转到对应页面，新页面也可用 `/?page=privacy`、`/?page=terms`、`/?page=price` 兼容地址。离线 `Celine.html` 内仍用 `?page=` 切换视图（26 个）。
- 主导航会高亮当前 `.html` 页面；多语言是客户端切换，语言参数由站内链接和 `localStorage` 携带，不另生成语言 URL。
- `404.html` 随轻量线上版一起部署，GitHub Pages 会在无效路径返回它；`sitemap.xml` 列出 26 个可索引页面，`robots.txt` 指向该 sitemap。

## 全站通用模块

- **规格速查条**位于每页页脚前：2–32 层、HDI 3/3 mil、0.3 mm、80,000 CPH、6+ 种表面处理、SMT 线 100% AOI，并标注“以 DFM/报价确认为准”。
- **导航页面索引（2026-12-31 最终版）**：桌面端主导航固定为 6 项（Capabilities、Process、Quality、Industries、Gallery、About）；其它内容并入 About 下拉：Our story、Milestones、Visit the factory、Quick Price Calculator、How It Works、FAQ、Shipping、Design Guides、Blog。前五项导航各有原页面章节索引，About 用 9 项综合索引；桌面悬停/键盘聚焦展开「PAGE INDEX」深色玻璃面板，≤1120px 手机菜单中 About 子项以缩进列表展开，可滚动访问全部 9 项。内容随语言切换。
- **下载区入口**在每个页面都可到达：Capability Statement PDF、DFM Checklist PDF、BOM Template XLSX、Standards & Compliance Overview PDF，位于 `site/downloads/`。
- **参考资料**在 `resources.html`：FAQ、术语、工程指南；没有为 SERP 富结果添加已过时的 FAQPage。
- **报价流程**：首页展示“提交文件 → DFM 评审 → 报价”。询价表单提交后会同时通过 FormSubmit 发送到 **3435552427@qq.com**、并提交到班级统一询盘系统；附件的文件内容不会上传，只有文件名会作为文字随邮件发出。

## 离线单文件版（Celine.html；线上使用轻量多页）

- 由 `source/build-single.py` 从当前 `site/` 的 26 个页面生成（含 `/price`、Privacy、Terms），当前 **8,795,132 字节**。它用于下载后离线打开；GitHub Pages 根 `index.html` 现在是 `site/index.html`（约 38 KB），不再上传这个大型单文件。构建会自动移除只给宿主用的 `hosted-route-shim`，所以离线版仍能在同一文件里切视图；六个行业子页路由会让主导航 Industries 保持高亮，How It Works / FAQ / Shipping / Design Guides / Blog 与两篇文章通过 About 父级映射保持高亮，`/price` 也可在离线时由首页 CTA 与导航切入。
- 所有页面位于同一个 HTML 内：顶部导航、页脚按钮、首页入口和 CTA 使用 `?page=capabilities` / `?page=how-it-works` / `?page=faq` 等内部查询参数切换视图；只需要这一个文件，不需要旁边的资源文件夹。
- 原页面里的 `#quality` 等旧锚点也会转发到对应的单文件视图；语言链接写成 `?page=process&lang=es` 这样的自包含地址。
- CSS、JS、i18n 译文、4 个 WOFF2 字体、所有 WebP/PNG/SVG 图片、4 个 PDF/XLSX 下载文件均以 data URI 内嵌；离线打开时不会请求任何外部主机，线上也不需要旁边任何资源目录。
- 表单、附件文件名摘要、语言切换、移动菜单、制程 Tabs、案例筛选和灯箱、FAQ 仍可交互。浏览器需要启用 JavaScript。
- 重新生成离线版：在当前目录执行 `python source/build-single.py`；线上更新则直接发布 `site/` 源码（不是发布 `Celine.html`）。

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

## SEO / 分享（轻量多页线上结构）

- 每个 `.html` 页面保留自己的 canonical、`index, follow`、Open Graph（含 1200×630 分享图）与 Twitter Card；旧 `?page=` 链接跳到规范 `.html` 后使用对应页面的 metadata。
- 首页有 Organization + WebSite JSON-LD，其余页面有各页 BreadcrumbList；Design Guides 加 TechArticle，Blog 加 Blog，两篇文章加 BlogPosting 结构化数据；Privacy、Terms、`/price` 各加 BreadcrumbList；404 为 `noindex, follow`。`robots.txt` 指向 `sitemap.xml`，sitemap 列 26 个线上 URL（不含 404）。
- 首页首屏板卡图已从 467KB PNG 换成 73.6KB WebP，并保留原 PNG 源文件。
- 多语言仍是客户端切换，没有独立语言 URL/hreflang；26 个视图各有独立 URL/canonical（离线单文件除外）。Day-4 新长文有完整中文版；最终版 zh-CN **1114 keys**、es/de 各 **935 keys**。Español/Deutsch 的 Day-4 长文正文仍采用 inline English fallback；`/price`、Privacy Policy、Terms of Service 与 404 的静态正文和动态价格摘要/交期均有完整中/西/德译文。

## 语言与交互

- 英文为默认语言，右上角语言选择器支持 English / 简体中文 / Español / Deutsch；zh-CN **1114条**，es/de 各 **935条**（导航与报价器标题显示为“快速报价器/Calculadora de precios/Schnellpreisrechner”，价格面板/动态摘要/交期/错误提示、法律页与 404 均四语；Day-4 长文正文在 es/de 回退英文）。六行业及此前所有页面四语完整。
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
- Day-2 完成时数据（历史；Day-3 新最终值见下节）：离线 `Celine.html` **6,218,982 字节（约 5.93 MB）**，`Celine-Website.zip` **3,515,158 字节**，每个语言包 **649 条**，当时单文件/线上均 **13 个页面视图**。README、复盘 Markdown/Word 与预览已同步更新。
- 最终真 Chrome 回归：[previews/site-day2-qa.json](previews/site-day2-qa.json) **93 项通过、0 失败、0 未捕获 JS 异常**。涵盖 Shipping 四块/四语言、Get a Quote 新控件、每个新必填项缺失时错误与阻断、本地/中文错误、双通道 mock 成功 payload 与摘要、9 项导航 × 7 个宽度 × 4 语言、Shipping 手机单列、移动菜单 9 项、13 个多页 smoke、13 个单文件路由与中文 Shipping 单文件路由。测试期间 `fetch` 被 mock，**未发送真实询盘**；没有真实邮件/班级记录写入。

## 2026-12-26 线上加载故障处理：从 6.2 MB 单文件切换到轻量多页

- 用户反馈“打不开网址”。实测不是链接拼错或部署缺失：`celine-clin.github.io` DNS 正常（GitHub Pages 四个 A 记录），`/?page=shipping`、`/?page=quote` 均 HTTP **200**、文件长度 6,218,982；但完整下载 40 秒只收到约 0.4–0.9 MB，`curl` 退出28（超时），浏览器 gzip 压缩后仍有 **4,404,954 字节**，同样 20 秒只到 469 KB。典型原因是首屏必须等整站单文件（所有页面图片、字体、下载文件与脚本都内嵌）下完；全站 HTML 才能渲染。
- 解决：线上改为 `site/` 的 **轻量多页静态版**，根目录放 13 个 HTML + `assets/` + `downloads/`。首页只加载自己的 HTML/CSS/JS/i18n/所需字体，其他页面图片不阻塞；子页面同理。先在 GitHub Pages `/site/` 子目录实测：Shipping HTML gzip 约 7.5 KB <1秒，CSS 26 KB <1.5秒，JS约 10 KB <1秒，i18n 75 KB <1.5秒；Chrome 冷缓存约1秒已解析 HTML 并读出 H1，全部资源约11.7秒 complete（435,761字节传输）。切换根目录后最终实测稍慢：**约1.4秒** HTML 已 parsed并读出 H1，约24.6–25.3秒全部资源complete，435KB传输，主因是282KB NotoSansSC 字体但 `font-display: swap` 不阻塞显示。相比原单文件分钟级/超时已能正常显示并操作。
- 具体切换（commit 记录见复盘，不在 README 写不可变 hash）：根 `index.html` 改为 `site/index.html` 并加早执行的 `hosted-route-shim`：`/?page=shipping` → `/shipping.html`，保留 `lang` 与 `#hash`；`?page=contact` → `/quote.html`；未知 page 留首页；根 `/` 正常首页。规范 URL 变为 `/shipping.html`、`/quote.html` 等 `.html` 页面；已发出去的旧 `?page=` 链接继续可用。GitHub Pages 根 `sitemap.xml` 用多页版列 13 个 URL，`robots.txt` 指向它，`404.html` 也上线。
- `source/build-single.py` 新增断言：从 `site/index.html` 构建离线 `Celine.html` 时自动剥掉 `hosted-route-shim`（否则离线打开 `Celine.html?page=shipping` 会错误跳去不存在的 `shipping.html`）。离线单文件仍为6,218,982字节、13视图；只保留作离线备份，不再部署为线上根。`Celine-Website.zip` 重打为3,515,158字节（包含 shim），仍只是源码压缩包。
- 加载修复回归：轻量多页与离线路由 **20 passed / 0 failed**，覆盖 home、12个旧 query 各自落到正确 `.html`、chunk title/H1非空、中文报价 `lang` 保留、Shipping `lang=de#shipping-freight` 保留、contact→quote、未知 page、离线 Celine 不被重定向并仍能显示 Shipping(zh) 与 Quote。原 Day-2 功能 93/0 的截图、表单与四语结果继续有效（同一套 site HTML/JS/CSS，仅部署结构变了）。

## 2026-12-29 · Day 3 v1（历史，已被同日六行业 v2 取代）：Industries We Serve + 3 个行业子页

- 读了 `https://sxd25-xunpan.pages.dev/homework/day-3` 并访问 MCL、Twisted Traces、AtlasPCB 的 Industries/Industrial 示例作为结构参考。写出 [`Day3-提示词.md`](Day3-提示词.md) 后才实施；文案原创，没有照搬参考网站的客户名、数字或认证承诺。
- **数量冲突的处理：** 作业原文既写“1 个总页 + 2 个行业子页”，又写“3–6 张卡片，每张卡片点进去就是这个行业的子页”。为不让任何卡片成为死链接，实际交付 **1 个总页 + 3 个子页**（比 2 个子页多 1 个，最少程度满足卡片规则）。最终向用户明确说明，可删掉第三张及其页面回到 2 个子页。
- 重写 `site/industries.html` 为 **Industries We Serve**：
  - Hero 大标题 `Industries We Serve`、说明与面包屑；下面是 3 张整卡可点击的深色玻璃 `.industry-showcase-card`：**Industrial Control / Telecom & IoT / Consumer Electronics & Audio**，每张有真实板卡大图、行业名、一句话描述、编号和 Explore 箭头，三个链接分别为 `industrial-control-pcb.html`、`telecom-iot-pcb.html`、`consumer-electronics-audio-pcb.html`。
  - 旧的六行业文字板块（含 IATF/ISO13485 等表述）从页面移除；全站 Industries 下拉索引从 6 个旧锚点更新为 3 个真实子页（04 / 03），旧 `industries.html#industry-*` 链接不再出现在页面里。页脚 Explore 的 Industries 保留。
  - 底部 `Not sure which route fits?` CTA + Get a Quote。旧 `/?page=industries` 继续由 hosted shim 跳转。
- **三个行业子页**均以同一套行业档案布局：H1 + 一句定位 hero → 真实板卡主图 + 图注 → 恰好 3 张深色资料卡（01 What boards are used here? / 02 What the industry cares about / 03 What Celine can do）→ 底部唯一的 `Get a Quote` 主按钮到 `quote.html`。桌面 3 列 + 图片右侧图注；≤1120px 图注移到图下、三段单列；≤700px 更紧凑。
  - `industrial-control-pcb.html`：H1 **Industrial Control PCB**；素材 `industry-industrial.webp`（蓝 INTERRA 工业母板实拍）；内容涵盖 PLC/I/O、电机及伺服驱动、工业网关，散热/电流/振动/长寿命/版本记录，DFM、2–32 层、HDI、重铜、高 Tg、阻抗、AOI/X-ray/ICT/FCT、三防漆/整机组装等已发布能力。
  - `telecom-iot-pcb.html`：H1 **Telecom & IoT PCB**；素材 `industry-telecom-iot.webp`（绿色 GSM-A6 × STM32 IoT 通信板实拍）；内容涵盖蜂窝/无线终端、网关、RF 前端、天线阵列、传感器节点，信号完整性/阻抗/插损/混合噪声，以及 HDI 3/3 mil、Rogers/PTFE、高 Tg、±5% 阻抗与 TDR、AOI/X-ray/ICT/FCT。
  - `consumer-electronics-audio-pcb.html`：H1 **Consumer Electronics & Audio PCB**；素材 `industry-consumer-electronics.webp`（红色 StarHub SH2 智能家居中枢板实拍）；内容涵盖智能家居、音频功放、可穿戴、混合 SMT/DIP、散热/EMI/小型化/良率/NPI，以及紧凑高密度、细间距 SMT、AOI/X-ray/FCT、元件采购、测试、整机组装、三防漆选项。
  - 每个子页都是自己独立的 title/description/canonical/OG/Twitter/BreadcrumbList，`body data-page` 为文件名 slug，meta 译文键 `meta.<slug>.title/desc` 已补齐；页面底部的能力均注明最终以 DFM/报价确认为准，没有新增未经素材支持的客户名或数值。
- **四个语言**：新增主站及3个子页所有文案（卡片、三段、图注、通用标题、CTA、meta）共44个公开键＋6个 meta 键/语言；每个语言包**699条**（649→699），`i18n.js` 约258.3 KB，`[data-i18n]` 缺失0。中文 H1 为“工业控制 PCB / 通信与物联网 PCB / 消费电子与音频 PCB”；西/德也对应翻译。
- **图片说明（真实透明）**：尝试调用豆包 Seedream 生成行业场景时，工具返回 `AccountOverdueError`（账户仍欠费）无法生成。按作业“有图就配图；没有就不放”，没有伪造 AI 图或挪用外部图：从现有真实素材 `work-interra.webp`、`work-iot.webp`、`work-starhub.webp` 裁切重压出3张 **1200×750** 的专用高清图 `industry-industrial.webp`、`industry-telecom-iot.webp`、`industry-consumer-electronics.webp`，原素材保留，页内明确写“Real board from the gallery”。最终回复会如实告知未能 AI 生图。
- 工程更新：`site/index.html` hosted-route-shim 增加3个新 `?page=industrial-control-pcb` / `telecom-iot-pcb` / `consumer-electronics-audio-pcb`；`source/build-single.py` PAGES/ROUTES 从13→**16**、注释/空文件版本更新、路由为三个子页保持 Industries 父项高亮、仍剥离 shim；`site/sitemap.xml` 加3 URL并更新总页 lastmod。新 `tools/add_day3_industries.py`、`tools/add_day3_translations.py` 可复现。
- 最终数据（Day3）：离线 `Celine.html` **7,896,632 字节（约7.53MB）**、`Celine-Website.zip` **4,152,361 字节**、`site/assets/css/site.css` 152,436字节；线上仍为轻量多页（16 HTML），未把离线大包放回根。
- 最终 Chrome 回归：[previews/site-day3-qa.json](previews/site-day3-qa.json) **85 passed / 0 failed / 0 未捕获异常**。验证总页H1、3卡片顺序/整卡链接、3张图 naturalWidth=1200×750/alt、名称与单句、旧六卡不存在、CTA；3子页 H1、恰好3段及顺序/正文长度>280、1个底部Get a Quote、图片1200×750、父项高亮/面包屑；4语言12页文案/标题/meta无缺失；总页与子页在1920/1440/1120/900/700/390响应式与移动懒加载后图片；全16页导航3链接无旧锚点、Day2 Shipping/Quote/How回归；3个新hosted-shim保留lang/hash；离线16路由、总页/子页图片与active父项；0 JS错误。
- Day3 预览：`industries-desktop-top.png`、`industries-desktop-full.png`（1440×2529）、`industries-mobile-full.png`（390×3936）、`nav-industries-dropdown.png`，以及三子页各自的 `*-desktop-full.png` / `*-mobile-full.png`。都在 `previews/`。

## 2026-12-29 · Day 3 v2（最终）：六行业 + 六子页 + 用户图片去水印裁切

- 用户随后上传 6 张 2560×1440 即梦 AI 图，并要求改用六个行业名、做对应行业子页：“最后给我前两个子页链接就好”，同时要求清除图片水印，清不了就裁掉，不出现水印；还要求总页内容再丰富，参考 `https://www.kkpcba.com/industries/`。读取了 KKPCB 实际 HTML：其结构是六行业卡片（Telecommunication equipment / Industrial automation & control / Medical electronics / IoT electronics / Consumer electronics / Automotive electronics）+ 服务能力块（PCB design / manufacturing / component sourcing / assembly）+ FAQ。我们只借鉴信息层次，不抄其40层/100层、设备台数、客户、认证或“Since 2010”等具体数据。
- **最终总页 `site/industries.html`**（H1 仍 `Industries We Serve`）：
  - 六张 `.industry-showcase-card`，顺序与用户给的一致，**整卡均为真实链接**到六个独立子页：`telecommunication-equipment-pcb.html`、`industrial-automation-control-pcb.html`、`medical-electronics-pcb.html`、`iot-electronics-pcb.html`、`consumer-electronics-pcb.html`、`automotive-electronics-pcb.html`。卡片含图片、编号01–06、kicker、行业名、一句描述、3个典型应用/板卡标签、Explore链接与箭头。
  - 新增 **“One manufacturing chain. Four ways we help.”** 服务区：4张服务卡——DFM & engineering review、PCB fabrication、Component sourcing & assembly、Testing & box build；内容来自网站已发布能力，说明从裸板到一站式组装/测试的范围。
  - 新增 **“Same process discipline. Different priorities.”** 行业速览表：六行 × 行业名（可点子页）/ Typical boards / What we examine first；如通信看阻抗/插损/高频叠层/热/EMI，工控看电流热路径/隔离/振动/长寿命，医疗看低噪声前端/可靠性/追溯/变更，IoT看天线净空/功耗/紧凑混合信号，消费看细间距/热/EMI/BOM/NPI，汽车看热循环/振动/大电流/追溯文档。表在 `.table-scroll` 内小屏横向滚动不产生整页溢出。
  - 原 v1三张卡、三子页、两个旧派生图片均被删除；全站19页 Industries 下拉从3链接更新为6条真实子页（04/06），无旧 `industrial-control-pcb.html` / `telecom-iot-pcb.html` / `consumer-electronics-audio-pcb.html` 链接。旧 hosted-shim 三条旧路由已移除（会落回首页），新增六个兼容 `?page=`。
- **六子页均为独立三卷档案**：H1 `Telecommunication Equipment PCB` / `Industrial Automation & Control PCB` / `Medical Electronics PCB` / `IoT Electronics PCB` / `Consumer Electronics PCB` / `Automotive Electronics PCB`；每页一段定位、1张宽幅场景图+`ILLUSTRATIVE INDUSTRY SCENE`图注、恰好3段（What boards are used here? / What the industry cares about / What Celine can do）、3个标签、底部唯一 Get a Quote→quote.html。文案分别覆盖：通信（基站RF、交换路由、光/回传、SI/阻抗/插损/EMI）；工控（PLC/I/O、伺服/运动、HMI、网关、隔离/热/振动/生命周期）；医疗（监护、诊断、影像/治疗、低噪声模拟、可靠性/追溯/变更，并明确按器械风险等级先确认适用标准与文档，不空称认证）；IoT（传感节点、无线网关、智能仪表、边缘终端、天线净空/功耗/紧凑混合信号）；消费（智能家居、音视频、可穿戴、家电、细间距/热/EMI/BOM/NPI到量产）；汽车（BMS、车载充电、充电设备、电驱/逆变、ADAS、车身模块、热循环/振动/高电流/追溯和PPAP-IMDS文档预期）。只引用官网已发布能力，最终以DFM/报价确认。
- **水印处理（按用户允许的裁剪方式，最终图无水印）**：原图保存 `source/day3-user-images/*.jpg`（6张2560×1440，只读备份）。实测顶部「AI生成」白框在 y≈35–130，右下「即梦AI」logo在 y≈1258–1400；用 Pillow 对每张**裁掉顶部140px和底部190px**（保留 y=140..1250，共2560×1110），再 LANCZOS 输出 **1600×800 WebP(q82)**。顶部与右下两处水印带都完全在裁切框外，原图角标未进入成品。新图：`industry-telecom-equipment.webp`（92,018B）、`industry-industrial-automation.webp`（122,502B）、`industry-medical-electronics.webp`（65,592B）、`industry-iot-electronics.webp`（98,122B）、`industry-consumer-electronics.webp`（41,648B，替换旧同类名图）、`industry-automotive-electronics.webp`（42,604B）。人工核对表 [previews/day3-clean-images-check.jpg](previews/day3-clean-images-check.jpg) 六张均看不到任何水印。因图是用户提供的AI行业示意场景，不冒充真实客户/板卡照片，页内统一写“Illustrative industry scene / 示意性行业场景”，替代 v1 的“Real board from gallery”。
- **翻译与构建**：新增/更新三语言 `industries.card.{telecom,industrial,medical,iot,consumer,automotive}.{kicker,name,desc,tag1..3}`、`industries.support.*`11键、`industries.matrix.*`24键、六子页 title/shortTitle/lead/caption/s1–s3、`industry.detail.sceneLabel`、六个新meta；每语言 **699→792 keys**，`i18n.js` 303,579B（296.5KB），缺失0。`source/build-single.py` PAGES/ROUTES 16→**19**、六子页父级高亮映射、注释/DOCTYPE19 views；hosted shim六条新路由；sitemap删旧3 URL加新6共19 URL；`Celine.html` **7,577,031字节（约7.23MB）**，仍不含宿主shim；`site/`69文件≈4,956,691字节；`Celine-Website.zip` **4,037,744字节**；CSS 156,207B。不要把 AI图片或用户原图上传外站；本机已用到的 OpenCV 只作调研/未用于最终，临时 `.pydeps` 清理。
- **最终验证**：[previews/site-day3-qa.json](previews/site-day3-qa.json) **132 passed /0 failed /0 uncaught**。校验：19个真实 HTML（+404/contact）；旧3 slug/图片不存在，生产 HTML无旧行业链接；总页H1、六卡顺序/名称/链接/单句/3标签、6张1600×800加载+alt、4服务卡、矩阵6行×3格且行业链接；hover索引6条；六子页H1/3段/长文>280/图1600×800/图注Illustrative/唯一Get a Quote/父项高亮/面包屑；四语言总页+六子页28项（H1、名称、服务/矩阵、shortTitle、三标题、meta title、data-i18n无缺失）；总页6档宽度行数(w≥1121=2行×3列，1120/900=3行×2列，700/390=6行×1列)及手机滚动6图均加载；六子页5档宽度全部无溢出、桌面3列+侧图注、≤1120三段竖排+图注下移；19源页smoke/Day2回归；6个新hosted-shim保留lang/hash、3个旧route落首页；离线19路由、总页6图/子页单图1600×800、active industries、旧route落home；0 JS错误。
- 最终截图（全部重拍，不带旧图/旧页）：`industries-desktop-top.png`1440×1000、`industries-desktop-full.png`1440×4350、`industries-mobile-full.png`390×7374、`nav-industries-dropdown.png`；六个子页各有 `<slug>-desktop-full.png` 约1440×2699–2765 与 `<slug>-mobile-full.png` 约390×3986–4116。人工看总页桌面/移动和 Telecommunication、Industrial Automation 两个重点子页完整截图，卡片/图片/矩阵完整，无横向溢出，无水印；其余四页同模板自动校验。
- 最终回复将**只给前两个子页链接**（Telecommunication equipment、Industrial automation & control）加总页/Prompt可用入口，不在正文罗列其余4个子页链接；用户已明确“前两个子页链接就好”。最终部署 commit、Pages build 与线上 HTTP核对以复盘第十三节和 GitHub main 实际记录为准。

## 2026-12-30 · Day 4：Design Guides + Blog + 两篇长文

- 读了 Day-4 作业和五个参考页/栏：Sierra Circuits `protoexpress.com/pcb-design-guides/`（教育指南库里按主题分册、每册列出章节/页数/阅读时间）、Altium `altium.com/pcb-design`（系统化的 PCB 设计流程知识中心）、PCBWay `/blog/`（分类 + 作者 + 日期 + 浏览 + 摘要列表）、AdvancedPCB `/resources/blog/`（编辑精选 + 最新文章列表）、NextPCB `/blog`（主题/标签/搜索式内容列表）。只借鉴知识中心与 editorial list 的结构，不搬其数据、客户、认证或作者。自己的 [`Day4-提示词.md`](Day4-提示词.md) 记录实际设计。
- **页面1 `design-guides.html`（H1 Design Guides）**：大标题下直接放一篇原创深度指南《How to Choose a 4-Layer PCB Stackup and Ship a Cleaner Prototype》约1380词。文章 H2 + 五个带编号与 H3 小标题的章节：① Start with the job the board has to do（先明确板卡任务）② Build the stackup from the inside out（对称叠层、参考平面、板厂确认）③ Route with the return current（回流路径、过孔换层、DRC规则）④ Choose materials and finishes as one system（FR-4/高Tg、铜重、Dk/Df、ENIG/HASL/OSP等）⑤ Release a prototype package that can be checked（Gerber/钻孔/BOM/贴片数据/测试）。每节≥2段；开头有6条要点摘要、作者/更新时间/阅读时间、站内现有板卡照片和图注、相关 DFM PDF 下载；末尾唯一 **Send inquiry** 主按钮→quote.html。
- **设计感+互动**：指南/文章有左边粘性目录 `.article-toc`（≤1120变横向滚动）、顶部阅读进度条 `.reading-progress`、滚动时高亮当前章节、点击平滑滚到节标题；文章内部有 **Interactive · Stackup Starter** 三选项 tabs（Balanced digital / Impedance-controlled / Power & thermal），可用鼠标点击或 ←/→/Home/End，切换推荐文字面板；有4层示意图（L1 Signal/Components / L2 Continuous ground / L3 Power plane / L4 Signal/Components）。另有 **Interactive · Pre-flight Checklist**：8个可勾选项、0/8计数、勾满后显示完成提示、Reset 按钮；全部为本地原生 checkbox/JS，不上传不存储。文末还有 “More from the Journal” 和 DFM checklist 链接。
- **页面2 `blog.html`（H1 Blog）**：两篇带真实站内配图的可筛选文章卡（整卡含标题、日期、阅读时间、一摘要、Read article）：`4-Layer or 6-Layer PCB? A Practical Decision Guide`（2026-12-23，Design strategy，约1015词），`From Prototype to Production: The PCB Handoff Checklist That Prevents Rework`（2026-12-30，Prototype & production，约986词）。页首有编辑式大标题与导语，下面 `All notes 2 / Design strategy 1 / Prototype & production 1` 分类按钮，实际过滤两卡并更新显示数量和 aria-pressed；随后是 Three questions behind every build 三个写作主题卡、Start with the Guide 导流卡、最后 Send inquiry CTA。全部用英文默认，关键按钮/标题/摘要与全文中文都有（见下）。
- **两篇文章**：`blog-four-layer-vs-six-layer-pcb.html` / `blog-prototype-to-production-handoff.html` 各有独立 hero H1、语义 `<time datetime>` 日期、作者 Celine Engineering、约7/8分钟、站内板卡或 AOI 图。每篇5个带编号 H2 小标题的章节（正文≥2段/节），文末唯一 Send inquiry→quote.html，另有回 Blog 与下一篇/另一篇的文本链接。文章1 先约束→四层擅长→六层何时值得→成本风险→扇出前决定；文章2 原型→量产约定→冻结同一版本→BOM/采购→定义验收测试→每次变化可追溯。所有技术陈述为一般工程实践、不宣称保证成功；没有编造客户、业绩、固定节省、认证、价格。现有四张站内照片（work-interra、work-ti-black、factory-aoi）复用，无需用户再生成新图；新增纯 CSS/SVG 叠层图与所有界面图标。
- **SEO/数据**：Guide 用 TechArticle、Blog 用 Blog、两文用 BlogPosting 加 Breadcrumb 的 `@graph` JSON-LD、各自 canonical/OG/Twitter/meta；所有页脚（23真实页）More 加 Design Guides 与 Blog。初版 homepage / top nav 不变（当时9集群），后续按用户反馈完成最终返工：首页 Explore Celine 为11张卡，顶部导航在 09 运输交期后增加 10 选型指南 / 11 博客及各自下拉菜单，详见下节。hosted-route-shim新增4路由（`?page=design-guides`、`blog`、两篇slug，保留lang/hash），旧页不受影响；sitemap23 URL。`build-single.py` PAGES/ROUTES 19→**23**，DOCTYPE23 views；新页面无锚点伪装成单页，离线路由正常。
- **翻译范围透明**：Day-4四页英文原文约3,600词；初版已完整人工翻译 **zh-CN 全177个新增/更新键**（当时中文合计973 keys）。最终返工时中文增3键（首页 guides / blog / shipping 卡文案）共 **976 keys**；本语所有标题/正文/摘要/按钮/清单/错误说明/ARIA可读文本均中文。Español/Deutsch 原有792条，最终返工时各增5键（`nav.designGuides`、`nav.blog` 与3个首页卡文案）至 **797 keys**；但 Day-4 四篇/页中正文相关 **172键仍在 es/de 暂用 inline English fallback**（`applyLanguage` 无译文时展示原文，不会露出键名），所以这两语的指南/博客正文与部分新下拉条目目前是英文。不是内容缺失/不显示，但不同于此前页面的四语覆盖；README/复盘如实记录，若后续要三语长文需补 es/de 这172条。
- **返工后最终数据**：离线 `Celine.html` **8,644,670 bytes（约8.24MB）**；`Celine-Website.zip` **4,097,575 bytes**；`site/` **73 files ≈5,231,908 bytes**；`site/assets/css/site.css` 180,140 bytes；`i18n.js` 331,121 bytes。线上仍是轻量多页，新增长文页首屏只加载自己的 HTML/CSS/JS/i18n/图片，不增加其他页面首屏大包。
- **最终验证**：[previews/site-day4-qa.json](previews/site-day4-qa.json) **89 passed /0 failed /0 uncaught JS**，真实Chrome，使用workspace-write升级后的Chrome临时profile启动（普通sandbox中Chrome crashpad被拒绝，申请一次更宽权限后QA正常运行；非站点问题）。测试：Design Guides H1 Design Guides、文章H2+5节各2段+>1200词+底部唯一Send inquiry→quote；叠层tabs点击与方向键切panel；清单0→3→8→Reset；TOC点击滚动到 guide-materials、当前项is-active、进度条scaleX非0；Blog H1 +2卡真实日期/摘要/href/图片；filter design/handoff/all显示数1/1/2；两篇H1/日期/5节>950词/单CTA/阅读进度；中文四页H1/正文/无缺失；es/de fallback页正常渲染长度>5000无空；6宽度(1920/1440/1120/900/700/390)×4页无横向溢出、desktop侧目录；390筛选按钮≥40px、文章卡上下堆叠；23真实源页smoke（一h1/页脚两链接/9 nav cluster/no overflow）；Day3六行业/Day2表单回归；4新hosted-shim中文H1/path；离线23路由全一view/id/title，single-file的guide tabs/checklist和blog筛选存在可操作；0 JS异常。截图：guide desktop top/full 1440×1000/6912、mobile full390×9756；blog desktop full1440×3478、mobile390×5167；post1 desktop1440×5375；post2 desktop1440×5528、mobile390×7502。旧的空白交互预览未采用/删除。

### 2026-12-30 · Day-4 返工历史版本：首页 Explore Celine 12 卡网格（已被下节最终版取代）

> 历史记录：本节是第二次返工时的12卡版本（曾加入 Resources 并让选型指南/博客在第二排）。随后用户明确要求把选型指南和博客放进顶部导航那一排，并让首页卡片严格按顶部导航顺序、选型指南和博客排在最后；最终实现见下一节。

- **反馈经过**：用户先要求把两个新页加进首页；初版在底部加了 2 张 `portal-feature` 大特色卡（09/10）。用户看截图后指出：为什么把 Design Guides 和 Blog 放在首页下面而不是上面一排；首页还漏了运输交期页面；而且中文不是“设计指南”，应是“**选型指南**”。该轮按反馈重排并纠正中文命名；底部试验性的 `portal-feature` 两卡、专用 CSS（水印/渐变 chip）与 `home.card.guidesMeta`/`home.card.blogMeta` 已全部移除，`site.css` 回到 179,537 bytes。
- **最终 12 张同款常规卡（桌面 4 列 × 3 行）**，全部在首页 `.home-portal .portal-grid` 内，不再有底部特殊大卡：
  - 第一行：`capabilities.html` / `process.html` / `quality.html` / `industries.html`（原四张核心卡保留原链接与文案）。
  - 第二行：`shipping.html`（**运输交期**）/ `design-guides.html`（**选型指南**）/ `blog.html`（**博客**）/ `gallery.html`（产品实拍）。两张新页与运输交期均在上方第二排，不在最底部。
  - 第三行：`about.html` / `how-it-works.html` / `faq.html` / `resources.html`（资源中心，用来补齐 12 张网格；原本已在站点/页脚存在，不是新增虚构页面）。
  - 12 张都只用基础 `.portal-card`；每张 `<span class="portal-num">` 改为纯分类标签 `CAPABILITIES … RESOURCES`，不再显示 01–12 序号，避免与顶部导航固定的 01–09 序号在重排后互相矛盾。桌面 1440 下四卡同宽（约316px）、各行等高于行内卡片（不同行高度可随文字为258/277px），无裁切；≤1120 变两列（6行），≤700 变单列（12行）。未新增图片、未改顶栏9集群、未改询盘/JS交互、URL数量仍23、sitemap仍23。
- **新增/复用的首页卡文案**：Shipping 用 `nav.shipping` + 新 `home.card.shipping`；Design Guides 用 `nav.designGuides` + 复用 `home.card.guides`；Blog 用 `nav.blog` + 复用 `home.card.blog`；Resources 用 `nav.resources` + 新 `home.card.resources`。`tools/add_home_editorial_links_i18n.py` 为 zh-CN/es/de 新增 shipping/resources 两键并删掉两张 meta 键，计数保持 zh-CN **977 keys**、es/de 各 **798 keys**（es/de 的 `nav.designGuides`/`nav.blog` 与本次四张新卡标题/摘要仍有译文）；长文正文在 es/de 的175键 fallback 仍与上节说明一致。
- **中文统一为“选型指南”**：`source/i18n/zh-CN.json` 中 8 处“设计指南”全部换成“选型指南”（`nav.designGuides`、`page.designGuides.title`、`meta.design-guides.title`、`meta.design-guides.desc`、`blog.cross.lead`、`blog.cross.button`、`blog.railGuide`、`blog.nextGuide`），`tools/add_day4_translations.py` 同步替换；重建 i18n 后旧词 **0** 处、新词 **8** 处。效果包括中文首页第二排标题、页脚链接、指南页 H1/标题/副标题、博客交叉链接均显示“选型指南”；英文源仍按作业要求写 `Design Guides`。
- **最终构建**：`Celine.html` **8,642,038 bytes / 23 views / 无 hosted-route-shim / 无 portal-feature 残留**；`site/index.html` 42,838 bytes；`site/` 73 files **5,171,259 bytes**；`site.css` 179,537 bytes；`i18n.js` 331,439 bytes；`Celine-Website.zip` **4,089,989 bytes**。
- **最终验证**：[previews/site-home-editorial-qa.json](previews/site-home-editorial-qa.json) **18 passed / 0 failed / 0 uncaught JS**（真实 Chrome，临时 QA 脚本/Chrome profile 已清理）。检查：12张基础 portal 卡、0张 portal-feature/meta 残留；顺序与12个分类标签正确；1440视口 4+4+4 三行，第二行明确为 Shipping/Design Guides/Blog/Gallery，全部 reveal 完成、同宽约316、文案均在卡内、scrollWidth=1440；真实点击 shipping/design-guides/blog/resources 分别打开 H1 `Shipping & Delivery` / `Design Guides` / `Blog` / `Resources & Downloads`；中文首页标题依次含 制造能力/制程工艺/质量体系/行业方案/运输交期/**选型指南**/博客/产品实拍/关于我们/从询盘到出货/常见问题/资源中心，且无“设计指南”；中文点击指南后 H1/title/正文为“选型指南”、旧词0；es/de 新卡标题正确；1024(2列×6行宽453)/768(2列×6行宽338)/390(1列×12行宽350) 无横溢/无裁切；离线 `Celine.html?page=home&lang=zh-CN` 12卡、本地化 href（如 `?page=design-guides&lang=zh-CN`）、只激活 view-home，点击指南卡切到 `view-design-guides` 且 H1 为“选型指南”。
- **预览**：[首页最终 12 卡桌面截图](previews/home-editorial-links-desktop.png)（1440×1000）、[手机截图](previews/home-editorial-links-mobile.png)（390×844，显示第二排的 Design Guides、Blog、Gallery）；旧截图/报告已由最终截图覆盖。

### 2026-12-30 · Day-4 最终版：顶部导航加入 10 选型指南 / 11 博客，首页 11 卡严格跟随顶栏顺序

- **用户最终确认**：用户贴出顶部导航截图并明确“也要把选型指南和博客放在这个地方”。此前把两张卡放在首页网格第二排仍不是用户要的位置；最终把 **10 选型指南**、**11 博客** 加入全站顶部主导航，接在 `09 运输交期` 后。首页 Explore Celine 卡片同时严格按顶部导航顺序排列，不再使用额外 Resources 卡，也不再把选型指南/博客提前到第二排。
- **顶部导航（全站 23 个真实页面统一）**：
  - 顺序为 `01 制造能力 → 02 制程工艺 → 03 质量体系 → 04 行业方案 → 05 产品实拍 → 06 关于我们 → 07 从询盘到出货 → 08 常见问题 → 09 运输交期 → 10 选型指南 → 11 博客`；英文为 `… 09 Shipping → 10 Design Guides → 11 Blog`。顶部 9 项原有顺序/链接/编号保持不变，只追加 10、11。
  - 由 `tools/add_nav_guides_blog.py` 插入两个 `nav-cluster--right`（全部23页，均11个 cluster、11个下拉面板）；`design-guides.html` 激活 10，`blog.html` 与两篇博客文章激活 11，其他页面这两个新项不激活。
  - 10 选型指南下拉（`10 / 05`）：指南五个章节 `#guide-why` / `#guide-stackup` / `#guide-return-paths` / `#guide-materials` / `#guide-prototype`；复用 `guide.s1.title … guide.s5.title` 译文，中文可读为“从板卡要完成的任务出发、从内到外搭好叠层、顺着回流电流来布线、把材料和表面处理当成一个系统、发布一套能被检查的原型资料”。
  - 11 博客下拉（`11 / 03`）：全部文章 `blog.html`、文章1 `blog-four-layer-vs-six-layer-pcb.html`、文章2 `blog-prototype-to-production-handoff.html`；复用 `blog.backAll`、`blog.post1.shortTitle`、`blog.post2.shortTitle`。
  - `source/build-single.py` 的离线路由 `parentRoutes` 增加两篇博客文章 → `blog`，离线时从文章页/标签仍高亮 11 博客；`design-guides` 路由直接高亮 10 选型指南。离线文件仍23 views，无 `hosted-route-shim`。
  - **头部空间处理**：11 项导航在桌面需更紧凑，`site.css` 末尾新增规则：≥1121px 隐藏重复的 `.header-quote` 按钮（报价 CTA 仍在首页 hero、页脚、各页 CTA 与 ≤1120px 手机菜单的“获取报价”中）；header gap20；1121–1300px 时导航 gap8、字号12px并隐藏小号序号，>1300px 保留 01–11 小号序号。实测 1440 四语（zh/en/es/de）均不溢出，1920/1280/1121 中文与德语（最长标签）均不溢出；≤1120px 原汉堡菜单保留全部11项并可滚动到最后的博客。
- **首页 Explore Celine 最终 11 卡**（4列网格）：
  - 第一排：Capabilities 01 / Process 02 / Quality 03 / Industries 04。
  - 第二排：Gallery 05 / About 06 / How It Works 07 / FAQ 08。
  - 第三排：Shipping & Delivery 09 / Design Guides 10 / Blog 11（最后两张即选型指南与博客，位置在网格末尾，符合顶部导航顺序；不添加 Resources 卡）。
  - 卡片恢复显示 `01–11` 小号序号（与顶部导航前9项编号完全一致，10/11 接续）；每张仍是同款基础 `.portal-card`，无特殊大卡/水印样式。桌面1440下 4+4+3 行、同卡宽约316px；≤1120px 两列（6行）、≤700px 单列（11行）。中文首页标题依次为制造能力、制程工艺、质量体系、行业方案、产品实拍、关于我们、从询盘到出货、常见问题、运输交期、选型指南、博客。`home.card.resources` 从 i18n 中删除，`home.card.shipping` 保留并继续四语。
- **中文名称**：中文站内所有“设计指南”统一为“选型指南”（`nav.designGuides`、`page.designGuides.title`、meta title/desc、博客交叉链接等8处）；英文仍为 Design Guides（作业原名），西班牙语 `Guías de diseño`、德语 `Designleitfäden` 保留。i18n 当前计数：zh-CN **976 keys**、es/de 各 **797 keys**；es/de 的 Day-4 正文相关172键仍为 inline English fallback（与上节说明一致）。
- **最终构建**：`Celine.html` **8,644,670 bytes / 23 views / 无 hosted-route-shim / 导航含 10/11 / 首页11卡**；`site/index.html` **45,090 bytes**；`site/assets/css/site.css` **180,140 bytes**；`site/assets/js/i18n.js` **331,121 bytes**；`site/` **73 files =5,231,908 bytes**；`Celine-Website.zip` **4,097,575 bytes**。
- **最终验证**：
  - 顶部导航 QA `previews/site-nav-editorial-qa.json`：**16 passed / 0 failed / 0 uncaught JS**。覆盖23页静态顺序/下拉面板数量/当前页激活；1440中文11项顺序和标签；1440 zh/en/es/de 适配；1920/1280/1121 zh/de 适配；10选型指南 focus 打开5章节下拉并实际点击到 `#guide-why`、H1 `选型指南`、导航项高亮；11博客 focus 打开3链接下拉并实际点击首篇文章、H1 中文标题、导航项高亮；390px 手机菜单打开、滚动到底部第11博客完整可见、实际点击第10选型指南进入指南页；离线 home 11项与本地化 href、离线指南路由高亮10、离线博客文章路由高亮11。
  - 首页 QA `previews/site-home-editorial-qa.json`：**17 passed / 0 failed / 0 uncaught JS**。11张基础卡、无 Resources、顺序/编号/标签正确；1440为4+4+3，最后三张为 Shipping/Design Guides/Blog，最后两张为 Design Guides/Blog；真实点击运输交期/选型指南/博客；中文首页11卡标签顺序正确且“选型指南”替代旧词；es/de 标题本地化；1024/768 两列、390 单列无溢出；离线11卡与中文选型指南跳转。
  - 截图：[顶部导航与选型指南下拉](previews/nav-guides-dropdown.png)（1440×560）、[手机菜单底部](previews/nav-editorial-mobile-menu.png)（390×844）、[首页最终11卡桌面](previews/home-editorial-links-desktop.png)（1440×1000，含新顶部导航）、[首页手机](previews/home-editorial-links-mobile.png)（390×844）。临时 `.qa-nav`/`.qa-home` 脚本与Chrome profile 已清理，报告与截图保留。

### 2026-12-31 · 最终信息架构：6 项主导航 + 关于我们下拉 + /price + 合规页 + AI 助手

- **导航最终结构**：全站 27 个带导航的页面（26 个视图 + 404）统一为 6 个主项 `Capabilities / Process / Quality / Industries / Gallery / About`，编号 01–06；原顶部 How It Works、FAQ、Shipping、Design Guides、Blog 不再单独占顶栏，统一并入 About 下拉。About 保留原 3 项（Our story / Milestones / Visit the factory），追加 Quick Price Calculator、How It Works、FAQ、Shipping、Design Guides、Blog，共 9 项（`06 / 09`）。**Quick Price Calculator 也已四语化**：键 `nav.quickPrice`，英文默认 `Quick Price Calculator`、中文 **快速报价器**、西语 `Calculadora de precios`、德语 `Schnellpreisrechner`；About 下拉、首页 CTA 标题、How It Works 首屏按钮共用该键。**顶部导航字号/间距调大**：≥1121px 时 `.nav-link` 为 `clamp(14.5px,1.08vw,16px)`（1440 约 15.5px，原 14px），`.primary-nav` gap `clamp(20px,1.75vw,32px)`（1440 约 25.2px，原 17px），数字标记升至 9–10px；1121–1300px 单独用 14px/17px 避免长标签拥挤；实测四语与 1920/1440/1280/1121 均无溢出。桌面可见 Get a Quote 按钮；手机 ≤1120px 汉堡菜单内 About 下方展开 9 项缩进子菜单，可滚动。5 个原主导航页面索引保留；About 综合面板桌面可滚动。生成脚本：[reorg_site_navigation.py](tools/reorg_site_navigation.py)。
- **激活与离线映射**：About 以及其子页 how-it-works/faq/shipping/design-guides/blog/两篇博客文章/price 的高亮父级为 About；六行业子页仍高亮 Industries。`source/build-single.py` 的 `parentRoutes` 同步为 about，并扩展 26 个视图（加入 privacy、terms、price），`localizedHref` 支持根绝对路径与 `price/` 特殊路由；离线首屏 CTA、About 下拉、语言切换和页脚隐私/条款均可切换视图。
- **新页面**（生成脚本：[add_legal_price_404.py](tools/add_legal_price_404.py)）：
  - `/privacy.html` — H1 Privacy Policy，7 节：范围、收集内容、使用、共享、保留与安全、权利、联系方式；`Last updated: December 31, 2026`，与页脚互链。正文 31 个 `data-i18n` 节点已提供完整中文/西语/德语译文（`privacy.*` 键 27 个 + meta 等），页内切换语言即时翻译 H1/title/侧栏/全文，不只是共享导航。
  - `/terms.html` — H1 Terms of Service，8 节：网站范围、报价/订单、价格付款、交期交付、检验售后、知识产权、责任与适用法律、联系方式；强调估价不具约束力、以正式报价/订单确认及签署文件为准。正文 32 个 `data-i18n` 节点同样有完整中文/西语/德语译文；翻译保持链接与强调标记，支持页内语言切换。
  - `/price/index.html`（访问 `/price`）— 英文默认、中文/西语/德语完整 UI 的报价器；左参数、右实时结果，390px 手机上下堆叠。53 个 `data-i18n` 节点 + `price.workingDays`/`price.invalidSummary` 动态键 + meta.title/desc；价格选项的 value 仍为英文规范值，显示标签与动态摘要随语言切换。
  - `/404.html` — 全新 Page not found 页面：大标题、说明句、唯一 Back to Home 按钮（`/index.html`），`noindex, follow`，保留统一 header/footer/AI 助手。正文/按钮/meta 已四语（中文“页面未找到 / 返回首页”、西语 Página no encontrada / Volver al inicio、德语 Seite nicht gefunden / Zurück zur Startseite）。404 与 /price 的 CSS/JS/链接均为根绝对路径，可从任意嵌套 404 URL 正常加载。
- **全站页脚版权行**：所有 27 个带页脚页面在 `.footer-bottom-left` 追加 `Privacy Policy` 与 `Terms of Service` 两个链接（`footer.privacy` / `footer.terms`），中/西/德有译文；不加入顶部导航或 About 下拉。 
- **首页 Explore Celine 等权重卡片网格已移除**（无 `portal-card`）：改为三层询盘转化区 `home-convert`：
  1. 主 CTA：整宽高亮黄绿边卡片 `Quick Price Calculator` → `price/`，标题、即时估价文案、`Calculate my PCB price` 按钮与右下角 Live Estimate。
  2. 中等权重横向流程条 `convert-chain`：一条合并 How It Works + Shipping & Delivery 的交付链路；6 步 Inquiry → Quote → Prototype → Confirmation → Production → Shipment，顶部 `See How It Works`、底部 `Shipping & Delivery` 两个内嵌文字链接，并说明生产交期不含物流、包装/运费/追踪随报价确认。
  3. 低权重文字链接：仅保留 “Still have a question? FAQ”。首页转化区不再重复放置 Design Guides / Blog；原有 other home sections (flow, wall, CTA, stats, etc.) unchanged. 新增 13 个 `home.convert.*` 键 + `nav.quickPrice` 四语补齐；最终计数 zh-CN 1114 / es 935 / de 935 keys。生成脚本：[redesign_home_conversion.py](tools/redesign_home_conversion.py)。
- **How It Works** 首屏新增显眼的 `Quick Price Calculator` 按钮 → `price/`，保留原正文与 Get a Quote / Read FAQ。原其他 22 个既有页面正文和视觉保持不变，仅共享 header/footer 结构更新。
- **报价器**（`/price`）：控件与选项完整实现——Layers 2L/4L/6L/8L；Board length/width (mm，`>0` 且 `≤500`，输入0/501即阻断并提示)；Quantity 5/10/20/50/100/200/500；Thickness 1.0/1.2/1.6/2.0mm；Outer copper 1oz/2oz；Solder mask Green/Red/Blue/Black/White（色点）；Surface finish HASL lead-free/OSP/ENIG/Hard Gold；Silkscreen Yes/No。任意 input/change 即时重算；实际测算示例：默认 2L/100×100mm/5pcs/1.6mm/1oz/Green/HASL/Yes = **$47.00 / 3–4 working days**；4L/100×80mm/50pcs/1.6mm/2oz/Black/ENIG/No = **$743.64 / 5–6 working days**。
  - **基准常数（用户给的系数表中未指定数值，因此明确采用并写在页面说明中）**：基础制造单价 **$0.04 / cm²-equivalent**，基础工程费 **$25.00 / 订单**。计算：`areaCm2=(length/10)*(width/10)`；`unit=area × layer × thickness × copper × mask × finish × silkscreen × 0.04`；`fab=unit × qty × quantityDiscount`；`total=fab + 25.00`。层/板厚/铜厚/阻焊/表面处理/丝印系数与折扣使用用户给定值；工程费固定每单，小批量分摊更高。四层以上交期按规则计算，Black/White mask +1 working day，仅生产工作日不含物流。
  - 结果面板固定提示原文：`This is an estimated price only. Final quotation is subject to formal review.`；按钮 `Send these specs to inquiry form`；不提供 Gerber 上传/解析、DFM 审核，页面明确提示高级工艺在金手指/铸孔/阻抗/特殊板材在询盘备注填写。
  - 询盘回填：按钮把全部参数通过 URL query 带到原 `/quote.html`（from=price, layers, thickness, length, width, quantity, copper, mask, finish, silkscreen, est, leadMin, leadMax），`site.js` 读取后回填 project type=PCB、layers、quantity、dimensions、thickness、surface-finish，并在原 message textarea 写入完整计算器快照（含铜厚、阻焊、丝印、参考总价、交期、高级工艺提示）；姓名/邮箱等仍由客户填写。实测通过。
  - 响应式：≤1024px 表单与结果上下排列；≤700px 选项分组改为 2/3/4 列；默认移动端表单底与结果顶无重叠、无横向溢出。金额 `Intl.NumberFormat USD` 两位小数；无效尺寸时结果显示“—”、错误文字+`aria-invalid`、发送按钮禁用。URL query 参数可直接预填（AI 跳转使用的就是这一路径）。
- **全站 AI 聊天助手**（`site.js` 动态注入 `.ai-chat`，CSS 追加样式）：
  - 每个页面右下角 `Chat with us` 悬浮按钮；打开深色玻璃聊天窗，标题 Celine AI Assistant、在线状态、关闭按钮/Escape、欢迎语精确为 `Hello! Please let me know how I can help you today?`，下方 PCB / PCBA / Stencil 三个快捷按钮，消息区 aria-live、输入框、Send、估价/DFM 免责声明。手机端 390×844 下窗口 x10..380、y214..774 完全在视口内，launcher 也在视口内；桌面/手机截图已检查。
  - **实现性质说明**：这是一个**本地规则 + 自然语言参数解析**的英文客服助手，不依赖外部 LLM/密钥，不上传客户输入到第三方 AI。覆盖 PCB/PCBA/Stencil 业务介绍、层数/交期、价格估算原则、付款、物流、质量与工艺常见问答，以及 Gerber/DFM 边界；复杂/无法确认需求引导到询盘。若以后要接大模型，可在此意图层前替换/扩展，但当前没有外部模型调用。
  - PCB 快捷流程：点击 PCB → 助手英文引导提供层数/尺寸/数量（含示例）；输入 `4 layer, 100 x 80 mm, 50 pcs, 1.6 mm, 2 oz copper, black mask, ENIG, no silkscreen` → 解析出全部参数 → 自动跳转 `/price/?layers=4&thickness=1.6&...` 并回填（实测结果 $743.64 / 5–6 working days）。支持 “4 layer/4L/4-layer”、`100x80mm`/`100 × 80 mm`/`10x8cm`、`50 pcs`、铜厚 oz、颜色 mask、finish 同义词、silkscreen Yes/No；非法/不支持的 quantity、thickness、layer、尺寸会被解释并拒绝跳转，不会静默改值。也支持直接输入含多个规格的英文句子自动打开计算器。
  - PCBA / Stencil 快捷按钮给出对应服务说明（PCBA：BOM/SMT/DIP/测试/box build；Stencil：尺寸、厚度/框、数量、aperture/paste 数据），并提供指向原 `/quote.html?need=pcba|stencil#project-form` 的按钮；打开后将 project type 设为 SMT（PCBA）或写入准备中的 inquiry 文本框（Stencil）。常规英文问答如 “lead time for 4 layer with black mask” 返回 5–6 working days；询问 Gerber/DFM 明确说明不能解析/审核并引导询盘；不会做 Gerber 解析、DFM 工程审核，报价均标注为估算、以正式报价单为准。
- **构建与文件**：`site/` **76 files = 5,337,925 bytes**；根目录 27 个 HTML + `price/index.html`；`Celine.html` **8,795,132 bytes / 26 views / 无 hosted-route-shim**；`Celine-Website.zip` **4,143,342 bytes**；`site/index.html` 37,890 bytes；`site.css` 207,438 bytes；`site.js` 76,830 bytes；`i18n.js` 398,497 bytes。`sitemap.xml` 26 URL（新增 privacy/terms/price）；`robots.txt` 不变指向它。`source/build-single.py` PAGES/ROUTES 23→**26**，支持 `price/index.html`（按 ROUTES 索引取名）和根绝对链路的离线路由；index `hosted-route-shim` 新增 privacy/terms/price。翻译脚本：[add_legal_translations.py](tools/add_legal_translations.py)、[add_price_translations.py](tools/add_price_translations.py)、[add_legal_i18n.py](tools/add_legal_i18n.py)、[legal_i18n_zh.py](tools/legal_i18n_zh.py)、[legal_i18n_es.py](tools/legal_i18n_es.py)、[legal_i18n_de.py](tools/legal_i18n_de.py)。
- **最终验证**：[previews/final-2026-12-31-qa.json](previews/final-2026-12-31-qa.json) **39 passed / 0 failed / 0 uncaught JS**（真实 Chrome；本地站点以 `site/` 为根，因此真实访问 `/price/`、`/404.html`、`/privacy.html`、`/terms.html` 等路径；离线用根目录服务验证 Celine.html）。覆盖：6 项顶栏/About 9 项、桌面悬停面板、手机子菜单；首页转化区三层结构/不含 guides-blog 卡片/CTA→price/响应式；报价器默认与全参数场景、层数交期表、黑白 mask +1、尺寸0/501验证、合法后重新启用、发送回填 quote 全字段、直接 query 预填与手机堆叠；Privacy 7 节/Terms 8 节/页脚版权行两链接；404 一个 Back to Home 按钮；AI 欢迎语/quick 三键/PCBA与Stencil说明及询盘链接/PCBA 预填/PCB 自然语言→/price 参数回填/交期问答/Gerber-DFM边界/手机窗口；中文导航/新首页/页脚译文；离线 26 views、26项中的 home→price 与 privacy 视图；0 JS 异常。后续修正：`previews/quick-price-label-i18n-qa.json` **12/0**（中文 About/首页 CTA/How It Works 按钮显示快速报价器、英语默认不变、西语/德语正确、390手机、离线；1440四语与1920/1280/1121无溢出）；`previews/legal-i18n-qa.json` **16/0**（Privacy/Terms 7/8节全文中文、西语、德语，404 三语，页内动态语言切换、法律链接保留、离线 privacy 中文视图）；`previews/price-i18n-qa.json` **11/0**（中文/西语/德语报价器标题、表单标签、选项、结果显示、固定免责声明、按钮、底部说明全文；动态摘要与交期按语言生成；页内英→中切换；中文尺寸错误；离线 price 中文；27页中文审计仅剩技术缩写/设备名/图注等非句式英文）。截图：home-conversion-desktop/mobile、price-calculator-desktop/mobile、price-calculator-zh-desktop、nav-about-dropdown-final、nav-about-mobile-final、ai-chat-desktop/mobile、privacy-desktop、terms-desktop、404-desktop、privacy-zh-desktop、404-zh-desktop。已人工查看关键桌面/手机截图；首页 reveal 动画需等 0.72s 结束，首张测试截图在半透明过渡中，重拍后正常（非页面问题）。

## 重要说明：哪些数据没有编造

1. **认证扫描件**：素材里的 ISO 9001:2008 证书有效期至 2018-06-01，CE/RoHS 是 2014 年、旧公司名/特定测试型号文件。因此没有把这些旧件包装成当前证书，而是创建 Standards 页面解释标准、证书核实项与文档状态。等拿到当前证书后替换即可。
2. **无可信来源的数字未发布**：MOQ、标准交期、24h 无条件 DFM SLA、AQL 0.65、逐型号设备台数、全厂 FPY、月产能、2011 年起步、部门人数、每块板的具体层数/铜厚/阻抗等均未写入。已发布的 98.7% FPY 仅注明为消费电子产品线；AQL 等级按项目确认。
3. **联系方式**：公开页面没有展示电话、街道地址或地图坐标；询盘通过表单邮件发送到用户指定的 3435552427@qq.com。没有编造工程师姓名、WhatsApp 或微信。
4. **客户案例/评价**：没有真实可公开数据，因此没有编造客户名、节省成本、良率提升或证言；现有图片来自提供的实拍素材。
5. **表单**：询盘文字由浏览器提交给 FormSubmit 后转发到 QQ 邮箱，并同时提交到班级系统；附件的文件内容不会上传，只把文件名并入邮件。班级 `source` 按新版说明使用真实姓名 `黄炽林`，不使用数字编号。
6. **业务数据**：45,000 m²、9 条 SMT、4 条 DIP、600+ 团队、60+ 国家、500,000+ 交付及标准/设备名称来自你提供的素材包，正式对外前建议按最新官方口径复核。

## 文件结构

```text
GitHub main / GitHub Pages 根（当前线上）
  index.html                 轻量首页（含 hosted-route-shim，不等于离线大包）
  其它 22 个 .html            12 个原有页面 + 6 个行业子页 + 4 个 Day-4 编辑页，共 23 个页面
  assets/                    CSS、JS、字体、图片按需加载
  downloads/                 4 个可下载资源
  robots.txt / sitemap.xml   指向 23 个线上页面
  404.html / contact.html    品牌化 404 与旧联系页兼容
  .nojekyll / README.md      GitHub Pages 配置与说明

本地工作区
Celine.html                  23 视图离线单文件备份（不再作为线上根）
Celine-Website.zip           当前线上同版的多页源码打包
site/
  index.html                 首页
  capabilities.html          制造能力
  process.html               制程工艺
  quality.html               质量体系
  industries.html            Industries We Serve 总页（6 张可点卡片 + 4 服务卡 + 行业对比表）
  telecommunication-equipment-pcb.html  通信设备子页
  industrial-automation-control-pcb.html  工业自动化与控制子页
  medical-electronics-pcb.html  医疗电子子页
  iot-electronics-pcb.html     物联网电子子页
  consumer-electronics-pcb.html  消费电子子页
  automotive-electronics-pcb.html  汽车电子子页
  gallery.html               产品实拍
  about.html                 关于我们
  how-it-works.html          从询盘到出货（纵向图文六步）
  faq.html                   常见问题
  shipping.html              运输与交期（Day 2 新增）
  quote.html                 报价表单（原 contact 内容升级）
  resources.html             资源与下载 + 指南 + FAQ + 术语
  design-guides.html         Design Guides：5章四层板指南 + 叠层选择器 + 互动清单
  blog.html                  Blog：两篇文章卡、分类筛选、写作主题、导流
  blog-four-layer-vs-six-layer-pcb.html  博客：4层还是6层
  blog-prototype-to-production-handoff.html  博客：原型转量产交接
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
