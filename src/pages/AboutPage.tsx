import AboutSection from '../components/about/AboutSection';
import CatIcon from '../components/interactive/CatIcon';
import FloatingElement from '../components/interactive/FloatingElement';

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 80 }}>
      <AboutSection />
      <div style={{ display: 'flex', justifyContent: 'center', gap: 24, padding: '0 24px 80px' }}>
        <FloatingElement speed={3} amplitude={6}>
          <CatIcon variant="full" size="lg" interactive />
        </FloatingElement>
      </div>
    </div>
  );
}
