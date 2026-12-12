# LIN｜文旅投资运营

把在地文化，讲成能走远的故事。

## 公开网站

https://vickylam21.github.io/lin-portfolio/

当前通过 GitHub Pages 发布根目录的 index.html，不需要 Vercel 或 npm 构建。CSS、JavaScript、字体和三色涂鸦全部内嵌；直接下载 index.html 后也可以在浏览器打开。

发布设置：Settings → Pages → Deploy from a branch → main → / (root)。.nojekyll 禁用 Jekyll 构建。后续更新 index.html 并提交到 main 会触发重新发布。

## 内容与交互

文旅投资运营；文化资源研判、市场与客群洞察、内容策划与方案呈现；价值探索、开发保护、可持续文化传播；兴趣为手工制作。联系邮箱：linyang3639@163.com。个人经历和八个作品仍待补充，图片均为三色占位插画。

保留 LIN 剪纸弹出开场、服务预览、桌面逐列滚动画廊、兴趣跑马灯及暂停按钮、联系区定格动画。移动端使用自然两列画廊；减少动态效果模式停用动画并展示全部项目。

## 源码说明

原来的 app/、public/、package.json 与 Next.js 配置保留为开发源码，GitHub Pages 不会执行它们。修改 app/page.tsx 不会自动更新发布的 HTML；请更新 index.html 或重新生成后上传。原开发版仍可使用 npm ci 和 npm run dev。

配色：#f4fbc3、#e9dbf4、#886896，正文 #664e73。字体 Fredoka、Nunito、Caveat、ZCOOL KuaiLe 的开源许可见 FONT-LICENSES.txt，HTML 注释中也保留许可。
