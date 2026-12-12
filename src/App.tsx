/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {PartnersSection} from './components/PartnersSection';
import {LocationsSection} from './components/LocationsSection';
import {Navbar} from './components/Navbar';
import {OwnersSection} from './components/OwnersSection';
import {ProcessSection} from './components/ProcessSection';
import {ProjectsSection} from './components/ProjectsSection';
import {ServicesSection} from './components/ServicesSection';
import {WhyChooseUsSection} from './components/WhyChooseUsSection';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111317] overflow-x-clip">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <PartnersSection />
        <AboutSection />
        <ServicesSection />
        <ProcessSection />
        <ProjectsSection />
        <OwnersSection />
        <WhyChooseUsSection />
        <LocationsSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
