# LIN｜文旅投资运营

把在地文化，讲成能走远的故事。

本网站已填入用户提供的个人职业方向、三项核心能力、理念、兴趣与公开邮箱。个人经历与作品仍待补充，作品图均是原创三色涂鸦占位，不代表真实经历或合作案例。没有客户背书、电话号码、订阅接口、分析追踪或第三方业务脚本。

## 本地运行

```sh
npm ci
npm run dev
```

打开终端输出的地址（通常为 http://localhost:3000）。已安装依赖时直接运行 `npm run dev` 即可。建议 Node.js 24 LTS；依赖版本与 lockfile 已固定。

```sh
npm run typecheck
npm run build
npm run start
```

`dev` 启动开发服务，`typecheck` 检查 TypeScript，`build` 生成生产构建，`start` 启动生产服务。Google Fonts 在构建时需要网络；浏览器使用构建产物中自托管的字体，不会向 Google 请求字体。

## 源码目录

```text
naive-studio/
├── .gitignore
├── README.md
├── package.json
├── package-lock.json
├── next.config.ts
├── next-env.d.ts
├── tsconfig.json
├── postcss.config.mjs
├── app/
│   ├── layout.tsx          # 中文语言、SEO metadata、自托管字体
│   ├── icon.svg            # 三色 LIN 浏览器图标
│   ├── globals.css         # 三色变量、正文回退字体、全局降级
│   ├── page.tsx            # 个人内容、各版块、画廊滚动逻辑
│   └── page.module.css     # 稚拙皮肤、响应式、LIN 开场动画
└── public/doodles/
    ├── project-01.svg
    ├── project-02.svg
    ├── project-03.svg
    ├── project-04.svg
    ├── project-05.svg
    ├── project-06.svg
    ├── project-07.svg
    └── project-08.svg
```

`node_modules/`、`.next/`、`*.tsbuildinfo` 为安装或构建产物，不应上传仓库。技术栈为 Next.js App Router、TypeScript、Tailwind CSS v4 和 CSS Modules；通用布局使用 Tailwind，独立视觉与动画在 CSS Module。

## 个人内容与待补充事项

| 版块 | 当前内容 | 后续可补充 |
| --- | --- | --- |
| 首页 | LIN / 文旅投资运营；把在地文化，讲成能走远的故事 | 已可使用 |
| 核心能力 | 文化资源研判；市场与客群洞察；内容策划与方案呈现 | 已可使用 |
| 关于我 | 个人经历待补充；已给出的能力方向概述 | 两段真实经历或背景介绍 |
| 理念 | 价值探索、开发保护、可持续传播 | 可进一步明确理念描述 |
| 作品 | 8 个“待补充 · 占位插画”卡片 | 项目名、年份、职责、简介、可公开的展示素材 |
| 兴趣 | 手工制作 / HANDMADE | 未来可加入手工作品 |
| 联系 | linyang3639@163.com | 社交平台链接（可选） |
| 页脚 | LIN、职业方向、页内导航、版权 | 已可使用 |

修改正文主要在 `app/page.tsx`，三项能力集中在文件顶部的 `abilities` 数组。修改网页标题与搜索摘要在 `app/layout.tsx`。点击“写封邮件”调用访客的邮件客户端，不会自动发送邮件，也不需要后端。原演示订阅框已移除。

## 视觉与字体

唯一调色板在 `globals.css`：

```css
--bg: #f4fbc3;
--surface: #e9dbf4;
--ink: #886896;
--body-ink: #664e73;
```

前三色用于平涂背景、卡片、大标题和描边，允许的深紫用于正文。SVG 只使用前三色。非对称圆角、粗描边、轻微旋转与夸张圆胖图案构成剪纸涂鸦感，没有渐变和阴影。

英文大字与 LIN 使用 Fredoka，英文正文使用 Nunito，手写英文点缀使用 Caveat；中文标题使用 ZCOOL KuaiLe（站酷快乐体），均通过 next/font/google 在构建时下载并自托管。中文正文使用系统中文字体回退，避免下载额外的大体积正文字库；不同系统的正文会略有差异。`lang=zh-CN` 已设置，中文标题另有行长与字号断点。

## 动效与响应式

- **LIN 开场**：三张字母剪纸依次弹入，延迟 0.12/0.28/0.44 秒，稍带弹性；1.9 秒开始淡出上移，约 2.45 秒结束。使用纯 CSS，不依赖 JS 计时或字体加载事件。装饰层 aria-hidden、不拦截交互；完整打开或刷新播放一次，页内导航不重播。
- **核心能力预览**：hover 或键盘聚焦能力行显示本地涂鸦，使用弹性 cubic-bezier 与 ±3° 旋转；触屏可直接跳至关于区。
- **作品画廊**：桌面外层高 260svh，内层 sticky 固定一个视口。被动滚动监听配合 requestAnimationFrame 计算进度，写入 `--progress`；四列根据索引从 `clip-path: inset(100% 0 0)` 揭示到 `inset(0)`。每列两张卡片。
- **移动端画廊**：≤700px 使用按编号排列的两列自然网格，取消 sticky 和裁切。
- **兴趣跑马灯**：两组宽度相同的内容，translateX(0) 到 translateX(-50%)，28 秒 linear infinite；重复组 aria-hidden，提供暂停/播放按钮。只有“手工制作”这一项真实兴趣，不以重复图案暗示多个客户。
- **联系区定格动画**：星形涂鸦使用 step-end 在四个角度间切换。
- **减少动态效果**：prefers-reduced-motion 隐藏开场、停止动画/过渡、取消平滑滚动与 pin，直接展示全部作品；跑马灯变静态换行列表并移除重复组。
- **无脚本**：scripting:none 规则取消画廊裁切，作品仍可见。

所有图片通过 next/image 引用 public/ 本地 SVG。SVG 是矢量占位，通常直接由 Next.js 提供，不走位图缩放优化。提供键盘焦点、跳转正文链接和图片替代文字。

## Vickylam21：逐步部署到 Vercel

### 第一步：创建 GitHub 仓库

打开 https://github.com/new ，使用 Vickylam21 个人账号：

1. Owner 选 `Vickylam21`。
2. Repository name 填 `lin-portfolio`（如果已被占用，可换名）。
3. 选择 Private，源码无需公开也能部署网站。
4. 不添加 README、.gitignore、License：本项目已有对应文件，不要自动生成冲突版本。
5. 点击 Create repository。创建后把仓库链接发回当前聊天。

### 第二步：上传源码

下载交付 ZIP，解压后进入 `naive-studio` 文件夹。若使用 GitHub 网页上传，上传该目录里面的文件与 `app`、`public` 文件夹，使 `package.json` 直接位于仓库根目录，不要上传整个 ZIP。注意确保 `.gitignore` 也上传。不要上传 node_modules 或 .next。

也可在本地项目目录执行：

```sh
git init
git add .
git commit -m "Create LIN personal website"
git branch -M main
git remote add origin https://github.com/Vickylam21/lin-portfolio.git
git push -u origin main
```

需要由本人完成 GitHub 登录；如果 Git 尚未配置提交身份，按 Git 的提示设置你想用于提交的名称和邮箱。不要把密码或访问令牌发到聊天。

### 第三步：注册 Vercel 并导入

1. 打开 https://vercel.com/signup ，可选择 Continue with GitHub，使用 Vickylam21 登录。注册过程中的条款由本人阅读确认。
2. 完成账号设置后选择 Add New → Project，导入 `lin-portfolio`。
3. 如果列表看不到仓库，检查 Vercel 的 GitHub 仓库访问设置，仅选择这个仓库即可。
4. 确认以下设置：

| 设置 | 值 |
| --- | --- |
| Framework Preset | Next.js |
| Root Directory | 仓库根目录（如果按第二步上传） |
| Install Command | npm ci |
| Build Command | npm run build |
| Output Directory | 保持 Next.js 自动默认，不要手动改为 public/out |
| Node.js Version | 24.x（与本地构建环境一致） |
| Environment Variables | 无必填项；可选 NEXT_TELEMETRY_DISABLED=1 禁用构建工具统计 |

5. 点击 Deploy，等待构建成功。以 Vercel 实际返回的地址为准，不能提前保证项目名对应的网址可用。

### 第四步：检查网址与可选域名

打开返回的网址，检查 LIN 动画、中文、手机布局、邮箱链接与作品占位说明。Vercel 的项目网址即可用于首次分享；自有域名可以稍后绑定。需要时进入 Project → Settings → Domains 添加你拥有的域名，并在域名服务商处按 Vercel 当前显示的 DNS 记录配置；不要照抄固定 IP。HTTPS 会在配置生效后由平台处理。

之后向 main 推送更新会触发新部署。此交付没有代为创建远端仓库、注册账号、发布网站或购买域名。

资料：[GitHub 创建仓库](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)、[Vercel 与 GitHub](https://vercel.com/docs/git/vercel-for-github)、[构建配置](https://vercel.com/docs/builds/configure-a-build)。这些是开发说明链接，不出现在网站页面。

## 本次验证

- TypeScript 独立检查与 Next.js 生产构建均通过，首页静态预渲染。
- 浏览器确认 1440px 桌面和 320px 窄屏文档宽度等于视口宽度，中文标题未横向溢出。
- 页内导航指向现有版块；邮箱链接为用户提供的公开邮箱；八张作品卡均保留待补充说明。
- 页面旧 Lorem ipsum、虚拟客户与示例邮箱已清除。LIN 开场动画保留。
- 减少动态效果保留代码降级，本轮未通过系统设置重新实测。
