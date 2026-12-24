import { useEffect } from 'react';

export interface SEOConfig {
  title: string;
  description: string;
  path?: string;
  noindex?: boolean;
  ogType?: 'website' | 'article' | 'profile';
  ogImage?: string;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

export const SITE_DOMAIN = 'https://www.rajbusinessbox.online';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function useSEO({
  title,
  description,
  path,
  noindex,
  ogType = 'website',
  ogImage,
  structuredData,
}: SEOConfig) {
  useEffect(() => {
    const cleanPath = path ?? window.location.pathname;
    const normalizedPath = cleanPath.startsWith('/') ? cleanPath : `/${cleanPath}`;
    const canonicalUrl = `${SITE_DOMAIN}${normalizedPath === '/' ? '/' : normalizedPath}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    upsertCanonical(canonicalUrl);

    upsertMeta('property', 'og:type', ogType);
    upsertMeta('property', 'og:site_name', 'RajBusinessBox');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    if (ogImage) {
      const absoluteImg = ogImage.startsWith('http') ? ogImage : `${SITE_DOMAIN}${ogImage}`;
      upsertMeta('property', 'og:image', absoluteImg);
      upsertMeta('name', 'twitter:image', absoluteImg);
    }

    // Clear previous dynamic JSON-LD blocks
    const existingScripts = document.head.querySelectorAll('script[data-rbb-jsonld="true"]');
    existingScripts.forEach((s) => s.remove());

    if (structuredData) {
      const blocks = Array.isArray(structuredData) ? structuredData : [structuredData];
      blocks.forEach((data) => {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-rbb-jsonld', 'true');
        script.textContent = JSON.stringify(data);
        document.head.appendChild(script);
      });
    }
  }, [title, description, path, noindex, ogType, ogImage, structuredData]);
}
