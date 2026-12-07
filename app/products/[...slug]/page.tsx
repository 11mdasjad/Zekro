import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { Plus, Check } from 'lucide-react';
import { BrochureGallery } from '@/components/brochure-gallery';
import { InstallationGallery } from '@/components/installation-gallery';
import { WindowCategories } from '@/components/window-categories';
import { PageHero, SystemCard, SectionHead } from '@/components/shared';
import { brochureGalleries, brochureVariantImage } from '@/lib/brochure';
import { getInstallationGallery } from '@/lib/installation-gallery';
import { systems, slugify } from '@/lib/content';

const oldWindowSlugs: Record<string, string> = {
  'casment-windows': 'casement-windows',
  'slinding-windows': 'sliding-windows',
};

function resolve(parts: string[]) {
  const system = systems.find(item => item.slug === parts[0]);
  const selected = system?.slug === 'aluminium-windows' ? oldWindowSlugs[parts[1]] || parts[1] : parts[1];
  const variant = system && parts.length === 2 ? system.variants.find(item => slugify(item) === selected) : undefined;
  return system && parts.length <= 2 && (parts.length === 1 || variant) ? { system, variant } : null;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const found = resolve((await params).slug);
  return { title: found?.variant || found?.system.title || 'System not found', description: found?.system.description };
}

export default async function Product({ params }: { params: Promise<{ slug: string[] }> }) {
  const parts = (await params).slug;
  const found = resolve(parts);
  if (!found) notFound();
  if (parts[0] === 'aluminium-windows' && oldWindowSlugs[parts[1]]) {
    permanentRedirect('/products/aluminium-windows/' + oldWindowSlugs[parts[1]]);
  }
  const { system: s, variant } = found;
  const title = variant || s.title;
  const image = brochureVariantImage(s.slug, variant) || s.image;
  const brochure = brochureGalleries[s.slug];
  const installations = getInstallationGallery(s.slug, variant);
  const galleryTitle = s.slug === 'aluminium-windows' ? variant || 'Aluminium windows' : s.short;

  return <>
    <PageHero label={'Products & systems / ' + s.short} title={title} description={s.tag} image={image}
      imageAlt={brochure ? title + ' — ZEKRO product brochure' : undefined}
      imageNote={brochure ? 'ZEKRO product brochure' : undefined} variant="product">
      {s.slug === 'aluminium-windows' && <WindowCategories variants={s.variants} current={variant} />}
    </PageHero>
    <section className="section detail-intro">
      <div><p className="eyebrow">The overview</p><h2>Designed around<br />your architecture.</h2></div>
      <div>
        <p className="lead">{s.description}</p>
        {variant && <p className="muted">Explore {variant.toLowerCase()} within our {s.short.toLowerCase()} collection. The final configuration is selected around your opening sizes, application and design requirements.</p>}
        <Link className="button dark" href={'/contact?product=' + encodeURIComponent(title)}>Enquire now <Plus size={16} /></Link>
        <div className="installation-gallery-link"><a className="text-link" href="#installation-gallery">Explore {installations.length} installation references</a></div>
      </div>
    </section>
    <InstallationGallery images={installations} title={galleryTitle} />
    <section className="section detail-grid warm">
      <div><p className="eyebrow">Design considerations</p><h2>Details that define<br />the experience.</h2><ul className="feature-list">{s.features.map(feature => <li key={feature}><Check size={18} />{feature}</li>)}</ul></div>
      <div><h3>Application areas</h3><div className="tags">{s.applications.map(application => <span key={application}>{application}</span>)}</div><h3>Material & finish options</h3><p>{s.finishes}</p><p className="small muted">Performance depends on the complete system, selected materials and installation. Request project-specific documentation.</p></div>
    </section>
    {s.slug !== 'aluminium-windows' && <section className="section">
      <SectionHead label="The collection" title={variant ? 'Explore related configurations.' : 'Find your configuration.'} />
      <div className="configuration-list">{s.variants.map(configuration => <Link href={'/products/' + s.slug + '/' + slugify(configuration)} key={configuration} aria-current={configuration === variant ? 'page' : undefined}>{configuration}<Plus size={18} /></Link>)}</div>
    </section>}
    <section className="section dark-section specs">
      <div><p className="eyebrow">Technical information</p><h2>Precision starts<br />with specification.</h2><p>Share your drawings and requirements to establish a suitable system.</p><Link className="button gold" href={'/contact?product=' + encodeURIComponent(title) + '&type=Technical+specification'}>Request specifications <Plus size={16} /></Link></div>
      <div><dl>{['Profile / glass make-up', 'Dimensions & thickness', 'Thermal & acoustic performance', 'Hardware & finish', 'Test standards & warranty'].map(item => <div key={item}><dt>{item}</dt><dd>To be confirmed</dd></div>)}</dl><p className="small muted">Verified technical sheets and brochures will be added when available. No performance ratings are assumed.</p></div>
    </section>
    {brochure && !variant && <BrochureGallery images={brochure} />}
    <section className="section warm"><SectionHead label="More to explore" title="Connected by design." /><div className="system-grid related">{systems.filter(item => item.slug !== s.slug).slice(0, 3).map(item => <SystemCard key={item.slug} system={item} />)}</div></section>
  </>;
}
