import { getCollection } from 'astro:content'

/** Published posts, newest first. Drafts are left out. */
export async function getPublishedPosts() {
  const posts = await getCollection('blog', ({ data }) => !data.draft)
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf())
}

const dateFormat = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

export function formatDate(date: Date): string {
  return dateFormat.format(date)
}
