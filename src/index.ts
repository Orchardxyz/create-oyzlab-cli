import * as p from '@clack/prompts'
import path from 'node:path'
import fs from 'fs-extra'
import { t } from './i18n/index.js'
import { runPrompts } from './prompts.js'
import { getAvailableTemplates, createProject, isDirEmpty } from './create.js'

async function main() {
  p.intro('@oyzlab/create-cli')

  const templates = getAvailableTemplates()
  if (templates.length === 0) {
    p.cancel(t.error.noTemplates)
    process.exit(1)
  }

  const argName = process.argv[2]
  const { projectName, description, author, githubRepoUrl, template } =
    await runPrompts(templates, argName)

  const targetDir = path.resolve(process.cwd(), projectName)

  if (!isDirEmpty(targetDir)) {
    const overwrite = await p.confirm({
      message: t.overwrite.label(projectName),
    })
    if (p.isCancel(overwrite) || !overwrite) {
      p.cancel(t.cancelled)
      process.exit(0)
    }
    await fs.remove(targetDir)
  }

  const spinner = p.spinner()
  spinner.start(t.creating(projectName))

  try {
    await createProject(template, targetDir, {
      PACKAGE_NAME: projectName,
      PACKAGE_DESCRIPTION: description,
      AUTHOR: author,
      GITHUB_REPO_URL: githubRepoUrl,
    })
    spinner.stop(t.creating(projectName))
  } catch (err) {
    spinner.stop()
    p.cancel(t.error.copyFailed(err instanceof Error ? err.message : String(err)))
    process.exit(1)
  }

  p.outro(t.done(projectName, projectName))
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
