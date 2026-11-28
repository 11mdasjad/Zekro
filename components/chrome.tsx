"use client";
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useState,useEffect,useRef} from 'react';
import {Menu,X,ChevronDown,Plus} from 'lucide-react';
import {systems,site} from '@/lib/content';
export function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const headerRef = useRef<HTMLElement>(null);
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 35);
    onScroll();
    window.addEventListener('scroll', onScroll, {passive:true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {setMenu(false); setMega(false);}
    };
    const closeOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) {setMenu(false); setMega(false);}
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', closeOutside);
    };
  }, []);
  function close() {setMenu(false); setMega(false);}
  return <header ref={headerRef} className={`header ${isHome?'header--home':''} ${scrolled||menu||mega?'solid':''}`}>
    <Link href="/" className="wordmark" aria-label="ZEKRO home" onClick={close}>
      <span className="brand-symbol" aria-hidden="true"><i/><i/></span>
      <span className="brand-text">ZEKRO<small>GLASS & ALUMINIUM SYSTEMS</small></span>
    </Link>
    <nav id="main-navigation" aria-label="Main navigation" className={menu?'navigation open':'navigation'}>
      <Link href="/about" aria-current={pathname==='/about'?'page':undefined} onClick={close}>About ZEKRO</Link>
      <div className="products-nav">
        <button aria-expanded={mega} aria-controls="systems-menu" onClick={()=>setMega(!mega)}>Products & Systems <ChevronDown size={14}/></button>
        {mega&&<div className="mega" id="systems-menu">
          <div><p className="eyebrow">The ZEKRO collection</p><h3>Systems for every<br/>architectural vision.</h3><Link href="/products" className="text-link" onClick={close}>Explore all systems</Link></div>
          <div className="mega-links">
            {systems.map(system=><Link key={system.slug} href={'/products/'+system.slug} onClick={close}>{system.title}<Plus size={14}/></Link>)}
            <Link href="/factory" onClick={close}>Factory & Factory Outlet<Plus size={14}/></Link>
          </div>
        </div>}
      </div>
      <Link href="/factory" aria-current={pathname==='/factory'?'page':undefined} onClick={close}>Factory</Link>
      <Link href="/projects" aria-current={pathname?.startsWith('/projects')?'page':undefined} onClick={close}>Projects</Link>
      <Link href="/contact" aria-current={pathname==='/contact'?'page':undefined} onClick={close}>Contact</Link>
      <Link href="/contact" className="button nav-quote" onClick={close}>Request a quote <span className="nav-quote-icon"><Plus size={17}/></span></Link>
    </nav>
    <button className="mobile-toggle" aria-label={menu?'Close menu':'Open menu'} aria-expanded={menu} aria-controls="main-navigation" onClick={()=>{setMenu(!menu);setMega(false)}}>{menu?<X size={21}/>:<Menu size={21}/>}</button>
  </header>;
}
export function Footer(){return <><section className="closing"><div className="closing-glass" aria-hidden="true"><i/><i/><i/></div><div className="closing-copy"><p className="eyebrow">Bring your vision to life</p><h2>Your next great space.<br/><span>Let’s create it together.</span></h2><Link className="button red" href="/contact">Let’s talk about your project <Plus size={16}/></Link></div></section><footer className="site-footer"><div className="footer-scene" aria-hidden="true"><img src="/images/hero.jpg" alt="" loading="lazy" decoding="async"/></div><div className="footer-intro"><p className="eyebrow">Glass. Aluminium. Possibility.</p><h2>Beautiful spaces begin<br/>with a clearer vision.</h2></div><div className="footer-main"><div><Link className="wordmark" href="/"><span className="brand-symbol" aria-hidden="true"><i/><i/></span><span className="brand-text">ZEKRO<small>GLASS & ALUMINIUM SYSTEMS</small></span></Link><p>Architectural Glass &<br/>Aluminium Systems</p><p className="muted small">A brand by Indian Glass and Aluminum Works.</p></div><div><p className="eyebrow">Explore</p><Link href="/about">About ZEKRO</Link><Link href="/products">Products & Systems</Link><Link href="/factory">Factory & Manufacturing</Link><Link href="/projects">Projects & Gallery</Link><Link href="/resources">Technical Resources</Link></div><div><p className="eyebrow">Visit us</p><p>{site.address}</p><a href="https://www.google.com/maps/search/?api=1&query=Kuan+mohalla+Tughlaqabad+Village+New+Delhi+110044" target="_blank" rel="noreferrer" className="text-link">Get directions</a></div><div><p className="eyebrow">Start a conversation</p><a className="footer-phone" href={'tel:'+site.tel}>{site.phone}</a><a href={site.whatsapp} target="_blank" rel="noreferrer">Connect on WhatsApp</a><Link href="/contact">Send a project enquiry</Link></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} ZEKRO. All rights reserved.</span><span>Precision in every detail.</span><Link href="/privacy">Privacy policy</Link></div></footer><a className="whatsapp" href={site.whatsapp} aria-label="Chat with ZEKRO on WhatsApp" target="_blank" rel="noreferrer"><img src="/images/whatsapp.svg" width={26} height={26} alt="" aria-hidden="true"/></a></>}
export function Reveal(){useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08});const observe=()=>document.querySelectorAll('.reveal:not(.visible)').forEach(el=>observer.observe(el));observe();const mutation=new MutationObserver(observe);mutation.observe(document.body,{childList:true,subtree:true});return()=>{observer.disconnect();mutation.disconnect()}},[]);return null}
