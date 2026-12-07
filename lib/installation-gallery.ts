import windowPhotos from '@/public/images/installations/windows-sources.json';
import glassPhotos from '@/public/images/installations/glass-sources.json';
import systemPhotos from '@/public/images/installations/systems-sources.json';

export type InstallationImage = {
  id: string;
  category: string;
  src: string;
  title: string;
  alt: string;
  sourceUrl: string;
  sourceName: string;
  originalUrl: string;
  credit: string;
  license: string;
  licenseUrl?: string;
};

const photos: InstallationImage[] = [...windowPhotos, ...glassPhotos, ...systemPhotos];

export const installationCategories = [
  { key: 'casement-windows', title: 'Casement Windows', href: '/products/aluminium-windows/casement-windows' },
  { key: 'french-windows', title: 'French Windows', href: '/products/aluminium-windows/french-windows' },
  { key: 'aluminium-sliding-windows', title: 'Aluminium Sliding Windows', href: '/products/aluminium-windows/sliding-windows' },
  { key: 'toughened-glass', title: 'Toughened Glass', href: '/products/toughened-glass' },
  { key: 'internal-partitions', title: 'Fabric Glass', href: '/products/internal-partitions' },
  { key: 'sliding-windows', title: 'Sliding Systems', href: '/products/sliding-windows' },
  { key: 'fabric-glass', title: 'Fabric Glass', href: '/products/fabric-glass' },
  { key: 'upvc-windows', title: 'UPVC Windows', href: '/products/upvc-windows' },
  { key: 'facade-systems', title: 'Facade Systems', href: '/products/facade-systems' },
];

export function getInstallationCollections() {
  return installationCategories.map(category => ({
    ...category,
    images: photos.filter(photo => photo.category === category.key),
  }));
}

const windowVariants: Record<string, string> = {
  'Casement Windows': 'casement-windows',
  'French Windows': 'french-windows',
  'Sliding Windows': 'aluminium-sliding-windows',
};

export function getInstallationGallery(system: string, variant?: string) {
  if (system === 'aluminium-windows' && !variant) {
    // A balanced overview; each window style also has its own full gallery.
    return ['casement-windows', 'french-windows', 'aluminium-sliding-windows']
      .flatMap((category, index) => photos.filter(photo => photo.category === category).slice(0, index === 0 ? 4 : 3));
  }
  const category = system === 'aluminium-windows' && variant ? windowVariants[variant] : system;
  return photos.filter(photo => photo.category === category);
}
