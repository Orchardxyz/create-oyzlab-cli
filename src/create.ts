import fs from 'fs-extra'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export interface TemplateVariables {
  PACKAGE_NAME: string
  PACKAGE_DESCRIPTION: string
  AUTHOR: string
  GITHUB_REPO_URL: string
}

const TEXT_EXTENSIONS = new Set([
  '.ts', '.tsx', '.js', '.jsx', '.json', '.md', '.txt',
  '.html', '.css', '.scss', '.yaml', '.yml', '.toml',
  '.cjs', '.mjs', '.sh', '.env', '.gitignore', '.npmrc',
  '.prettierrc', '.eslintrc', '.prettierignore', '.eslintignore',
])

function isTextFile(filePath: string): boolean {
  const ext = path.extname(filePath).toLowerCase()
  const base = path.basename(filePath)
  return TEXT_EXTENSIONS.has(ext) || TEXT_EXTENSIONS.has(base)
}

function applyVariables(content: string, vars: TemplateVariables): string {
  return content
    .replace(/\{\{\s*PACKAGE_NAME\s*\}\}/g, vars.PACKAGE_NAME)
    .replace(/\{\{\s*PACKAGE_DESCRIPTION\s*\}\}/g, vars.PACKAGE_DESCRIPTION)
    .replace(/\{\{\s*AUTHOR\s*\}\}/g, vars.AUTHOR)
    .replace(/\{\{\s*GITHUB_REPO_URL\s*\}\}/g, vars.GITHUB_REPO_URL)
}

async function processFile(filePath: string, vars: TemplateVariables): Promise<void> {
  if (!isTextFile(filePath)) return
  const content = await fs.readFile(filePath, 'utf-8')
  const processed = applyVariables(content, vars)
  if (processed !== content) {
    await fs.writeFile(filePath, processed, 'utf-8')
  }
}

async function processDirectory(dirPath: string, vars: TemplateVariables): Promise<void> {
  const entries = await fs.readdir(dirPath, { withFileTypes: true })
  await Promise.all(
    entries.map((entry) => {
      const fullPath = path.join(dirPath, entry.name)
      return entry.isDirectory()
        ? processDirectory(fullPath, vars)
        : processFile(fullPath, vars)
    }),
  )
}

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
  template: string,
  targetDir: string,
  vars: TemplateVariables,
): Promise<void> {
  const templateDir = path.join(getTemplatesDir(), template)
  await fs.copy(templateDir, targetDir, { overwrite: true })
  await processDirectory(targetDir, vars)
}

export function isDirEmpty(dirPath: string): boolean {
  if (!fs.existsSync(dirPath)) return true
  const files = fs.readdirSync(dirPath)
  return files.length === 0 || (files.length === 1 && files[0] === '.git')
}
