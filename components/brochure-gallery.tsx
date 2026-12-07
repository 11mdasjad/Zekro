import { Picture, SectionHead } from '@/components/shared';
import type { BrochureImage } from '@/lib/brochure';
import './brochure-gallery.css';

export function BrochureGallery({ images, production = false }: { images: BrochureImage[]; production?: boolean }) {
  return <section className="section warm brochure-section">
    <SectionHead label={production ? 'Our production' : 'From the ZEKRO collection'} title={production ? 'A closer look at production.' : 'Explore the details.'} />
    <div className={'brochure-gallery' + (production ? ' brochure-gallery--production' : '')}>
      {images.map(item => <figure key={item.image}>
        <div className="brochure-gallery-image"><Picture name={item.image} alt={item.title + ' — ZEKRO brochure'} /></div>
        <figcaption>{item.title}</figcaption>
      </figure>)}
    </div>
    <p className="small muted brochure-source">Images from the ZEKRO product brochure.</p>
  </section>;
}
