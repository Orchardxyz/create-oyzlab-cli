import type { Messages } from './en.js'

export const zhCN: Messages = {
  projectName: {
    label: '项目名称',
    placeholder: 'my-project',
    error: '项目名称不能为空',
  },
  description: {
    label: '项目描述',
    placeholder: '简短描述你的项目',
  },
  author: {
    label: '作者',
    placeholder: '你的名字 <you@example.com>',
  },
  githubRepoUrl: {
    label: 'GitHub 仓库地址',
    placeholder: 'https://github.com/username/repo',
  },
  template: {
    label: '选择模板',
    error: '请选择一个模板',
  },
  overwrite: {
    label: (dir: string) =>
      `目录 "${dir}" 不为空，是否覆盖已有文件？`,
    confirm: '是，覆盖',
    cancel: '否，取消',
  },
  cancelled: '操作已取消。',
  creating: (name: string) => `正在创建项目 "${name}"...`,
  done: (name: string, dir: string) =>
    `完成！项目 "${name}" 已创建。\n\n后续步骤：\n  cd ${dir}\n  pnpm install\n  pnpm dev`,
  error: {
    noTemplates: '未找到任何模板，请在 templates/ 目录下添加模板。',
    copyFailed: (msg: string) => `创建项目失败：${msg}`,
  },
}
