import {
  createParser,
  createSearchParamsCache,
  parseAsBoolean,
  parseAsFloat,
  parseAsInteger,
  parseAsString,
} from "nuqs/server"

// The OG image is rendered server-side, so the logo URL is fetched from inside
// the cluster. Only accept logos hosted on the SSV media CDN; anything else
// falls back to the default avatar.
const ALLOWED_LOGO_HOSTS = new Set([
  "media-v2.ssv.network",
  "media.stage.ssv.network",
])

export const parseOperatorLogoUrl = (value: string): string | null => {
  try {
    const url = new URL(value)
    if (url.protocol !== "https:") return null
    if (url.username || url.password || url.port) return null
    if (!ALLOWED_LOGO_HOSTS.has(url.hostname)) return null
    return url.toString()
  } catch {
    return null
  }
}

const parseAsOperatorLogo = createParser({
  parse: parseOperatorLogoUrl,
  serialize: (value: string) => value,
})

export const ogSearchParser = {
  id: parseAsInteger,
  name: parseAsString,
  "24h": parseAsFloat,
  "30d": parseAsFloat,
  logo: parseAsOperatorLogo,
  validators_count: parseAsInteger,
  is_private: parseAsBoolean,
  is_verified: parseAsBoolean,
}

export const ogSearchParserCache = createSearchParamsCache(ogSearchParser)

export type OgSearchParser = Awaited<
  ReturnType<typeof ogSearchParserCache.parse>
>
