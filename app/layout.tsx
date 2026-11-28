import type {Metadata} from 'next';
import {Header,Footer,Reveal} from '@/components/chrome';
import {site} from '@/lib/content';
import './globals.css';
import './cinematic.css';
export const metadata:Metadata={metadataBase:new URL(site.origin),title:{default:'ZEKRO — Architectural Glass & Aluminium Systems',template:'%s | ZEKRO'},description:'Architectural glass, aluminium and UPVC systems by ZEKRO. Explore windows, partitions, facades and manufacturing in New Delhi.',icons:{icon:'/favicon.svg'}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><head><link rel="preload" href="/fonts/PayPalOpen-Regular.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/><link rel="preload" href="/fonts/PayPalOpen-Medium.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/></head><body><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><Reveal/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'Organization',name:'ZEKRO',url:site.origin,telephone:site.tel,foundingDate:'2003',address:{'@type':'PostalAddress',streetAddress:'Kuan mohalla, Tughlaqabad Village',addressLocality:'New Delhi',postalCode:'110044',addressCountry:'IN'}})}}/></body></html>}
