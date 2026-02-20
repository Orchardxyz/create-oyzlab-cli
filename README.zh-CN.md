# @oyzlab/create-cli

一个个人使用的脚手架 CLI，用于快速从精选模板创建项目。

## 使用方式

```bash
# 使用 npm create
npm create @oyzlab/cli

# 使用 npx
npx @oyzlab/create-cli

# 全局安装
npm install -g @oyzlab/create-cli
create-oyzlab
```

## 特性

- 交互式提示，选择模板并配置项目
- 自动检测系统语言（英文 / 简体中文）
- 易于扩展，支持添加新模板

## 模板

模板位于 `templates/` 目录下，每个子目录对应一个独立模板。

## 开发

```bash
# 安装依赖
pnpm install

# 构建
pnpm build

# 监听模式
pnpm dev
```

## 许可证

MIT © Orchard

---

[English Documentation](./README.md)
