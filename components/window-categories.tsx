import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { slugify } from '@/lib/content';
import './window-categories.css';
import { Picture } from '@/components/shared';
import { windowCategoryImages } from '@/lib/brochure';

export function WindowCategories({ variants, current }: { variants: string[]; current?: string }) {
  const descriptions = ['A classic outward opening', 'An elegant double opening', 'Smooth, space-saving movement'];
  return (
    <nav className="window-categories" aria-label="Aluminium window categories">
      <div className="window-categories-heading"><span>Explore window styles</span><span>03 categories</span></div>
      <div className="window-category-grid">
        {variants.map((name, index) => (
          <Link className="window-category" href={'/products/aluminium-windows/' + slugify(name)} key={name} aria-current={current === name ? 'page' : undefined}>
            <div className="window-category-top"><span>0{index + 1}</span><ArrowUpRight size={17} /></div>
            <div className="window-category-photo"><Picture name={windowCategoryImages[name].image} alt={windowCategoryImages[name].title}/></div>
            <strong>{name}</strong>
            <span className="window-category-description">{descriptions[index]}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
