import { en } from './en.js'
import { zhCN } from './zh-CN.js'

function detectLocale(): string {
  const env =
    process.env.LC_ALL ??
    process.env.LC_MESSAGES ??
    process.env.LANG ??
    process.env.LANGUAGE ??
    ''
  return env.toLowerCase()
}

function getMessages() {
  const locale = detectLocale()
  if (locale.startsWith('zh')) {
    return zhCN
  }
  return en
}

export const t = getMessages()
