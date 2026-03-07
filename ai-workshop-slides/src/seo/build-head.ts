import { siteMetadata } from './site-metadata'

type HeadInput = {
  title?: string
  description?: string
  image?: string
  canonicalPath?: string
  noIndex?: boolean
}

const resolveUrl = (value: string) => {
  if (value.startsWith('http://') || value.startsWith('https://')) {
    return value
  }

  return new URL(value, siteMetadata.baseUrl).toString()
}

export function buildHead(input: HeadInput = {}) {
  const title = input.title
    ? `${input.title} | ${siteMetadata.siteName}`
    : siteMetadata.defaultTitle
  const description = input.description ?? siteMetadata.defaultDescription
  const image = input.image ?? siteMetadata.defaultImage
  const imageUrl = image ? resolveUrl(image) : undefined
  const canonicalUrl = input.canonicalPath
    ? new URL(input.canonicalPath, siteMetadata.baseUrl).toString()
    : undefined

  const meta = [
    { title },
    { name: 'description', content: description },
    { property: 'og:site_name', content: siteMetadata.siteName },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: imageUrl ? 'summary_large_image' : 'summary' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
  ]

  if (canonicalUrl) {
    meta.push({ property: 'og:url', content: canonicalUrl })
  }

  if (imageUrl) {
    meta.push(
      { property: 'og:image', content: imageUrl },
      { name: 'twitter:image', content: imageUrl },
    )
  }

  if (input.noIndex) {
    meta.push({ name: 'robots', content: 'noindex,nofollow' })
  }

  return {
    meta,
    links: canonicalUrl ? [{ rel: 'canonical', href: canonicalUrl }] : [],
  }
}
