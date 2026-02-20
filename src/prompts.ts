import * as p from '@clack/prompts'
import { t } from './i18n/index.js'

export interface PromptResult {
  projectName: string
  description: string
  author: string
  githubRepoUrl: string
  template: string
}

export async function runPrompts(
  availableTemplates: string[],
  defaultName = 'my-project',
): Promise<PromptResult> {
  const result = await p.group(
    {
      projectName: () =>
        p.text({
          message: t.projectName.label,
          placeholder: defaultName,
          validate(value: string) {
            if (!value.trim()) return t.projectName.error
          },
        }),
      description: () =>
        p.text({
          message: t.description.label,
          placeholder: t.description.placeholder,
        }),
      author: () =>
        p.text({
          message: t.author.label,
          placeholder: t.author.placeholder,
        }),
      githubRepoUrl: () =>
        p.text({
          message: t.githubRepoUrl.label,
          placeholder: t.githubRepoUrl.placeholder,
        }),
      template: () =>
        p.select({
          message: t.template.label,
          options: availableTemplates.map((name) => ({
            value: name,
            label: name,
          })),
        }),
    },
    {
      onCancel() {
        p.cancel(t.cancelled)
        process.exit(0)
      },
    },
  )

  return {
    projectName: (result.projectName as string).trim() || defaultName,
    description: (result.description as string | undefined) ?? '',
    author: (result.author as string | undefined) ?? '',
    githubRepoUrl: (result.githubRepoUrl as string | undefined) ?? '',
    template: result.template as string,
  }
}
