import fs from 'fs-extra'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export function getTemplatesDir(): string {
  return path.resolve(__dirname, '../templates')
}

export function getAvailableTemplates(): string[] {
  const templatesDir = getTemplatesDir()
  if (!fs.existsSync(templatesDir)) return []
  return fs
    .readdirSync(templatesDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
}

export async function createProject(
  projectName: string,
  template: string,
  targetDir: string,
): Promise<void> {
  const templateDir = path.join(getTemplatesDir(), template)
  await fs.copy(templateDir, targetDir, { overwrite: true })

  const pkgPath = path.join(targetDir, 'package.json')
  if (await fs.pathExists(pkgPath)) {
    const pkg = await fs.readJson(pkgPath)
    pkg.name = projectName
    await fs.writeJson(pkgPath, pkg, { spaces: 2 })
  }
}

export function isDirEmpty(dirPath: string): boolean {
  if (!fs.existsSync(dirPath)) return true
  const files = fs.readdirSync(dirPath)
  return files.length === 0 || (files.length === 1 && files[0] === '.git')
}
