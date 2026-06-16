export interface LanguageDistribution {
  name: string
  value: number
  strokeColor: string
}

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: '#1677ff',
  JavaScript: '#fadb14',
  Python: '#13c2c2',
  Go: '#52c41a',
  Java: '#ff7a45',
  C: '#f5222d',
  'C++': '#faad14',
  Rust: '#d4380d',
  PHP: '#722ed1',
  Ruby: '#c41d7f',
  Swift: '#ff6b9d',
  Kotlin: '#8338ec',
  'C#': '#9c27b0',
  Shell: '#4caf50',
  HTML: '#ff5722',
}

export const getColorForLanguage = (language: string): string => {
  return LANGUAGE_COLORS[language] || '#1890ff'
}
