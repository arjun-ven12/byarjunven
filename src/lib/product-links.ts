import { publicProductURL, siteOrigin } from './product-domains';

export function productLink(path: string) {
  return import.meta.env.PROD ? publicProductURL(path)?.href ?? path : path;
}

export function portfolioLink(path: string) {
  return import.meta.env.PROD ? new URL(path, siteOrigin).href : path;
}
