export const freeStaticHostingGuide = {
    slug: 'free-static-hosting-guide',
    kind: 'steps' as const,
    title: '免费网站部署平台怎么选：GitHub Pages、Vercel、Cloudflare Pages',
    description:
        '网站做好后往哪放？对比 GitHub Pages、Vercel、Cloudflare Pages 的速度、国内访问（含晚高峰与区域选择）、免费额度与适用场景，附部署步骤与踩坑经验。',
    updatedAt: '2026-10-23',
    blocks: [
        {
            type: 'p' as const,
            parts: [
                '网站做好了，卡在最后一步——往哪放？买服务器一个月几十块起步；虚拟主机配环境又容易卡版本、耗一天。网上常提到 GitHub Pages、Vercel、Cloudflare Pages，名字都很洋气，介绍却越看越懵。',
            ],
        },
        {
            type: 'p' as const,
            parts: [
                '它们各自适合什么场景？免费额度靠不靠谱？下面按实际部署体验来写：个人博客、文档站、落地页、前端 Demo，分别怎么选，以及各自有什么坑。额度与产品名会变，请以各平台控制台当时显示为准。',
            ],
        },
        {
            type: 'note' as const,
            text: '先说结论：没有「国内一定选 Cloudflare」这回事——大陆没有节点时，晚高峰走美西线路会很慢；Vercel 若把区域选在新加坡、香港一带，反而常更稳。框架与 SSR / 预览体验优先 Vercel；开源文档、海外读者、只想省心可用 GitHub Pages；要 Cloudflare 全家桶一体化再上 Pages。三者迁移成本很低，先上线再换也不迟。',
        },
        { type: 'h2' as const, text: '一、这些平台到底在干什么' },
        {
            type: 'p' as const,
            parts: [
                '三家做的事本质上一样：免费托管静态网站。静态网站由 HTML、CSS、JavaScript 组成，不依赖服务器端跑 PHP、Python、长期驻留的 Node 进程。个人博客、作品集、文档站、产品落地页，大多可以做成静态站扔上去。',
            ],
        },
        {
            type: 'p' as const,
            parts: [
                '它们通常都提供：免费二级域名、免费 HTTPS、对接 Git 仓库自动部署、全球 CDN。代码推到 GitHub（或同类仓库），平台自动构建上线；改一行再推，几分钟内更新，不必手动 FTP。',
            ],
        },
        {
            type: 'p' as const,
            parts: ['真正拉开差距的，主要是四件事：访问速度、国内打开质量、附加能力（SSR、边缘函数等）、免费额度与限制。'],
        },
        {
            type: 'p' as const,
            parts: [
                '若你走的是「买 VPS + Nginx + 证书」那条路，可对照站内 ',
                { text: '网站运行机制与上线部署', href: '/guides/website-deploy-guide' },
                '；若已经决定用 Cloudflare 全家桶少买服务器，可再看 ',
                { text: 'Cloudflare 全家桶', href: '/digital-infra/cloudflare-free-stack-guide' },
                '。',
            ],
        },

        { type: 'h2' as const, text: '二、GitHub Pages：最省心，国内访问是硬伤' },
        {
            type: 'p' as const,
            parts: ['GitHub Pages 是 GitHub 自带的静态托管。代码本来就在 GitHub 上时，它几乎是零配置的默认选项。'],
        },
        { type: 'h3' as const, text: '优点' },
        {
            type: 'ul' as const,
            items: [
                '完全免费，没有「升级 Pro」的持续打扰；只要仓库和 Pages 服务还在，站点就能继续挂着。',
                '稳定、省心。有项目放三年没怎么管，照样能开；不用盯配额、不用惦记续费。',
                '和开源协作一体：文档站、项目主页跟仓库绑在一起，读者也方便 fork。',
            ],
        },
        { type: 'h3' as const, text: '缺点' },
        {
            type: 'ul' as const,
            items: [
                '国内访问不稳定。CDN 在国内节点弱，有时秒开、有时转好几秒；面向国内用户时体验差一截。',
                '功能偏「纯静态」。没有内置表单后端、也不以 SSR 见长；复杂动态能力要另想办法。',
            ],
        },
        {
            type: 'p' as const,
            parts: ['适合：开源项目文档、面向海外或技术圈的博客；不在意国内速度、只想少操心时，GitHub Pages 往往最省事。'],
        },
        { type: 'h3' as const, text: '快速部署步骤' },
        {
            type: 'p' as const,
            parts: [
                '进入仓库 「Settings → Pages」，在 「Build and deployment」 里选 Source：Deploy from a branch（纯静态，不跑构建）还是 GitHub Actions（走完整 workflow，可装依赖、跑构建）。下面的步骤和附录示例都以 GitHub Actions 为例。',
            ],
        },
        {
            type: 'ul' as const,
            items: [
                'Deploy from a branch：不跑构建，直接 serve 指定分支根目录（或 `/docs`）的静态文件。纯静态 HTML / 手写网页 / 已本地 build 好产物 commit 上去的仓库选这个。',
                'GitHub Actions：走完整的 Actions workflow，可以装依赖、跑 `npm run build`、生成静态产物再部署。Vite / Next.js / Nuxt / Hugo / Hexo 等现代框架，或需要自定义构建流程（加测试、lint、多语言构建）时选这个。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/github-pages-build-deployment.png',
            alt: 'GitHub Pages：Settings → Pages → Build and deployment 里选 Source',
        },
        {
            type: 'p' as const,
            parts: ['选好 Source 后：'],
        },
        {
            type: 'ol' as const,
            items: [
                '若是 Deploy from a branch：选主分支（通常 main）和目录（`/` 或 `/docs`），保存即可，GitHub 直接 serve 该目录内容。',
                '若是 GitHub Actions：GitHub 会尝试识别框架并推荐 workflow 模板。你可以不管它推荐哪个，直接按列表里 GitHub Pages Jekyll 模板下面的 「Configure」 点进去。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/github-pages-jekyll-configure.png',
            alt: 'GitHub Pages：选 GitHub Actions 后，按 GitHub Pages Jekyll 模板下面的 Configure',
        },
        {
            type: 'ol' as const,
            start: 3,
            items: [
                '点完 Configure 后 GitHub 会自动创建 workflow 文件并打开编辑器，把文件名改成 `deploy.yml`，全部默认的 Jekyll 内容删掉，再把下面附录里那段 Nuxt workflow 代码完整复制进去 commit 即可。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/github-pages-edit-workflow.png',
            alt: 'GitHub：Configure 后打开 workflow 编辑器，改文件名为 deploy.yml、替换内容',
        },
        {
            type: 'p' as const,
            parts: [
                'commit 之后 GitHub Actions 开始跑 workflow，回到仓库 「Actions」 标签页能看到部署进度。构建成功变绿后，进入仓库 「Settings → Pages」。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/github-pages-deploy-success.png',
            alt: 'GitHub Actions：workflow 运行成功，Pages 部署完成',
        },
        {
            type: 'ol' as const,
            start: 4,
            items: ['成功后默认得到一个 `用户名.github.io/仓库名` 的预览地址。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/github-pages-preview-url.png',
            alt: 'GitHub Pages：部署成功后在 Settings → Pages 看到预览地址',
        },
        {
            type: 'ol' as const,
            start: 5,
            items: [
                '要绑自定义域名，先在在 DNS 平台加一条 CNAME（@ 指向 `用户名.github.io`）或 A 记录（根域指向 GitHub Pages IP），然后在 Pages 设置页的 Custom domain 里填你的域名；',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/github-pages-custom-domain.png',
            alt: 'GitHub Pages：Custom domain 输入框里填自己的域名',
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/github-pages-enforce-https.png',
            alt: 'GitHub Pages：绑定成功后勾选 Enforce HTTPS',
        },
        {
            type: 'ol' as const,
            start: 6,
            items: ['绑定后等 HTTPS 证书生效，勾选 Enforce HTTPS 即可。之后每次 push 仓库，Pages 会自动重新构建上线。'],
        },
        {
            type: 'h4' as const,
            text: '附录：Nuxt 静态站部署到 GitHub Pages 的 workflow 示例',
        },
        {
            type: 'p' as const,
            parts: [
                '点完 「Configure」 后，GitHub 会自动创建 `.github/workflows/pages.yml` 并打开编辑器。把下面那段 Nuxt workflow 代码完整复制进去（覆盖掉默认的 Jekyll 内容），再把文件名从 `pages.yml` 改成 `deploy.yml`，然后点 「Commit changes」 保存。这份配置使用 Nuxt 官方的 `github_pages` preset，自动处理静态生成和产物路径：',
            ],
        },
        {
            type: 'code' as const,
            lang: 'yaml',
            text: `name: Deploy Nuxt App to GitHub Pages

on:
  push:
    branches: ["main"]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: corepack enable
      - uses: actions/setup-node@v4
        with:
          node-version: "20"
          cache: "npm"
      - run: npm install
      # 关键：指定 preset 与 baseURL 环境变量
      - run: npx nuxt build --preset github_pages
        env:
          NUXT_APP_BASE_URL: /\${{ github.event.repository.name }}/
      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./.output/public

  deploy:
    needs: build
    permissions:
      pages: write
      id-token: write
    environment:
      name: github-pages
      url: \${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4`,
        },
        {
            type: 'note' as const,
            text: '小提醒：GitHub Pages 只支持静态内容，不能跑 PHP / Python / Node 后端。`.github.io` 二级域名走的是 GitHub 自家 CDN，国内访问体验一般；绑 Cloudflare NS 时建议给 Pages 站单独开一条 Cloudflare Pages 站做 CDN 加速。',
        },

        { type: 'h2' as const, text: '三、Vercel：开发体验强，框架项目友好' },
        {
            type: 'p' as const,
            parts: [
                'Vercel 近年很常见，和 Next.js 渊源深。用 React / Next.js，或 Nuxt 等需要边缘 / Serverless 渲染的项目时，很多人默认就选它。本站静态预渲染上线，也是挂在 Vercel 一类路径上。',
            ],
        },
        { type: 'h3' as const, text: '优点' },
        {
            type: 'ul' as const,
            items: [
                '开发体验好：push 自动部署，分支 / PR 常有预览地址，联调、给别人看效果很顺。',
                '对 Next.js、Nuxt 等框架支持成熟，SSR / 预渲染等能力上手成本低。',
                '个人项目免费额度通常够用（带宽、构建时长以官网为准），小站很少一上来就撞墙。',
                '区域可选。把部署区域配到新加坡、香港等靠近大陆的位置时，国内访问往往并不慢，晚高峰丢包也少很多——后面「国内访问」一节会展开。',
            ],
        },
        { type: 'h3' as const, text: '缺点' },
        {
            type: 'ul' as const,
            items: [
                '默认区域若落在欧美，国内访问会差一截；「慢」常常是配置问题，不是平台注定慢。',
                'Serverless 函数可能有冷启动：闲置后再访问，第一次会慢一点。个人 Demo 影响不大，在意首屏时要心里有数。',
                '大陆同样没有本土 CDN 节点，靠的是邻近区域 + 线路质量，而不是「国内加速」。',
            ],
        },
        {
            type: 'p' as const,
            parts: ['适合：React / Next.js / Vue / Nuxt 项目、需要 SSR 或预览工作流、以及愿意花几分钟把区域配好、面向国内读者的静态站。'],
        },
        { type: 'h3' as const, text: '快速部署步骤' },
        {
            type: 'p' as const,
            parts: ['打开 Vercel 官网 ', { text: 'https://vercel.com/', href: 'https://vercel.com/' }, '，点击右上角 「Log In」。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-dashboard-add-new.png',
            alt: 'Vercel 官网首页：右上角点击 Log In 按钮',
        },
        {
            type: 'p' as const,
            parts: [
                '登录页列出 GitHub、Google、邮箱、ChatGPT 等多种入口，建议选 **Continue with GitHub**——后面 Import Project 时能直接列出你的仓库，不用再单独绑定一次。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-add-new-project.png',
            alt: 'Vercel 登录页：选 Continue with GitHub',
        },
        {
            type: 'p' as const,
            parts: ['登录成功后进入 Dashboard，在顶部点击 「All Projects」 下拉，选择 「+ Create Project」。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-dashboard-home.png',
            alt: 'Vercel Dashboard：顶部 All Projects 下拉里选 + Create Project',
        },
        {
            type: 'p' as const,
            parts: ['页面会自动列出你授权过的仓库，直接点右侧 **Import** 即可。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-import-project.png',
            alt: 'Vercel Import Git Repository 页：列出已授权的仓库，右侧有 Search 搜索框',
        },

        {
            type: 'p' as const,
            parts: ['如果列表里没有目标仓库，可以用顶部的 **Search** 搜索框按名称查找。搜不到说明 Vercel 对该仓库没有访问权限。'],
        },
        {
            type: 'p' as const,
            parts: ['点击红框里的 **Configure GitHub App**，会跳转到 GitHub App 的 **Repository access** 设置页。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-import-project-search.png',
            alt: 'Vercel：搜不到时点击 Configure GitHub App 重新授权',
        },
        {
            type: 'p' as const,
            parts: ['在 Repository access 里找到目标仓库（红框处）勾选上，然后点底部 **Save** 保存，回到 Vercel 就能搜到并 Import 了。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-project-settings.png',
            alt: 'GitHub App Repository access：勾选要授权的仓库后点 Save',
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-project-settings-2.png',
            alt: '回到 Vercel：Search 已经能搜到 demo-xyz，点右侧 Import',
        },

        {
            type: 'p' as const,
            parts: [
                'Vercel 会自动识别框架（Nuxt / Next.js / Vite / Hugo 等）并填入 Build Command 与 Output Directory；核对一下，不对就手动改。Node.js 版本若要指定（如 20），在 「Package Settings」 里直接选即可。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-build-settings.png',
            alt: 'Vercel New Project 页：Application Preset 自动识别为 Nuxt，Build and Output Settings 可展开核对',
        },
        {
            type: 'p' as const,
            parts: [
                '点 「Deploy」，等构建完成（通常几十秒到几分钟）；成功后得到一个 `项目名.vercel.app` 预览地址，每次 push 会自动触发重新部署，可以点击 **Visit** 访问。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-deploy-success.png',
            alt: 'Vercel Deployed to Production 页：构建成功，点击 Visit 访问 `项目名.vercel.app` 预览地址',
        },
        {
            type: 'p' as const,
            parts: [
                '绑自定义域名：在项目 「Settings → Domains」 里填你的域名，在弹窗中按提示操作，不用改任何设置，直接点击 **Add Domain** 即可。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-custom-domain.png',
            alt: 'Vercel Domains 页：左侧导航选 Domains，点击右上 Add Existing 填入自定义域名',
        },
        {
            type: 'p' as const,
            parts: [
                'Add Existing 之后，Vercel 立即进入 DNS 验证状态——页面会列出需要到你的 DNS 服务商那里补的记录。上图是 Cloudflare 的场景，根域需要加一条 A 记录（`@` 指向 `216.198.79.1`）；绑 `www` 子域时给的是 CNAME（`www` 指向 `cname.vercel-dns.com`）。填完记录后等 DNS 生效（通常几分钟到几小时），Vercel 自动签发 HTTPS 证书。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-custom-domain-verify.png',
            alt: 'Vercel 域名配置验证页：列出需要到 DNS 平台添加的 A 记录或 CNAME 记录，状态显示 Invalid Configuration 等待 DNS 生效',
        },
        {
            type: 'p' as const,
            parts: [
                '去 DNS 服务商（这里是 Cloudflare）实际补记录：找到你的域名 → 「DNS → 记录」，点 **添加记录**。根域加 A 记录：名称 `@`，内容填 Vercel 给的 IP（上图场景是 `216.198.79.1`），代理状态选「仅 DNS」（灰云朵），保存即可。绑 `www` 子域时选 CNAME，内容填 `cname.vercel-dns.com`，其他保持一致。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-custom-domain-success.png',
            alt: 'Cloudflare DNS 记录页：根域 A 记录 `@` 指向 Vercel 给的 IP，代理状态为仅 DNS（灰云），保存后等待 Vercel 自动验签',
        },
        {
            type: 'p' as const,
            parts: [
                'DNS 生效后，Vercel 的 Invalid Configuration 会自动变成 Valid Configuration，HTTPS 证书通常几分钟内签发完成。域名完全走通后，建议到 Cloudflare 加两条重定向规则做「加固」：DNS 左侧菜单 → **重定向规则** → 创建新的单重定向。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-custom-domain-verified.png',
            alt: 'Cloudflare 重定向规则页：模板一键创建 HTTP→HTTPS 和 WWW→根域的单重定向，加固访问安全与域名统一',
        },
        {
            type: 'p' as const,
            parts: [
                '模板里有两条特别常用：**从 HTTP 重定向到 HTTPS**（强制全站走加密连接，搜索排名也更高）和 **从 WWW 重定向到根**（统一入口，避免重复内容）。两个都从模板创建，规则名称随便写能看懂就行，保存即生效。',
            ],
        },

        {
            type: 'p' as const,
            parts: [
                '回到 Vercel 项目的 「Settings → Domains」，看到自定义域名旁边出现蓝色打勾 + Production 标签，就代表整条链路都通了——DNS 记录被正确解析、HTTPS 证书签发完成、重定向规则也已生效。🎉',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-custom-domain-final.png',
            alt: 'Vercel Domains 最终页：自定义域名与 `.vercel.app` 预览域并排带蓝色打勾 + Production 标签，表示验证通过、HTTPS 已签发',
        },
        {
            type: 'p' as const,
            parts: [
                '区域调整：在项目 「Settings → Functions」 里选部署区域。面向国内读者建议调到新加坡（ap-southeast-1）或香港，晚高峰延迟明显好于默认美东。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-regions.png',
            alt: 'Vercel Project Settings → Functions 页：Asia Pacific 分组下勾选 Hong Kong (East) 或 Singapore (Southeast)，面向国内访问时延迟更友好',
        },
        {
            type: 'p' as const,
            parts: [
                '勾选区域之后点右下 **Save**，Vercel 会弹出蓝色提示 "Updated Function Regions successfully — A new deployment is needed for changes to take effect"。**点 Redeploy** 触发一次重新构建，区域切换才真正生效——否则旧部署还是跑在美东。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-regions-saved.png',
            alt: 'Vercel Functions 页勾选 Hong Kong (East) 后 Save 成功，底部提示需 Redeploy 才生效，右下有 Redeploy 按钮',
        },
        {
            type: 'p' as const,
            parts: [
                '部署跑完后，**用浏览器 DevTools → Network → 刷新页面 → 点开第一个请求的 Response Headers**，找到 `X-Vercel-Id` 这一行。格式是 `边缘 POP::Functions 区域::实例 ID`。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/vercel-verify-region.png',
            alt: '浏览器 DevTools 响应头：X-Vercel-Id 值为 sin1::hkg1::dq b7k-...，说明边缘层命中新加坡，Functions 层命中香港',
        },
        {
            type: 'p' as const,
            parts: [
                '只要看到 `hkg1`（或你选的 `sin1` / `hnd1` 等区域代码），**就说明区域调整生效了**——它代表 Vercel 后端的 Functions/动态计算层跑在你指定的区域。那为什么前半段还会出现 `sin1` 之类的代码？那是 Vercel **边缘 CDN POP**：Vercel 的静态资源和请求入口会自动选离访客最近的边缘节点（边缘层不服从 Functions 区域设置），所以两层代码同时出现完全正常，不用管前半段。',
            ],
        },

        { type: 'h2' as const, text: '四、Cloudflare Pages：生态一体，带宽宽松' },
        {
            type: 'p' as const,
            parts: [
                'Cloudflare Pages 背靠 Cloudflare 的全球 CDN 与同一套后台。网上常说「国内访问最快」，实际体验要打折扣：大陆没有节点时，晚高峰完全可能打到美西，并不保证比 Vercel 快。',
            ],
        },
        { type: 'h3' as const, text: '优点' },
        {
            type: 'ul' as const,
            items: [
                '静态站请求与带宽策略对个人项目很友好（常见说法是静态流量不按传统主机那样掐死；具体以官方配额页为准）。流量突然上来时，比「每月固定 GB、超额就停」更安心。',
                '和 Cloudflare DNS、Workers、R2、Email Routing 等在同一账号里，域名本来就在 Cloudflare 时，绑 Pages 很顺手。',
                '海外访问与全球分发能力强；对「全家桶」运维路径来说，少在多个控制台之间跳。',
            ],
        },
        { type: 'h3' as const, text: '缺点' },
        {
            type: 'ul' as const,
            items: [
                '中国大陆没有 Cloudflare CDN 节点。国内用户访问时，流量常会落到较远节点（例如美国洛杉矶），跨太平洋一来一回，延迟和丢包都会上去——晚高峰尤其明显，有时半天加载不出来。',
                '免费构建次数有上限（常见约每月 500 次）。个人博客一般够用；若 CI 极频繁，要留意次数。',
                '控制台功能多，新手第一次会觉得选项密；熟悉之后反而顺。',
            ],
        },
        {
            type: 'p' as const,
            parts: [
                '适合：已经或准备把域名 NS 交给 Cloudflare、看重无限带宽叙事与 Workers / R2 等配套、读者以海外为主或能接受国内时段波动的人。更完整的「少买服务器」路径见 ',
                { text: 'Cloudflare 全家桶', href: '/digital-infra/cloudflare-free-stack-guide' },
                '。',
            ],
        },
        { type: 'h3' as const, text: '快速部署步骤' },
        {
            type: 'p' as const,
            parts: ['登录 Cloudflare 账户主页，点击 Workers，进入 「Workers & Pages」，点击 「创建应用程序」。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-workers-entry.png',
            alt: 'Cloudflare：账户主页左侧菜单点击 Workers',
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-create-app.png',
            alt: 'Cloudflare：Workers 和 Pages 页点击「创建应用程序」',
        },
        {
            type: 'p' as const,
            parts: ['选择 「Pages」 而非 Workers，点击继续前往 Pages。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-connect-git.png',
            alt: 'Cloudflare：创建 Pages，选择 Connect to Git 关联仓库',
        },
        {
            type: 'p' as const,
            parts: [
                '在「开始使用」页选择 「导入现有 Git 存储库」，点击右侧 「开始使用」 进入 GitHub / GitLab 授权流程（首次需要 OAuth）。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-get-started-git.png',
            alt: 'Cloudflare Pages：选择「导入现有 Git 存储库」并点击开始使用',
        },
        {
            type: 'p' as const,
            parts: [
                '在「选择存储库」页登录并授权你的 GitHub 或 GitLab 账号后，搜索并选中要部署的仓库（第一次绑定后，后续会自动列出仓库）。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-select-repo.png',
            alt: 'Cloudflare Pages：授权 GitHub 后搜索并选中要部署的仓库',
        },
        {
            type: 'p' as const,
            parts: ['选中仓库后点击 「开始设置」，进入构建配置页。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-start-setup.png',
            alt: 'Cloudflare Pages：选中仓库后点击「开始设置」',
        },
        {
            type: 'p' as const,
            parts: ['Cloudflare 会自动填入项目名称（默认跟仓库名一致）和生产分支（一般是 main），核对后点下一步进入构建配置。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-setup-project-name.png',
            alt: 'Cloudflare Pages：确认项目名称和生产分支',
        },
        {
            type: 'p' as const,
            parts: [
                '在构建配置页，Cloudflare 会尝试自动识别框架；若没识别出来或想手动调整：选 「配置构建」，在 「框架预设」 里选对的框架（如 Nuxt、Next.js、Vite），或手动填 「构建命令」（如 `hugo`、`npm run generate`、纯静态可留空）和 「构建输出目录」（常见 `public` 或 `dist`）。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-build-settings.png',
            alt: 'Cloudflare Pages：填构建命令和输出目录，然后保存并部署',
        },
        {
            type: 'p' as const,
            parts: ['保存设置后首次部署，等构建状态变绿（一般几十秒内）。默认得到一个 `项目名.pages.dev` 的预览地址。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-deploy-success.png',
            alt: 'Cloudflare Pages：构建部署成功，出现预览地址',
        },
        {
            type: 'p' as const,
            parts: ['向下滑动页面，找到添加自定义域，点击进去。'],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-add-custom-domain.png',
            alt: 'Cloudflare Pages：向下滑动到自定义域区域并点击添加',
        },
        {
            type: 'p' as const,
            parts: [
                '在 Pages 项目 → 「自定义域」 里绑定你自己的域名（如 `www.example.com`）。Cloudflare 会自动要求该域名 NS 已经指向 Cloudflare；没切 NS 的先回去切。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-custom-domain-1.png',
            alt: 'Cloudflare Pages：点击添加自定义域',
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-custom-domain-2.png',
            alt: 'Cloudflare Pages：输入要绑定的域名',
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-custom-domain-3.png',
            alt: 'Cloudflare Pages：绑定成功后自动签发 HTTPS 证书',
        },
        {
            type: 'p' as const,
            parts: [
                '绑定后几分钟内，Cloudflare 会自动签发 HTTPS 证书并启用橙色代理。之后每次 push 仓库对应分支，Pages 会自动重新构建上线。',
            ],
        },
        {
            type: 'img' as const,
            src: '/images/tutorials/cloudflare-pages-auto-https.png',
            alt: 'Cloudflare Pages：自动签发 HTTPS 证书，启用橙色代理',
        },
        {
            type: 'p' as const,
            parts: [
                '如果还没有把域名 NS 交给 Cloudflare，或者构建时卡在输出目录识别，可对照站内更详细的 Cloudflare 全家桶与 DNS 教程：',
                { text: 'Cloudflare 全家桶', href: '/digital-infra/cloudflare-free-stack-guide' },
                '。',
            ],
        },

        { type: 'h2' as const, text: '五、国内访问：别迷信牌子，看节点和线路' },
        {
            type: 'p' as const,
            parts: ['三家里没有一家在中国大陆有「正经本土 CDN 节点」。所谓国内快慢，本质是：请求落到哪、晚高峰那条跨境线路堵不堵。'],
        },
        {
            type: 'p' as const,
            parts: [
                '实践里，Cloudflare Pages 上的静态站并不保证快。晚高峰时段，访问经常变慢甚至长时间转圈——常见原因是流量被调度到美国洛杉矶一带节点，等于多绕了半个地球，延迟上去、丢包也上去。',
            ],
        },
        {
            type: 'p' as const,
            parts: [
                '反过来，Vercel 上的静态站也不注定慢。把区域选对——例如新加坡或香港——虽然大陆同样没有节点，但物理距离近，晚高峰丢包往往轻很多，打开速度可以明显好于「打到美西」的那条路径。配置不对（区域落在欧美）时，国内体验才会差。',
            ],
        },
        {
            type: 'note' as const,
            text: '选型建议：读者主要在国内、又在意晚高峰稳定性 → 优先试 Vercel，并把区域设到新加坡 / 香港一带，再自己测几晚；要 Cloudflare 生态一体、带宽宽松 → 上 Pages，但别按「国内一定最快」来预期。线路与调度会变，最终以你本机和目标用户网络实测为准。',
        },

        { type: 'h2' as const, text: '六、一张表怎么选' },
        {
            type: 'table' as const,
            headers: ['你的需求', '更倾向', '一句话理由'],
            rows: [
                ['国内读者为主，在意晚高峰速度', 'Vercel（区域选新加坡 / 香港）', '邻近区域，丢包通常轻于打到美西'],
                ['个人博客，海外用户为主', 'GitHub Pages 或 Cloudflare Pages', '稳定省心，或全球 CDN + 生态一体'],
                ['Next.js / Nuxt / 需要 SSR', 'Vercel', '框架友好，预览与部署流程成熟'],
                ['高流量，担心超额限流', 'Cloudflare Pages', '静态托管对流量更友好（以官方为准）'],
                ['开源文档，只想省心', 'GitHub Pages', '学习成本低，和 GitHub 工作流一体'],
                ['日常前端 Demo、PR 预览', 'Vercel', '分支预览方便协作'],
                ['域名已在 Cloudflare，要全家桶', 'Cloudflare Pages', 'DNS / Pages / Workers 同一后台'],
            ],
        },

        { type: 'h2' as const, text: '七、实际踩坑几则' },
        {
            type: 'ul' as const,
            items: [
                [
                    '以为迁到 Cloudflare Pages 就「国内秒开」：非高峰或许还行，晚高峰打到洛杉矶节点时，加载会突然变差。选型别只看白天一次测速。',
                ],
                ['Vercel 默认区域不合适时，国内确实慢；改成新加坡或香港后再测，丢包和首屏往往好一截。配置比换牌子更重要。'],
                ['日常小 Demo、需要预览链接给同事看的前端项目：放 Vercel 很省事——push、预览、合并上线，比 FTP 舒服很多。'],
                ['开源项目文档仍可放 GitHub Pages：读者多为开发者，对国内秒开不那么敏感，稳定性和「跟仓库在一起」反而更重要。'],
            ],
        },

        { type: 'h2' as const, text: '八、晚高峰实测：国内访问速度对比' },
        {
            type: 'p' as const,
            parts: [
                '前面说了不少「感觉」和「参数」，这里上一组实打实的数据。我把同一个静态站（Nuxt 生成的纯 HTML）分别部署到 Vercel（HK 区域）、GitHub Pages、Cloudflare Pages，然后在**晚上 9 点左右**——国内晚高峰最拥堵的时段——用 ITDOG 做全国 330 个监测点的测试。下面三张图是原始结果。',
            ],
        },

        { type: 'h3' as const, text: '1. Vercel（选 HK 区域）：全国平均 91ms' },
        {
            type: 'img' as const,
            src: '/images/tutorials/speed-vercel-night.png',
            alt: 'ITDOG 晚高峰测速 · Vercel (vercel-china.vercel.app)：全国 330 点平均 91ms，地图全绿，华南 78ms 最快、西北 105ms 最慢，三大运营商都在 80-125ms',
        },

        { type: 'h3' as const, text: '2. GitHub Pages：全国平均 143ms' },
        {
            type: 'img' as const,
            src: '/images/tutorials/speed-github-pages-night.png',
            alt: 'ITDOG 晚高峰测速 · GitHub Pages (thezhenfeng.github.io)：全国 330 点平均 143ms，联通 207ms 拖后腿，移动 109ms 相对好',
        },

        { type: 'h3' as const, text: '3. Cloudflare Pages：全国平均 243ms' },
        {
            type: 'img' as const,
            src: '/images/tutorials/speed-cloudflare-pages-night.png',
            alt: 'ITDOG 晚高峰测速 · Cloudflare Pages (vercel-china.pages.dev)：全国 330 点平均 243ms，中西部大量橙色（200ms+），联通爆 412ms，有节点 1000ms+',
        },

        { type: 'h3' as const, text: '对比总结' },
        {
            type: 'p' as const,
            parts: [
                '**Vercel 明显最好**——全国平均 91ms，是 Cloudflare 的 1/2.7、GitHub Pages 的 1/1.6。地图全绿没有任何橙色区域，三大运营商差距也很小（联通 80ms、移动 81ms、电信 125ms），华南甚至到 78ms。关键原因就是前面讲的**把 Functions 区域切到了 Hong Kong**：请求从大陆直飞香港，绕开了美东大循环。',
            ],
        },
        {
            type: 'p' as const,
            parts: [
                '**GitHub Pages 居中**——143ms 不算差，大部分地区还是绿色。但 **联通 207ms** 明显拖后腿，华东 172ms 也偏高。GitHub 没有中国节点，流量全部经美国西海岸或欧洲中转，走得好的时候还行，走不好就抖。',
            ],
        },
        {
            type: 'p' as const,
            parts: [
                '**Cloudflare Pages 最出乎意料**——网上常见「国内最快」的说法，但这次晚高峰实测 **243ms**，是 Vercel 的 2.7 倍。地图中西部（西南、华中、华北）大片橙色 200ms+，联通直接爆到平均 412ms、有节点破 1000ms。原因是 Cloudflare Pages 的静态 CDN 虽然全球节点多，但大陆没有 Cloudflare 自有 POP，晚高峰时请求很可能被路由到美西、日本或东南亚，绕路严重。',
            ],
        },
        {
            type: 'p' as const,
            parts: [
                '**三条结论**：一、**区域选择 > 品牌**——把 Vercel 切到 HK 之后直接甩开另外两家，说明「不是哪家平台快，而是哪家的节点离你读者近」。二、**联通是共同短板**——三家平台的联通都明显劣于移动和电信（Cloudflare 甚至差到 412ms），这是联通国际出口的普遍问题。三、**晚高峰才是真考验**——白天测可能 Cloudflare 还行，但晚上 9 点这个窗口差距一下拉出来了。',
            ],
        },

        { type: 'h2' as const, text: '九、写在最后' },
        {
            type: 'p' as const,
            parts: [
                '没有唯一正确答案，只有更贴合当前场景的选择：国内要晚高峰也稳 → 先试 Vercel 并选邻近区域；要 Cloudflare 生态与宽松流量 → Pages；开源文档与极致省心 → GitHub Pages。牌子不如节点和线路，测过再定比抄结论靠谱。',
            ],
        },
        {
            type: 'p' as const,
            parts: [
                '更关键的一点：反正起步都是免费档，先选一个用起来。平台之间切换多半是改 DNS 和重新连一次仓库，一小时内往往能搬完。先上线，不满意再换，比纠结参数表更有用。',
            ],
        },
        { type: 'h2' as const, text: '十、相关入口' },
        {
            type: 'ul' as const,
            items: [
                [{ text: 'GitHub Pages 文档', href: 'https://docs.github.com/pages' }],
                [{ text: 'Vercel', href: 'https://vercel.com' }],
                [{ text: 'Cloudflare Pages', href: 'https://pages.cloudflare.com' }],
                ['站内：', { text: '2026 免费建站一条龙', href: '/guides/free-site-pipeline-guide' }],
                ['站内：', { text: 'Vercel 国内访问优化', href: '/guides/vercel-china-speed-guide' }],
                ['站内：', { text: '网站运行机制与上线部署', href: '/guides/website-deploy-guide' }],
                ['站内：', { text: 'Cloudflare 全家桶', href: '/digital-infra/cloudflare-free-stack-guide' }],
                ['站内：', { text: '建站攻略 · 网站部署', href: '/digital-infra' }],
            ],
        },
        {
            type: 'p' as const,
            parts: [
                '产品名称、免费额度与控制台文案可能随时调整。绑定域名、开通构建前，请以各平台官方文档与配额页为准。本页仅供信息对照，不构成选型或购买承诺。',
            ],
        },
    ],
};
