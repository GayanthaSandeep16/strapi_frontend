export interface Media { url: string; alternativeText: string | null; width?: number; height?: number }
export interface Category { documentId: string; name: string; slug: string; description?: string }
export interface Tag { documentId: string; name: string; slug: string }
export interface Author { documentId: string; name: string; slug: string; biography?: string; designation?: string; profilePicture?: Media | null }

export interface TextNode { type: 'text'; text: string; bold?: boolean; italic?: boolean; underline?: boolean; strikethrough?: boolean; code?: boolean }
export interface LinkNode { type: 'link'; url: string; children: Inline[] }
export type Inline = TextNode | LinkNode
export type Block =
  | { type: 'heading'; level: 1 | 2 | 3 | 4 | 5 | 6; children: Inline[] }
  | { type: 'paragraph'; children: Inline[] }
  | { type: 'quote'; children: Inline[] }
  | { type: 'code'; children: Inline[] }
  | { type: 'list'; format: 'ordered' | 'unordered'; children: { type: 'list-item'; children: Inline[] }[] }

export interface Article {
  documentId: string; title: string; slug: string; excerpt?: string; content?: Block[]
  coverImage?: Media | null; author?: Author | null; category?: Category | null; tags?: Tag[]
  featured?: boolean; readingTime?: number; publishedDate?: string; seoTitle?: string; seoDescription?: string
}
export interface Product {
  documentId: string; name: string; slug: string; sku?: string; description?: string; price: number
  inStock: boolean; featured?: boolean; image?: Media | null; category?: Category | null
}
export interface Page<T> { data: T[]; meta: { pagination: { page: number; pageSize: number; pageCount: number; total: number } } }
