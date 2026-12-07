export type BrochureImage = { image: string; title: string };
const photo = (image: string, title: string): BrochureImage => ({ image: 'brochure/' + image, title });

export const windowCategoryImages: Record<string, BrochureImage> = {
  'Casement Windows': photo('casement-window', 'Casement window with an open aluminium sash'),
  'French Windows': photo('french-window', 'French windows with divided glass panes'),
  'Sliding Windows': photo('sliding-window', 'Aluminium sliding window'),
};

const fabricImages = [
  photo('designer-fabric', 'Designer fabric glass'),
  photo('laminated-fabric', 'Fabric laminated glass'),
  photo('linen-fabric', 'Linen fabric glass'),
  photo('fabric-finishes', 'Fabric colours & textures'),
  photo('fabric-partition', 'Fabric glass partitions'),
  photo('patterned-fabric', 'Decorative fabric patterns'),
];

export const brochureGalleries: Record<string, BrochureImage[]> = {
  'aluminium-windows': [
    windowCategoryImages['Casement Windows'], windowCategoryImages['French Windows'], windowCategoryImages['Sliding Windows'],
    photo('fixed-window', 'Fixed windows'), photo('tilt-turn-window', 'Tilt & turn windows'),
  ],
  'fabric-glass': fabricImages,
  'internal-partitions': fabricImages,
  'sliding-windows': [
    photo('slim-sliding', 'Slim sliding systems'), photo('slim-partition', 'Slim framed partitions'),
    photo('decorative-sliding', 'Decorative sliding panels'), photo('panoramic-sliding', 'Panoramic sliding systems'),
    photo('minimal-sliding', 'Minimal sliding frames'),
  ],
  'upvc-windows': [
    photo('upvc-window', 'UPVC window systems'), photo('upvc-sliding', 'UPVC sliding windows'),
    photo('upvc-casement', 'UPVC casement windows'), photo('upvc-combination', 'Combination windows'),
    photo('upvc-fixed', 'Fixed glazing'), photo('upvc-bay', 'Bay window configuration'),
  ],
};

export const productionImages: BrochureImage[] = [
  photo('upvc-production', 'UPVC production'), photo('glass-tempering', 'Glass toughening machine'),
  photo('glass-lamination', 'Glass lamination machine'), photo('glass-cutting', 'Glass cutting & engraving'),
  photo('glass-handling', 'Glass material handling'), photo('glass-finishing', 'Glass drilling & finishing'),
];

export function brochureVariantImage(system: string, variant?: string): string | undefined {
  if (!variant) return undefined;
  if (system === 'aluminium-windows') {
    return variant === 'Casement Windows' ? 'brochure/casement-hero' : windowCategoryImages[variant]?.image;
  }
  const images: Record<string, Record<string, string>> = {
    'fabric-glass': { 'Fabric Laminated Glass': 'laminated-fabric', 'Decorative Textile Glass': 'linen-fabric', 'Custom Pattern Glass': 'patterned-fabric' },
    'upvc-windows': { 'UPVC Sliding Windows': 'upvc-sliding', 'UPVC Casement Windows': 'upvc-casement', 'Fixed Windows': 'upvc-fixed', 'Combination Windows': 'upvc-combination' },
  };
  const image = images[system]?.[variant];
  return image ? 'brochure/' + image : undefined;
}
