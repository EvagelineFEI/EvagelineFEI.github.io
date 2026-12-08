# Yufei Li (李俞菲) · Botanical Linen Personal Homepage & Blog

从 `fei.host.sophylee.top` 完整迁移并原创设计的**亚麻压花纸灯风格**静态个人学术主页与博客，基于 Vite + React + TypeScript 构建，原生兼容 GitHub Pages（`EvagelineFEI.github.io` 根域名及任意子路径仓库），内置全站中英双语切换、KaTeX 公式、代码高亮与学术 SEO 元数据。

---

## 目录

1. [本地运行与预览](#一本地运行与预览)
2. [如何更新个人主页（About Me 与首页名片）](#二如何更新个人主页about-me-与首页名片)
3. [如何更换头像与添加图片素材](#三如何更换头像与添加图片素材)
4. [如何发布新博客文章](#四如何发布新博客文章)
5. [如何更新「论文-项目介绍」专栏](#五如何更新论文-项目介绍专栏)
6. [如何部署到 GitHub Pages（github.io）](#六如何部署到-github-pagesgithubio)
7. [如何让搜索「Yufei Li HKUST」的人找到你的主页（SEO 实战指南）](#七如何让搜索yufei-li-hkust的人找到你的主页seo-实战指南)

---

## 一、本地运行与预览

需要电脑已安装 Node.js（推荐 v20+）：

```bash
# 首次运行安装依赖
npm install

# 启动本地热更新开发预览（默认 http://localhost:5173）
npm run dev

# 编译生产静态文件（输出到 dist/）
npm run build

# 预览生产构建结果
npm run preview
```

---

## 二、如何更新个人主页（About Me 与首页名片）

所有个人简介、最新动态、论文、奖项、技能和爱好都集中在同一个文件：

- 文件路径：**`src/data/about.ts`**

该文件分为两部分：

1. **`PROFILE`（控制首页拍立得头像、竖版名片卡、下滑后的左侧栏与社交链接）**：
   - `nameEn` / `nameZh`：中英文姓名
   - `avatar`：头像路径（默认 `"upload/feifei_1.jpeg"`）
   - `roleEn` / `roleZh`：身份与院系
   - `taglineZh` / `taglineEn`：签名诗句
   - `researchTags`：研究方向关键词（中英对照）
   - `socials`：GitHub、Google Scholar、OpenReview、LinkedIn、Email 链接

2. **`ABOUT_FULL`（控制 `/#/about` 个人介绍详情页的全部内容）**：
   - `bioParagraphsEn` / `bioParagraphsZh`：关于我的完整中英文段落（支持简单 HTML 如 `<strong>`、`<a>`）
   - `news`：最新动态数组（把较早的新闻加上 `older: true`，会自动收纳到「更早动态」折叠区）
   - `publications`：发表论文列表，按 `period: 'phd' | 'phd-other' | 'undergrad'` 自动分组
   - `awards`：项目与竞赛获奖列表
   - `skills`：语言与科研工程技能
   - `hobbies`：艺术、运动、心理学等兴趣爱好

> 改完 `src/data/about.ts` 后，本地运行 `npm run dev` 即可实时看到中英文双版效果；推送到 GitHub 后约 1 分钟自动上线。

---

## 三、如何更换头像与管理文章图片

项目采用**按用途 + 按文章分目录**的清晰图片管理结构，所有图片统一放在 `public/images/` 下：

```text
public/images/
├── profile/                    # 个人头像（feifei_1.jpeg）
├── covers/                     # 多篇复用的公共封面图库（宇宙好美、苏打绿、春天-冬天等）
└── posts/
    ├── from-gpt2-to-kimi3-explained/           # 每篇文章一个独立小目录（目录名 = 文章 slug）
    ├── ppo-grpo-shu-xue-he-dai-ma-jiao-du-de-xue-xi/
    ├── 1711812351410/                          # 《布洛格的第一天》摄影配图
    └── <你的新文章slug>/                        # 新文章图片直接放这里！
```

### 1. 更换个人头像
- **方式 A（最省事）**：直接用新照片覆盖 `public/images/profile/feifei_1.jpeg`（保持同名即可，首页拍立得、左侧栏、About 页面会自动同步更新）。
- **方式 B（使用新文件名）**：把新照片放进 `public/images/profile/`（例如 `avatar_2027.jpg`），然后修改两处：
  1. `src/data/about.ts` 中的 `avatar: 'images/profile/avatar_2027.jpg'`
  2. `index.html` 中 `og:image` 与 JSON-LD `image` 字段

### 2. 为某篇文章修改或添加图片（支持 `./图片名` 简写！）
每篇文章对应一个与 `slug` 同名的小文件夹 `public/images/posts/<slug>/`：
- **修改旧图**：直接打开 `public/images/posts/<这篇文章的slug>/`，替换同名图片即可，文章代码一行都不用改。
- **添加新图**：把图片放入 `public/images/posts/<slug>/`（如 `fig1.png`），在文章里直接写**相对简写 `./fig1.png`**，渲染器会自动映射到该文章的专属图片目录：
  - 封面用该文章自己的图：`cover: "./cover.jpg"`
  - 封面复用公共图库：`cover: "images/covers/宇宙好美.jpg"`（不想设封面可填 `cover: null`）
  - 正文插图：`![架构图](./fig1.png)`

> 正文中的图片会自动支持**点击放大灯箱预览**，且无论部署在根路径还是子路径都能正常加载。

---

## 四、如何发布新博客文章

所有博客文章以独立的 `.md` 文件存放在 **`src/content/posts/`** 目录下。系统会自动扫描该目录并按 `date` 由新到旧排序，**无需手动修改任何路由或索引文件**。

### 发布步骤

1. 在 `src/content/posts/` 下新建一个 `.md` 文件，文件名建议用英文短横线，例如 `2026-neural-db-notes.md`。
2. 如文章有配图，在 `public/images/posts/` 下建一个同名文件夹 `public/images/posts/2026-neural-db-notes/`，把封面和插图放进去。
3. 在 `.md` 文件顶部写上 Frontmatter 元数据，下面直接写 Markdown 正文：

```markdown
---
slug: "2026-neural-db-notes"
title: "神经网络数据库学习笔记"
titleEn: "Notes on Neural Databases"
date: "2026-12-08"
readingMinutes: 10
categories: ["tech"]
originalCategories: ["技术库存"]
cover: "./cover.jpg"
excerpt: "一句话中文简介，会显示在首页时间流和子分类卡片上。"
excerptEn: "A concise English summary displayed when viewing in EN mode."
---

## 一、背景介绍

这里直接写标准 Markdown 内容，支持：

- **数学公式（KaTeX）**：行内公式 `$E = mc^2$`，行间公式：
  $$
  \mathcal{L}(\theta) = -\mathbb{E}_{(x,y)\sim\mathcal{D}}[\log p_\theta(y \mid x)]
  $$
- **代码高亮**：支持 Python / C++ / SQL / Java / Bash / JS / TS 等语言。
- **自动生成目录**：正文里的 `#`、`##`、`###` 标题会自动生成右侧目录卡片并支持点击跳转。
- **本地图片（直接相对路径简写）**：`![架构图](./fig1.png)`（自动读取 `public/images/posts/2026-neural-db-notes/fig1.png`）。
```

### 可用的 `categories` 分类标识
一篇博客可以属于一个或多个分类：
- `"tech"` → **技术库存**（叶片排布）
- `"philosophy"` → **学不完的哲理**（银杏叶簇）
- `"life"` → **生活与诗**（盛开花朵）

> 首页下滑后的时间流会自动包含 `src/content/posts/` 中的全部文章，并自动分页（每页 5 篇）。

---

## 五、如何更新「论文-项目介绍」专栏

首页第四片叶子 **「论文-项目介绍 / Papers & Projects」** 对应的数据文件是：

- **`src/data/papers.ts`**

新增论文或开源项目时，按现有格式在 `PAPER_PROJECT_POSTS` 数组最前面添加一条记录即可（支持封面图、摘要、完整 HTML/Markdown 详情、外部论文 PDF / Hugging Face / GitHub 链接）。建议同时把该论文同步添加到 `src/data/about.ts` 的 `publications` 列表中。

---

## 六、如何部署到 GitHub Pages（github.io）

> **强烈建议使用「个人主页仓库」命名：`EvagelineFEI.github.io`**
> 这样你的主页地址就是最简洁、最权威的 **`https://evagelinefei.github.io/`**，对学术个人主页和 Google 搜索排名最友好。

### 首次部署步骤（约 3 分钟）

1. **在 GitHub 新建公开仓库**
   - 登录 GitHub（账号 `EvagelineFEI`）→ 点击右上角 `+` → **New repository**
   - Repository name 填写：**`EvagelineFEI.github.io`**（必须与用户名完全一致，大小写不敏感）
   - 选择 **Public**，**不要勾选** Initialize with README / .gitignore，直接点击 **Create repository**。

2. **在本地项目目录初始化 Git 并推送代码**
   打开终端，进入 `/Users/libeibei/Downloads/code/fei_blog`，依次执行：

   ```bash
   git init
   git add .
   git commit -m "feat: launch botanical linen homepage and blog"
   git branch -M main
   git remote add origin https://github.com/EvagelineFEI/EvagelineFEI.github.io.git
   git push -u origin main
   ```

3. **开启 GitHub Actions 自动部署**
   - 打开仓库页面 → 点击顶部 **Settings** → 左侧栏选择 **Pages**
   - 在 **Build and deployment → Source** 下拉框中，选择 **`GitHub Actions`**（不要选 Deploy from a branch）。
   - 项目已内置 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)，推送到 `main` 后会自动运行构建与部署。

4. **等待上线**
   - 点击仓库顶部的 **Actions** 标签页，等待 `Deploy Blog to GitHub Pages` 变为绿色勾号（约 1 分钟）。
   - 访问 **`https://evagelinefei.github.io/`** 即可看到上线后的博客！

### 日常更新上线流程
以后每次修改个人简介、更换照片或发布新文章，只需三行命令：

```bash
git add .
git commit -m "post: add new article"
git push
```
GitHub Actions 会自动重新编译并更新网站，无需手动上传 `dist/`。

> **如果未来想换用自定义域名**（例如 `yufeili.me` 或 `fei.sophylee.top`）：在仓库 `Settings → Pages → Custom domain` 填写域名并在 DNS 添加 CNAME 指向 `evagelinefei.github.io`，同时把 `index.html`、`public/robots.txt`、`public/sitemap.xml` 中的 URL 替换为新域名即可。

---

## 七、如何让搜索「Yufei Li HKUST」的人找到你的主页（SEO 实战指南）

仅部署到 `github.io` 后，Google 不会立刻自动发现新站点，通常需要完成下面 **3 步核心动作**，就能在 1～2 周内被稳定收录并逐步排到首页前列：

### 第 1 步：站内学术 SEO（本项目已为你自动配好 ✅）
- **`index.html`** 已设置精准学术标题 `Yufei Li (李俞菲) - PhD Student, CSE@HKUST`、包含 `HKUST / Yangqiu Song / Neural Database / NGDBench / GPTuner` 的 `description` 与 `keywords`。
- 已内置 **Schema.org `Person` JSON-LD 结构化数据**，明确告诉 Google 你的姓名、HKUST 所属机构、SCU 校友背景、研究领域及 Google Scholar / OpenReview / GitHub / LinkedIn 同一人关联（`sameAs`）。
- 已内置 `<noscript>` 爬虫可读摘要、`public/robots.txt` 与 `public/sitemap.xml`。

### 第 2 步：在 Google Search Console 主动提交收录（最关键！）
1. 访问 **[Google Search Console](https://search.google.com/search-console)** 并用 Google 账号登录。
2. 点击左上角 **「添加资源 (Add property)」** → 选择右侧 **「网址前缀 (URL prefix)」** → 输入 **`https://evagelinefei.github.io/`**。
3. 验证所有权：选择 **HTML 标记（HTML tag）** 验证方式，复制 Google 给你的 `<meta name="google-site-verification" content="..." />`，替换 `index.html` 中对应的那一行后 `git push` 上线，再回到 Search Console 点击「验证」。
4. 验证成功后：
   - 在左侧栏点击 **「站点地图 (Sitemaps)」** → 输入 `sitemap.xml` → 点击提交。
   - 在顶部搜索框输入 `https://evagelinefei.github.io/` → 点击 **「请求编入索引 (Request Indexing)」**。
5. （可选）同时在 **[Bing Webmaster Tools](https://www.bing.com/webmasters)** 直接一键导入 Google Search Console，顺带覆盖 Bing / DuckDuckGo / ChatGPT 搜索。

### 第 3 步：高权重学术外链（决定「Yufei Li HKUST」排名的核心因素！）
Google 判断某网页是不是「真正的 Yufei Li @ HKUST 主页」，最看重的是来自**权威学术站点的反向链接（Backlinks）**。上线后请第一时间把 **`https://evagelinefei.github.io/`** 填到以下位置：

1. **HKUST 课题组 / 院系主页（权重最高 ⭐⭐⭐）**：请导师/实验室管理员把 [Prof. Yangqiu Song 主页](https://www.cse.ust.hk/~yqsong/) 或 KnowComp 实验室成员列表里你名字对应的链接更新为 `https://evagelinefei.github.io/`（`.edu.hk` 域名背书极强）。
2. **Google Scholar 个人主页**：编辑个人资料 → 将 **Homepage** 设为 `https://evagelinefei.github.io/`。
3. **OpenReview 个人资料**：在 Personal Links → **Homepage** 填入 `https://evagelinefei.github.io/`。
4. **GitHub 个人主页**：Profile → Edit profile → **Website** 填入 `https://evagelinefei.github.io/`，并在代表性项目（如 `NGDBench`）与 Hugging Face 数据集页面放上作者主页链接。
5. **LinkedIn / ORCID / Semantic Scholar**：同样补充个人主页链接。
6. **旧博客过渡（如仍保留 `fei.host.sophylee.top`）**：在旧博客首页或 About 页顶部加一句提示链接指向 `https://evagelinefei.github.io/`，可平滑传递旧站权重。

完成以上 3 步后，通常 **3～10 天**内搜索 `site:evagelinefei.github.io` 就能看到收录结果；随着外链生效，搜索 **`Yufei Li HKUST`** 就会把你的新主页推向前列！

---

## 八、留言与评论系统（漂流瓶叶笺 + 可选云端全站互通）

- **历史评论已全部保留**：旧站 `fei.host.sophylee.top` 的 7 条历史读者评论与 2 条回复已永久迁移到 `src/data/comments.ts`，同时展示在对应文章底部与 `/#/guestbook` 留言叶子云的「文章留言」分类中。
- **开箱即用**：目前访客无需登录即可点击首页「留言（信封）」或文章底部按钮打开**鹅毛笔漂流瓶信笺**写留言（署名与联系方式可选），提交后立即出现在叶子云与对应文章下（本机 `localStorage` 保存）。
- **如何开启免费云端全站互通（让所有访客互相看到彼此的新留言）**：
  项目已内置零依赖 **Supabase** 接口（见 `src/data/commentStore.ts`），只需 3 分钟免费开通：
  1. 注册免费 [Supabase](https://supabase.com/) 项目，在 SQL Editor 运行一次建表语句：
     ```sql
     create table public.guestbook_messages (
       id text primary key,
       kind text not null check (kind in ('article', 'random')),
       post_slug text,
       author text,
       contact text,
       content text not null,
       created_at timestamptz not null default now()
     );
     alter table public.guestbook_messages enable row level security;
     create policy "public read" on public.guestbook_messages for select using (true);
     create policy "public insert" on public.guestbook_messages for insert with check (char_length(content) > 0 and char_length(content) <= 2000);
     ```
  2. 获取 Supabase 连接信息（**不需要手动新建密钥**，建完项目会自动生成）：
     - 在 Supabase 左侧进入 **Project Settings → Data API**（或 **API**），复制 **Project URL**（形如 `https://xxxxxx.supabase.co`）。
     - 在 **Project Settings → API Keys** 中复制 **Publishable key**（`sb_publishable_...`）或 Legacy 中的 **`anon` public** key（`eyJ...`）均可——**切勿**使用 `secret` / `service_role` 密钥。
  3. 在 GitHub 仓库页面进入 **Settings → Secrets and variables → Actions → Repository secrets → New repository secret**，新增以下两个 Secret：
     - `VITE_SUPABASE_URL`：粘贴上一步的 Project URL
     - `VITE_SUPABASE_ANON_KEY`：粘贴上一步的 Publishable key（或 `anon` public key）
  4. `.github/workflows/deploy.yml` **已经预先配置好读取这两个环境变量**，无需修改代码；只需重新 push 或在 GitHub **Actions** 页面点击 **Run workflow** 重新部署即可全站实时互通！
