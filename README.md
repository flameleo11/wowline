# Saltline

单文件网页游戏：集装箱码头自由探索版（扩展地图与外围集装箱堆场）。
整个游戏打包为一个 HTML 文件，无外部依赖，可直接双击打开。

## 在线访问

| 入口 | 地址 | 状态 |
|---|---|---|
| 主入口（已验证可用） | https://37q6yvkdrsbxkoqnntz.traesite.cn | 线上 HTTP 200 |
| GitHub Pages | https://flameleo11.github.io/wowline/ | 待启用，见下方说明 |

> GitHub Pages 当前返回 404，需在仓库设置中开启一次：
> Settings → Pages → Source 选 `Deploy from a branch` → Branch 选 `main`、目录选 `/ (root)` → Save。
> 开启后每次 push 到 `main` 会自动重新发布，入口即上表中的 Pages 地址。

## 目录结构

```
index.html            发布入口（与 dist/saltline.min.html 内容一致）
dist/saltline.min.html 构建产物，对外发布就是这个文件
src/head.html         页面头部（样式、容器、启动脚本挂载点）
src/game.js           游戏主逻辑
src/tail.html         页面尾部
tools/build.mjs       组装未压缩单文件
tools/minify.mjs      用 terser 压缩后组装发布文件
tools/serve.mjs       本地静态服务器，用于测试
```

## 本地运行

```
node tools/serve.mjs
# 打开 http://127.0.0.1:8790/
```

## 构建发布文件

```
npx --yes terser@5.38.1 src/game.js -o dist/game.min.js --compress --mangle
node tools/minify.mjs
```

产物为 `dist/saltline.min.html`。

## 更新线上内容

1. 修改 `src/` 下的源码
2. 执行上面的构建命令生成 `dist/saltline.min.html`
3. 复制覆盖根目录入口文件：`copy dist\saltline.min.html index.html`
4. 提交并推送

```
git add -A
git commit -m "更新内容说明"
git push origin main
```

推送后 GitHub Pages（启用后）自动重新发布。

## 远程仓库

```
origin  git@github.com:flameleo11/wowline.git
gitee   git@gitee.com:flameleo11/saltline-min.git
```

第一行为主仓库（发布源），第二行为原始 Gitee 仓库。
