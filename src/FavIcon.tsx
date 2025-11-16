import { useEffect } from 'react';
import logo from 'figma:asset/863f8a3485e064c8b2ba6a3870a18d9bb86d6a7d.png';

export function FavIcon() {
  useEffect(() => {
    // Set the favicon dynamically
    const link = document.querySelector("link[rel~='icon']") as HTMLLinkElement || document.createElement('link');
    link.type = 'image/png';
    link.rel = 'icon';
    link.href = logo;
    document.getElementsByTagName('head')[0].appendChild(link);

    // Set the page title
    document.title = 'ShreeSavaComputer - Professional Printer Service & Repair';
  }, []);

  return null;
}
