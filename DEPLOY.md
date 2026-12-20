# invitecode · GitHub 与 Pages 托管

## 当前线上地址（GitHub Pages）

**https://loveelfvery.github.io/invitecode/**

更新静态页：**`npm run deploy:pages`** → 约 1～2 分钟生效。

---

## 仓库

- GitHub：<https://github.com/loveelfvery/invitecode>
- 分支：`main` 为源码；`gh-pages` 为 Pages 发布分支（由部署脚本推送）
- 本机路径：`d:\workbuddywork\invitecode`

克隆：

```powershell
git clone https://github.com/loveelfvery/invitecode.git
cd invitecode
```

---

## 日常更新

```powershell
cd d:\workbuddywork\invitecode
# 改 data/platforms.json、data/site.json 等
git add -A
git commit -m "更新内推码"
git push origin main
npm run deploy:pages
```

---

## Pages 设置（首次或换分支时需核对）

仓库 **Settings → Pages**：

| 项 | 值 |
|----|-----|
| Source | **Deploy from a branch** |
| Branch | **`gh-pages`** / **`/ (root)`** |

若曾用 `main` 根目录发布，请改为 `gh-pages`，与 personal-site（hero-neo）一致。

---

## 本地预览

```powershell
cd d:\workbuddywork\invitecode
python -m http.server 8080
# 浏览器打开 http://localhost:8080
```