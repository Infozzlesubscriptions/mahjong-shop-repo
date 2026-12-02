"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function CmsPreviewListener() {
  const pathname = usePathname();

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // The admin panel sends { type: 'cms-scroll-to-section', sectionKey: string }
      if (event.data?.type === 'cms-scroll-to-section') {
        const { sectionKey } = event.data;
        if (!sectionKey) {
          // If sectionKey is null, scroll to top
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        
        // Find the element with data-cms-section matching the key
        const element = document.querySelector(`[data-cms-section="${sectionKey}"]`);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [pathname]);

  return null; // This component doesn't render anything
}
