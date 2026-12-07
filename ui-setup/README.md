# UI 稿独立仓库 · 搭建指南（一次性）

## 架构总览

```
UI 独立仓库（UI 有完全控制权）          主仓库 fancy-salad-5440
┌─────────────────────────┐           ┌─────────────────────────┐
│ UI 写 HTML / push main  │──Action──▶│ /ui/ 子目录（自动同步） │
│ 可以先独立预览再同步     │           │ index.html 加了 Tab 指向│
└─────────────────────────┘           └─────────────────────────┘
  物理隔离：UI 完全碰不到主仓库
```

## 🟢 你要手动做的事（一次性，约 15 分钟）

### 第 1 步：创建 UI 独立仓库

1. GitHub 上新建一个空仓库，比如叫 `ui-design-docs`（名字随意）
2. **不要**勾选任何初始化文件（README、.gitignore 都不要）
3. 仓库设为 **Private**（推荐），避免 UI 稿被公开浏览

### 第 2 步：生成 GitHub PAT（用于 Action 推主仓库）

1. 打开 https://github.com/settings/tokens/new
2. Note 填 `UI-Sync-Bot`
3. Expiration 选 `No expiration`（或 90 天，到期记得续）
4. **勾选 `repo` 权限**（仅此一个）
5. 生成后**立刻复制保存**——只显示一次

> ⚠️ 安全提示：这个 PAT 有权限 push 到你所有仓库。生产环境建议用 Fine-grained token 只授权 `fancy-salad-5440` 一个仓库、只有 Contents: Read and write 权限。

### 第 3 步：配置主仓库 branch protection

> 目的：即使 PAT 有 push 权限，也通过分支保护加一层保险

1. 主仓库 → Settings → Branches → Branch protection rules
2. 如果还没建保护：点 **Add branch protection rule**
3. Branch name pattern: `main`
4. **勾选** Require a pull request before merging
5. **勾选** Do not allow bypassing the above settings（或如果你想留后门，就不勾这个）
6. Save

### 第 4 步：UI 仓库配置 Secret

1. UI 仓库 → Settings → Secrets and variables → Actions
2. New repository secret
3. Name: `MAIN_REPO_PUSH_TOKEN`
4. Secret: **第 2 步生成的 PAT**
5. Add secret

### 第 5 步：UI 仓库创建基础文件

在 UI 仓库里，让 UI 执行：

```bash
git clone https://github.com/flwfang23-ship-it/ui-design-docs.git
cd ui-design-docs
mkdir -p .github/workflows

# 把 sync-to-main.yml 从主仓库 ui-setup/ 里复制过来
# 或者直接把文件内容粘贴进去

git add .
git commit -m "init: add sync workflow"
git push origin main
```

### 第 6 步：测试同步

1. UI 往仓库里加一个测试 HTML，push
2. 等 1-2 分钟，看主仓库 `ui/` 目录是否自动更新
3. 打开 https://fancy-salad-5440.github.io/ui/ 看是否能访问

### （可选）UI 仓库开启独立 Pages 预览

如果 UI 想先在自己仓库预览效果再同步：

1. UI 仓库 → Settings → Pages
2. Source 选 `GitHub Actions`
3. 把 `ui-setup/pages.yml` 复制到 UI 仓库 `.github/workflows/`
4. push 后 UI 仓库会有独立 Pages 地址：`https://flwfang23-ship-it.github.io/ui-design-docs/`
5. UI 可以在这个地址预览，满意了再触发 sync（或直接 push main 自动同步）

## 🟡 给 UI 的使用说明

UI 拿到仓库后，日常工作流：

```
写 HTML 文件 → git add → git commit → git push origin main
                                     │
                                     ▼
                          等 1-2 分钟，自动同步到主站
                                     │
                                     ▼
                    访问 fancy-salad-5440.github.io/ui/ 查看
```

UI 在仓库根目录放什么，主站 `/ui/` 里就有什么。UI 自己负责维护 `/ui/index.html` 作为入口页（导航 / 列表 / 首页）。

## 🔒 安全边界

| 场景 | UI 能做什么 | UI 不能做什么 |
|------|-----------|-------------|
| 仓库权限 | 自己的 UI 仓库完全控制权 | 主仓库零权限 |
| 主仓库变更 | 只能通过 Action 推 /ui/ 子目录 | 直接改根目录、index.html、其他文件夹 |
| 风险 | Action 脚本理论上可改其他目录 | 主仓库 branch protection 会拦截（如果开启） |
| 最安全的做法 | 主仓库开 PR 模式，Action push 到 PR 分支 | — |

## 📝 主仓库已做的改动

1. ✅ 创建了 `ui/` 占位目录 + `ui/index.html`
2. ✅ `index.html` 系统数据数组末尾加了「UI稿」Tab
