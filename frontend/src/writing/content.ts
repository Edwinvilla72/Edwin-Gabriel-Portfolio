export type Article = {
  id: string
  title: string
  subtitle: string
  category: 'personal' | 'professional'
  slug: string
  excerpt: string
  tags: string[]
  cover: string
  alt: string
  html: string
  seoTitle: string
  seoDescription: string
  status: 'draft' | 'published'
  published: string | null
  originalDate?: string
  updated: string
  created: string
}

export const blank: Article = {
  id: '', title: '', subtitle: '', category: 'personal', slug: '', excerpt: '', tags: [],
  cover: '', alt: '', html: '', seoTitle: '', seoDescription: '', status: 'draft',
  published: null, created: '', updated: ''
}

export const articlePath = (article: Article) => '/blog/' + article.category + '/' + article.slug
export const dateLabel = (value: string) => new Date(value).toLocaleDateString('en-US', {
  year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC'
})

export async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch('/api' + path, { ...init, cache: 'no-store' })
  const data = await response.json().catch(() => null)
  if (!response.ok || !data) throw new Error(data?.error || 'Writing service unavailable. Try again.')
  return data
}
