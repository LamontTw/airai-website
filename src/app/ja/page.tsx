import StudioHome, { studioMetadata } from '@/components/studio/StudioHome';

export const metadata = studioMetadata('ja');

export default function HomePage() {
  return <StudioHome locale="ja" />;
}
