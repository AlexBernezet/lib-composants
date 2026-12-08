/**
 * Tokenizer léger pour CkCodeBlock : commentaires, chaînes, nombres et mots-clés.
 * Volontairement simple (pas d'analyse syntaxique) : il colore un extrait court, il ne valide rien.
 */
export type CodeLanguage = 'ts' | 'js' | 'vue' | 'php' | 'html' | 'css'
export type CodeTokenType = 'comment' | 'string' | 'number' | 'keyword' | 'tag' | 'text'
export interface CodeToken {
  type: CodeTokenType
  text: string
}

const JS_KEYWORDS = [
  'as', 'async', 'await', 'break', 'case', 'catch', 'class', 'const', 'continue', 'default', 'delete', 'do', 'else',
  'enum', 'export', 'extends', 'false', 'finally', 'for', 'from', 'function', 'get', 'if', 'implements', 'import', 'in',
  'instanceof', 'interface', 'let', 'new', 'null', 'of', 'private', 'protected', 'public', 'readonly', 'return', 'set',
  'static', 'super', 'switch', 'this', 'throw', 'true', 'try', 'type', 'typeof', 'undefined', 'var', 'void', 'while', 'yield',
]
const PHP_KEYWORDS = [
  'abstract', 'array', 'as', 'break', 'case', 'catch', 'class', 'const', 'continue', 'default', 'do', 'echo', 'else',
  'elseif', 'enum', 'extends', 'false', 'final', 'finally', 'fn', 'for', 'foreach', 'function', 'if', 'implements',
  'instanceof', 'interface', 'match', 'namespace', 'new', 'null', 'private', 'protected', 'public', 'readonly', 'return',
  'self', 'static', 'switch', 'throw', 'trait', 'true', 'try', 'use', 'while', 'yield',
]

const KEYWORDS: Record<CodeLanguage, Set<string>> = {
  ts: new Set(JS_KEYWORDS),
  js: new Set(JS_KEYWORDS),
  vue: new Set(JS_KEYWORDS),
  php: new Set(PHP_KEYWORDS),
  html: new Set(),
  css: new Set(['important']),
}

const COMMENT = {
  line: String.raw`\/\/[^\n]*`,
  block: String.raw`\/\*[\s\S]*?(?:\*\/|$)`,
  html: String.raw`<!--[\s\S]*?(?:-->|$)`,
  hash: String.raw`#[^\n]*`,
}
const STRING = String.raw`'(?:\\[\s\S]|[^'\\\n])*'?|"(?:\\[\s\S]|[^"\\\n])*"?|\x60(?:\\[\s\S]|[^\x60\\])*\x60?`
const NUMBER = String.raw`\b\d[\d_]*(?:\.\d+)?\b`
const TAG = String.raw`<\/?[A-Za-z][\w.-]*|\/>`
const AT_RULE = String.raw`@[\w-]+`
const WORD = String.raw`[A-Za-z_$][\w$]*`

function patternFor(language: CodeLanguage): RegExp {
  const parts: [CodeTokenType, string][] = []
  if (language === 'html' || language === 'vue') parts.push(['comment', COMMENT.html])
  if (language !== 'html') parts.push(['comment', COMMENT.block])
  if (language !== 'html' && language !== 'css') parts.push(['comment', COMMENT.line])
  if (language === 'php') parts.push(['comment', COMMENT.hash])
  parts.push(['string', STRING], ['number', NUMBER])
  if (language === 'html' || language === 'vue') parts.push(['tag', TAG])
  if (language === 'css') parts.push(['keyword', AT_RULE])
  parts.push(['text', WORD])
  return new RegExp(parts.map(([type, src], i) => `(?<${type}${i}>${src})`).join('|'), 'g')
}

/** Découpe `code` en jetons colorables. La concaténation des `text` redonne exactement `code`. */
export function tokenize(code: string, language: CodeLanguage = 'ts'): CodeToken[] {
  const keywords = KEYWORDS[language]
  const re = patternFor(language)
  const tokens: CodeToken[] = []
  const push = (type: CodeTokenType, text: string) => {
    if (!text) return
    const last = tokens[tokens.length - 1]
    if (last && last.type === type) last.text += text
    else tokens.push({ type, text })
  }
  let index = 0
  for (const match of code.matchAll(re)) {
    push('text', code.slice(index, match.index))
    const group = Object.entries(match.groups ?? {}).find(([, v]) => v !== undefined)
    const name = (group?.[0] ?? 'text').replace(/\d+$/, '') as CodeTokenType
    const text = match[0]
    const type: CodeTokenType = name === 'text' && keywords.has(text) ? 'keyword' : name
    push(type, text)
    index = match.index + text.length
  }
  push('text', code.slice(index))
  return tokens
}
