import { products } from './products';
import { athenaLabs } from './research';
import { getWriting } from './writing';

interface WorkLink {
  label: string;
  href: string;
  kind: 'Essay' | 'Product' | 'Research';
}

export async function resolveWorkReferences(references: readonly string[], exclude?: string) {
  const links = new Map<string, WorkLink>();
  for (const product of products) {
    links.set(`product:${product.slug}`, {
      label: product.name, href: `/products/${product.slug}/`, kind: 'Product',
    });
  }
  links.set(`research:${athenaLabs.slug}`, { label: athenaLabs.name, href: athenaLabs.href, kind: 'Research' });
  if (references.some((reference) => reference.startsWith('essay:'))) {
    const { published } = await getWriting();
    for (const essay of published) {
      links.set(`essay:${essay.id}`, { label: essay.data.title, href: `/writing/${essay.id}/`, kind: 'Essay' });
    }
  }
  return [...new Set(references)].flatMap((reference) => {
    const link = links.get(reference);
    return link && reference !== exclude ? [link] : [];
  });
}
