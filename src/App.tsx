import { useState } from 'react';
import { TabletId } from './data/guideData';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MythsAndFinalistsSection } from './components/MythsAndFinalistsSection';
import { FreeSuiteSection } from './components/FreeSuiteSection';
import { HardwareDeepDiveSection } from './components/HardwareDeepDiveSection';
import { EcosystemM1Section } from './components/EcosystemM1Section';
import { BatterySection } from './components/BatterySection';
import { DecisionSection } from './components/DecisionSection';
import { ImageLightbox, LightboxImage } from './components/ImageLightbox';

export default function App() {
  const [selectedTabletId, setSelectedTabletId] = useState<TabletId>('pad4');
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  return (
    <div className="min-h-screen bg-[#0A0A0C] text-[#F5F5F7]">
      <Navbar />
      <main>
        <HeroSection
          selectedId={selectedTabletId}
          onSelect={setSelectedTabletId}
          onZoomImage={setLightboxImage}
        />
        <MythsAndFinalistsSection
          selectedId={selectedTabletId}
          onSelect={setSelectedTabletId}
          onZoomImage={setLightboxImage}
        />
        <FreeSuiteSection onZoomImage={setLightboxImage} />
        <HardwareDeepDiveSection
          selectedId={selectedTabletId}
          onSelect={setSelectedTabletId}
        />
        <EcosystemM1Section onZoomImage={setLightboxImage} />
        <BatterySection />
        <DecisionSection
          selectedId={selectedTabletId}
          onSelect={setSelectedTabletId}
        />
      </main>
      <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />
    </div>
  );
}
