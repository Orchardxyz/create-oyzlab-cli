import * as p from '@clack/prompts'
import { t } from './i18n/index.js'

export interface PromptResult {
  projectName: string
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
          validate(value) {
            if (!value.trim()) return t.projectName.error
          },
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
    template: result.template as string,
  }
}
