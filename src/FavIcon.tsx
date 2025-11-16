import { useEffect } from 'react';
import logo from './assets/ShreeSava.png';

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
