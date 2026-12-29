import { useEffect } from 'react';
import { siteConfig } from '@/config';

export interface PageMeta {
  /** Titre propre a la page ; le nom du site est ajoute apres. */
  title?: string;
  description?: string;
  /** Chemin canonique, ex. "/services". */
  path?: string;
  /** Image de partage absolue ou relative au site. */
  image?: string;
  type?: 'website' | 'article';
  noindex?: boolean;
}

const DEFAULT_IMAGE = '/og-image.jpg';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.rel = 'canonical';
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Met a jour titre, description, URL canonique et balises de partage
 * (Open Graph / Twitter) de la page courante.
 *
 * index.html porte les valeurs de l'accueil, lues par les robots qui
 * n'executent pas le JavaScript (LinkedIn, Facebook...).
 */
export function usePageMeta({ title, description, path, image, type = 'website', noindex }: PageMeta) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title;
    const desc = description ?? siteConfig.description;
    const url = `${siteConfig.url}${path ?? window.location.pathname}`;
    const img = new URL(image || DEFAULT_IMAGE, siteConfig.url).href;

    document.title = fullTitle;
    setMeta('name', 'description', desc);
    setMeta('name', 'robots', noindex ? 'noindex' : 'index, follow');
    setCanonical(url);

    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', img);
    setMeta('property', 'og:type', type);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', desc);
    setMeta('name', 'twitter:image', img);
  }, [title, description, path, image, type, noindex]);
}
