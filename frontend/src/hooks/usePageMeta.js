import { useEffect } from 'react';
import { siteConfig } from '@/data/siteConfig';

function setMeta(attr, key, content) {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/**
 * Sets the document title, description and Open Graph tags for a page.
 * A lightweight alternative to react-helmet for a client-rendered SPA.
 */
export function usePageMeta({ title, description }) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${siteConfig.name}` : `${siteConfig.name} | ${siteConfig.tagline}`;
    const desc = description || siteConfig.defaultDescription;

    document.title = fullTitle;
    setMeta('name', 'description', desc);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', desc);
    setMeta('property', 'og:url', `${siteConfig.siteUrl}${window.location.pathname}`);
  }, [title, description]);
}
