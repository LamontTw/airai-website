import StudioHome, { studioMetadata } from '@/components/studio/StudioHome';

export const metadata = studioMetadata('zh');

export default function HomePage() {
  return <StudioHome locale="zh" />;
}
