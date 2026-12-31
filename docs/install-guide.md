# 安装向导（干跑优先，启用需手动 opt-in）

第二代仍在稳定化。安装分三步，中间有一步什么都不会发生——那是故意的安全默认，不是损坏。

## 1. 安装

```bash
dsh plugin --profile web add github:matthias221x-spec/DSH-Gushi-Riverbed
```

装完重启该 profile。此时 bundle patch 默认 `disabled: true`、不自动绑定任何会话，装了等于没装，先别慌。

## 2. 干跑检查

在已安装副本（或克隆的仓库根目录）运行，只读、不改任何东西：

```bash
node tools/install-check.mjs          # 人读版
node tools/install-check.mjs --json   # 机器读版
# 或
npm run install:check
```

它核对：Node 版本、入口文件、peer 依赖声明、`files` 清单里的路径是否都在、bundle patch 当前是启用还是禁用、LICENSE 是否与清单一致。退出码 0 表示布局可装；非 0 时逐项写明缺什么。

## 3. 启用（opt-in）

确认与你的 DSH 版本兼容、读完 README 原文与工程记录后，把**已安装副本**里 `packages/v2/bundle.patch.yml` 的 `disabled` 改为 `false`，再重启 profile，才算启用。仓库里的默认值不要改——那是给所有人的安全默认。

## 回滚

把 `disabled` 改回 `true` 并重启即可停用。原始记录只增不删，停用不触碰已沉淀的日分册与总概。

## 常见误会

- 「装完没反应」：默认禁用，先跑干跑检查看 patch state。
- 「目录评审说损坏包」：旧状态文件已与实际同步；license 为 MIT，见根目录 `LICENSE`。
- 「是不是长期记忆系统」：不是。它只做长对话上下文换代：不用压缩、防信息坍缩，摘要可回查原话。
