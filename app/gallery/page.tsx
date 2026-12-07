import { PageHero } from '@/components/shared';
import Gallery from '@/components/installation-collections';
import { getInstallationCollections } from '@/lib/installation-gallery';

export const metadata = {
  title: 'The Architectural Gallery',
  description: 'Explore window, glass, partition and facade installation references, with ten photographs in each product collection.',
};

export default function GalleryPage() {
  return <>
    <PageHero variant="gallery" image="living" label="Light / space / material" title="A beautiful point of view." description="Find inspiration for your next space. Explore real settings, arranged by window and glass system." />
    <Gallery collections={getInstallationCollections()} />
  </>;
}
