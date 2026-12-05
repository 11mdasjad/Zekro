import {PageHero,SectionHead} from '@/components/shared';
import Gallery from '@/components/gallery';
import FeaturedProjects from '@/components/featured-projects';
export const metadata={title:'Projects & Architectural Gallery',description:'Explore ZEKRO projects including M3M Capital, ATS Picturesque Reprieves, ATS Kinghood Drive, ATS Destinaire and ATS Golf Meadows Lifestyle.'};
export default function Projects(){return <>
  <PageHero label="Our projects" title="Our work. Across landmarks." description="Explore our project portfolio across Gurugram, Noida, Greater Noida West and Punjab." image="projects/m3m-capital-wide" imageAspectRatio="1975 / 945" variant="project" imageAlt="M3M Capital, Sector 113, Gurugram — developer project visual" imageNote="M3M Capital · Developer project visual"/>
  <section className="section project-portfolio" id="featured-projects" aria-labelledby="portfolio-title"><div className="project-portfolio-heading"><div><p className="eyebrow">Selected projects</p><h2 id="portfolio-title">Landmarks we are part of.</h2></div><p>Explore our work across residential and commercial developments in North India.</p></div><FeaturedProjects/><p className="small muted reference-note">Project visuals sourced from developer websites; imagery may include architectural renders.</p></section>
  <section className="section warm"><SectionHead label="The inspiration gallery" title="A new way to see space." description="Explore architectural references across materials and applications."/><Gallery/></section>
</>}
