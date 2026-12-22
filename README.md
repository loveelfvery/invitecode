# AI时代自救方舟 · Hero Neo · 内推码与返现说明

黑金风格静态站点，用于汇总 Hero Neo 维护的内推码与平台入口，适合托管在 **GitHub Pages**。

## 本地预览

因使用 `fetch` 加载 JSON，需通过本地 HTTP 服务打开（不要直接双击 `index.html`）：

```bash
# Python 3
python -m http.server 8080

# 或 Node.js
npx --yes serve .
```

浏览器访问：<http://localhost:8080>

## 发布到 GitHub Pages

线上地址：**https://loveelfvery.github.io/invitecode/**

```bash
npm run deploy:pages
```

脚本会把静态资源推到 `gh-pages` 分支。仓库 **Settings → Pages** 选择分支 **`gh-pages`**、目录 **`/ (root)`**。详细说明见 [DEPLOY.md](./DEPLOY.md)。

## 维护邀请码

平台数据在 [`data/platforms.json`](data/platforms.json)，新增或修改字段后刷新页面即可。

当前已录入（与 `邀请码清单.txt` 一致）：

| 平台 | 链接 | 邀请码 |
| --- | --- | --- |
| 阿里 · 晓天睿士 | https://www.siriser.com/ | `uf3e3rg5` |
| 腾讯 · 智囊团 | https://experthub.tencent.com/ | `PU3Y8P` |
| Talents AI | https://www.talents-ai.com/i/CFM2S8?s=dashboard&sid=pmgdNzBZAyXq | `CFM2S8` |
| Bencher AI | https://bencherai.com/invitation?ref=AQMQU6 | `AQMQU6` |
| 字节 · Xpert | https://corexpertdata.com/x/lb-CCfnW9t | `CCfnW9` |
| Elite AI | https://eliteai.appen.com.cn/i/NT57R2 | `NT57R2` |
| 知乎 · 识界 | https://expertdata.zhihu.com/ | 暂未开放邀请 |
| 百度 · 一言标注 | https://wenxinexpert.baidu.com/ | 暂未开放邀请 |

复制 `platforms.json` 中任意一条对象并按同样字段追加即可扩展更多平台。

## 站点文案与联系方式

编辑 [`data/site.json`](data/site.json) 可修改首页标题、描述及微信/邮箱展示。

## 目录结构

```
├── index.html
├── css/main.css
├── js/app.js
├── data/
│   ├── platforms.json
│   └── site.json
├── 邀请码清单.txt
└── README.md
```

## 许可说明

本站仅供个人内推信息整理展示；各平台规则与收益以官方为准。