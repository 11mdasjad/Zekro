import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { slugify } from '@/lib/content';
import './window-categories.css';

function WindowDrawing({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 80 64" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="7" width="62" height="50" rx="1" />
      {index === 0 ? <>
        <path d="M40 7v50M14 12h21v40H14zM40 12l24-6v52l-24-6z" />
        <path d="M45 29v8M18 44l12-17" opacity=".35" />
      </> : index === 1 ? <>
        <path d="M40 7v50M14 12h21v40H14zM45 12h21v40H45zM18 17l13 30M49 47l13-30" />
        <path d="M31 29v6M49 29v6" strokeWidth="2" />
      </> : <>
        <path d="M14 12h29v40H14zM37 12h29v40H37zM9 61h62M20 33h15m-5-5 5 5-5 5M60 33H45m5-5-5 5 5 5" />
      </>}
    </svg>
  );
}

export function WindowCategories({ variants, current }: { variants: string[]; current?: string }) {
  const descriptions = ['A classic outward opening', 'An elegant double opening', 'Smooth, space-saving movement'];
  return (
    <nav className="window-categories" aria-label="Aluminium window categories">
      <div className="window-categories-heading"><span>Explore window styles</span><span>03 categories</span></div>
      <div className="window-category-grid">
        {variants.map((name, index) => (
          <Link className="window-category" href={'/products/aluminium-windows/' + slugify(name)} key={name} aria-current={current === name ? 'page' : undefined}>
            <div className="window-category-top"><span>0{index + 1}</span><ArrowUpRight size={17} /></div>
            <div className="window-category-drawing"><WindowDrawing index={index} /></div>
            <strong>{name}</strong>
            <span className="window-category-description">{descriptions[index]}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
