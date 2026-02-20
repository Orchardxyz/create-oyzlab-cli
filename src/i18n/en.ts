export const en = {
  projectName: {
    label: 'Project name',
    placeholder: 'my-project',
    error: 'Project name cannot be empty',
  },
  template: {
    label: 'Select a template',
    error: 'Please select a template',
  },
  overwrite: {
    label: (dir: string) =>
      `Directory "${dir}" is not empty. Overwrite existing files?`,
    confirm: 'Yes, overwrite',
    cancel: 'No, cancel',
  },
  cancelled: 'Operation cancelled.',
  creating: (name: string) => `Creating project "${name}"...`,
  done: (name: string, dir: string) =>
    `Done! Your project "${name}" is ready.\n\nNext steps:\n  cd ${dir}\n  pnpm install\n  pnpm dev`,
  error: {
    noTemplates: 'No templates found. Please add templates to the templates/ directory.',
    copyFailed: (msg: string) => `Failed to create project: ${msg}`,
  },
}

export type Messages = typeof en
