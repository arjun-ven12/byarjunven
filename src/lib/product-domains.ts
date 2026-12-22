export const siteOrigin = 'https://arjunven.com';

export const productDomains = [
  { prefix: '/products/athena', origin: 'https://athena.arjunven.com' },
  { prefix: '/products/quants-trade', origin: 'https://quantstrade.arjunven.com' },
] as const;

export function publicProductURL(pathname: string) {
  const product = productDomains.find(({ prefix }) => pathname === prefix || pathname.startsWith(prefix + '/'));
  if (!product) return undefined;
  const destination = new URL(product.origin);
  destination.pathname = pathname.slice(product.prefix.length) || '/';
  return destination;
}
