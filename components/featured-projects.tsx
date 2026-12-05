'use client';

import {useState} from 'react';
import Link from 'next/link';
import {MapPin, Plus} from 'lucide-react';
import {projects} from '@/lib/content';
import './featured-projects.css';

const categories = ['All projects', 'Residential', 'Commercial'] as const;
type Category = typeof categories[number];

export default function FeaturedProjects() {
  const [category, setCategory] = useState<Category>('All projects');
  const visible = projects.filter(project => category === 'All projects' || project.category === category);

  return <>
    <div className="project-toolbar">
      <div className="project-filters" role="group" aria-label="Filter projects by category">
        {categories.map(item => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>
          {item}<span>{item === 'All projects' ? projects.length : projects.filter(project => project.category === item).length}</span>
        </button>)}
      </div>
      <p className="project-result-count" role="status">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
    </div>
    <div className={'featured-project-grid' + (visible.length === 5 ? ' featured-project-grid--complete' : '')}>
      {visible.map(project => <article className="featured-project-card" key={project.slug}>
        <Link href={'/projects/' + project.slug} className="featured-project-link">
          <div className="featured-project-image">
            <img src={'/images/' + project.image + '.jpg'} alt={project.title + ' — developer project visual'} loading="lazy" decoding="async"/>
            <span className="project-category">{project.category}</span>
          </div>
          <div className="featured-project-copy">
            <p className="project-developer">{project.developer}</p>
            <h3>{project.title}</h3>
            <p className="project-location"><MapPin size={16} strokeWidth={1.6} aria-hidden="true"/><span>{project.location}</span></p>
            <div className="project-card-footer"><span>Explore project</span><span className="project-open-icon"><Plus size={19} aria-hidden="true"/></span></div>
          </div>
        </Link>
      </article>)}
    </div>
  </>;
}
