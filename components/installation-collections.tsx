'use client';

import Link from 'next/link';
import { useState } from 'react';
import { InstallationGallery } from '@/components/installation-gallery';
import type { InstallationImage } from '@/lib/installation-gallery';

type Collection = { key: string; title: string; href: string; images: InstallationImage[] };

export default function Gallery({ collections }: { collections: Collection[] }) {
  const [selected, setSelected] = useState(collections[0].key);
  const collection = collections.find(item => item.key === selected) || collections[0];
  return <>
    <div className="section installation-filters-section">
      <p className="eyebrow">Choose a product collection</p>
      <div className="filters" aria-label="Filter photographs by product">
        {collections.map(item => <button key={item.key} aria-pressed={selected === item.key} className={selected === item.key ? 'active' : ''} onClick={() => setSelected(item.key)}>{item.title}</button>)}
      </div>
      <Link className="text-link" href={collection.href}>Explore {collection.title}</Link>
    </div>
    <InstallationGallery key={collection.key} title={collection.title} images={collection.images} />
  </>;
}
