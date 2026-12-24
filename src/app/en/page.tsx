import StudioHome, { studioMetadata } from '@/components/studio/StudioHome';

export const metadata = studioMetadata('en');

export default function HomePage() {
  return <StudioHome locale="en" />;
}
