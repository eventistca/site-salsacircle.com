import type { ImageMetadata } from 'astro'
import { marked } from 'marked'

const base = import.meta.env.BASE_URL.replace(/\/$/, '')

/** Search engines index the site only on Eddy's own domain. Demo copies elsewhere are noindex. */
export const indexable = new URL(import.meta.env.SITE).hostname === 'eddysmobilephysio.com'

/** Prefixes a site path like "/blog/" with the deploy base. Full URLs (https:, mailto:) are returned as is. */
export function href(link: string): string {
  return link.startsWith('/') ? base + link : link
}

/** Renders Markdown written in the content editor (paragraphs, bold, links). */
export function md(text: string): string {
  return marked.parse(text, { async: false })
}

/** Renders a single line of Markdown without wrapping it in a paragraph. */
export function mdInline(text: string): string {
  return marked.parseInline(text, { async: false })
}

export function telLink(phone: string): string {
  return `tel:${phone.replace(/\D/g, '')}`
}

const images = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/images/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true },
)

/** Resolves an image path saved by the content editor, e.g. "/src/assets/images/photo.webp". */
export function contentImage(path: string): ImageMetadata {
  const image = images[path]
  if (!image) {
    throw new Error(`Image "${path}" is not in src/assets/images. Upload it through the content editor.`)
  }
  return image.default
}
