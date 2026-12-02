"use client";
import { useState, useEffect } from 'react';
import { fetchCmsPageBySlug } from '@/lib/api';

export function useCms(slug: string) {
  const [data, setData] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    
    const loadCms = async () => {
      try {
        setLoading(true);
        const page = await fetchCmsPageBySlug(slug);
        
        if (mounted && page && page.sections) {
          const dict: Record<string, any> = {};
          page.sections.forEach((sec: any) => {
            // Strip the page slug prefix from section keys
            const shortKey = sec.key.startsWith(slug + '_')
              ? sec.key.slice(slug.length + 1)
              : sec.key;
            dict[shortKey] = typeof sec.content === 'string' ? JSON.parse(sec.content) : sec.content;
          });
          setData(dict);
        }
      } catch (err) {
        if (mounted) setError((err as Error).message);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    
    loadCms();
    
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'CMS_PREVIEW_UPDATE') {
        if (mounted) setData(event.data.data);
      }
    };
    window.addEventListener('message', handleMessage);
    
    return () => {
      mounted = false;
      window.removeEventListener('message', handleMessage);
    };
  }, [slug]);

  return { data, loading, error };
}
