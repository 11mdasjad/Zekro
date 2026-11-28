import Link from 'next/link';
import {Plus, Diamond} from 'lucide-react';
import {Picture} from '@/components/shared';

export default function HomeHero() {
  return <section className="cinematic-hero" aria-labelledby="hero-title">
    <div className="cinematic-image">
      <Picture name="residence" alt="Contemporary architecture with expansive glass openings and warm interior lighting at dusk" eager/>
    </div>
    <div className="cinematic-inner">
      <div className="cinematic-copy">
        <p className="cinematic-badge"><Diamond size={16} strokeWidth={1.5}/> Architectural glass & aluminium systems</p>
        <h1 id="hero-title">Designed for light.<br/><span>Built for life.</span></h1>
        <p className="cinematic-subtitle">Exceptional systems.<br className="mobile-break"/> Extraordinary spaces.</p>
        <div className="cinematic-actions">
          <Link href="/contact" className="cinematic-cta">Let’s build your vision <span><Plus size={20}/></span></Link>
          <div className="cinematic-expertise"><span className="expertise-mark"><Diamond size={22} strokeWidth={1.3}/></span><p>Architectural expertise.<br/><strong>Since 2003.</strong></p></div>
        </div>
      </div>
      <div className="cinematic-bottom">
        <p>Bringing light, precision and possibility to every space.<br/>Explore glass, aluminium and UPVC systems<br className="desktop-break"/> shaped around your architectural vision.</p>
        <div className="cinematic-discover"><Link href="/products">Explore our systems <span><Plus size={18}/></span></Link><span className="cinematic-caption">Architectural reference photography</span></div>
      </div>
    </div>
  </section>;
}
