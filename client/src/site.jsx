import { createContext, useContext, useEffect, useState } from 'react';
import { defaultSite } from './content.js';

// Settings from the admin panel. The last copy is remembered so returning visitors see no change on load.
const CACHE = 'hu_site';
const SiteContext = createContext(defaultSite);

function cached() {
  try { return { ...defaultSite, ...JSON.parse(localStorage.getItem(CACHE)) }; } catch { return defaultSite; }
}

export function SiteProvider({ children }) {
  const [site, setSite] = useState(cached);
  useEffect(() => {
    fetch('/api/site')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return;
        setSite({ ...defaultSite, ...data });
        try { localStorage.setItem(CACHE, JSON.stringify(data)); } catch { /* Private browsing: fine without the cache. */ }
      })
      .catch(() => {});
  }, []);
  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);

export function useContact() {
  const { contact } = useSite();
  return {
    phone: contact.phone,
    tel: `tel:${contact.phone.replace(/[^\d+]/g, '')}`,
    instagram: contact.instagram,
    whatsapp: (text = "Hi, I'd like to book a free trial") => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`,
  };
}
