/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback } from 'react';
import {
  SERVICES,
  INITIAL_TESTIMONIALS,
  AppointmentRecord,
  TestimonialItem,
  ArticleItem,
} from './data/clinicData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { FeatureStrip } from './components/FeatureStrip';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { InsuranceBanner } from './components/InsuranceBanner';
import { DoctorsAndTestimonials } from './components/DoctorsAndTestimonials';
import { BlogSection } from './components/BlogSection';
import { AppointmentScheduler } from './components/AppointmentScheduler';
import { ContactAndFooter } from './components/ContactAndFooter';
import {
  ServiceDetailModal,
  ArticleModal,
  SearchModal,
  QuickBookingModal,
  ScheduleModal,
  InsuranceModal,
  AddTestimonialModal,
} from './components/Modals';

const STORAGE_APPOINTMENTS = 'consultoriodrchung_appointments_v1';
const STORAGE_TESTIMONIALS = 'consultoriodrchung_testimonials_v1';

const SECTION_IDS = [
  'inicio',
  'sobre-nosotros',
  'servicios',
  'medicos',
  'testimonios',
  'blog',
  'agenda',
  'contacto',
];

function loadAppointments(): AppointmentRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_APPOINTMENTS);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadTestimonials(): TestimonialItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_TESTIMONIALS);
    if (!raw) return INITIAL_TESTIMONIALS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_TESTIMONIALS;
  } catch {
    return INITIAL_TESTIMONIALS;
  }
}

export default function App() {
  const [activeSection, setActiveSection] = useState('inicio');

  // Persisted state
  const [appointments, setAppointments] = useState<AppointmentRecord[]>(() => loadAppointments());
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(() => loadTestimonials());

  // Modal & selection states
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingServiceId, setBookingServiceId] = useState<string | undefined>(undefined);
  const [bookingDoctorId, setBookingDoctorId] = useState<string | undefined>(undefined);
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<ArticleItem | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [insuranceOpen, setInsuranceOpen] = useState(false);
  const [testimonialModalOpen, setTestimonialModalOpen] = useState(false);

  // Sync persistence
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_APPOINTMENTS, JSON.stringify(appointments));
    } catch {
      // ignore storage quota errors
    }
  }, [appointments]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TESTIMONIALS, JSON.stringify(testimonials));
    } catch {
      // ignore storage quota errors
    }
  }, [testimonials]);

  // Scroll spy for header active underline
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 160;
      let current = 'inicio';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current === 'agenda' ? 'contacto' : current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const openBookingModal = useCallback((serviceId?: string, doctorId?: string) => {
    setBookingServiceId(serviceId);
    setBookingDoctorId(doctorId);
    setBookingOpen(true);
  }, []);

  const handleCreateAppointment = useCallback((record: AppointmentRecord) => {
    setAppointments((prev) => [record, ...prev]);
  }, []);

  const handleCancelAppointment = useCallback((id: string) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleAddTestimonial = useCallback((item: TestimonialItem) => {
    setTestimonials((prev) => [item, ...prev]);
  }, []);

  const activeService = selectedServiceId
    ? SERVICES.find((s) => s.id === selectedServiceId) ?? null
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#5A6876]">
      <Header
        activeSection={activeSection}
        onOpenBooking={openBookingModal}
        onOpenSearch={() => setSearchOpen(true)}
        onSelectService={(id) => setSelectedServiceId(id)}
        onNavigate={navigateTo}
      />

      <main className="flex-1">
        <HeroSection onOpenBooking={openBookingModal} onNavigate={navigateTo} />

        <FeatureStrip />

        <AboutSection
          onOpenBooking={() => openBookingModal('consultas', 'dr-chung')}
          onOpenSchedule={() => setScheduleOpen(true)}
        />

        <ServicesSection
          onSelectService={(id) => setSelectedServiceId(id)}
          onBookService={(id) => openBookingModal(id, 'dr-chung')}
        />

        <InsuranceBanner
          onOpenInsurance={() => setInsuranceOpen(true)}
          onNavigateAbout={() => navigateTo('sobre-nosotros')}
        />

        <DoctorsAndTestimonials
          testimonials={testimonials}
          onBookWithDoctor={(docId) => openBookingModal('consultas', docId)}
          onOpenAddTestimonial={() => setTestimonialModalOpen(true)}
        />

        <BlogSection onSelectArticle={(art) => setSelectedArticle(art)} />

        <AppointmentScheduler
          appointments={appointments}
          onCreateAppointment={handleCreateAppointment}
          onCancelAppointment={handleCancelAppointment}
          initialServiceId={bookingServiceId}
          initialDoctorId={bookingDoctorId}
        />

        <ContactAndFooter
          onOpenBooking={() => openBookingModal()}
          onOpenSchedule={() => setScheduleOpen(true)}
          onNavigate={navigateTo}
        />
      </main>

      {/* Modals */}
      <ServiceDetailModal
        service={activeService}
        onClose={() => setSelectedServiceId(null)}
        onBookService={(id) => openBookingModal(id, 'dr-chung')}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        onBookRelated={(serviceId) => openBookingModal(serviceId, 'dr-chung')}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectService={(id) => setSelectedServiceId(id)}
        onSelectArticle={(art) => setSelectedArticle(art)}
        onBookDoctor={(docId) => openBookingModal('consultas', docId)}
      />

      <QuickBookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        appointments={appointments}
        onCreateAppointment={handleCreateAppointment}
        onCancelAppointment={handleCancelAppointment}
        initialServiceId={bookingServiceId}
        initialDoctorId={bookingDoctorId}
      />

      <ScheduleModal
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        onOpenBooking={() => openBookingModal()}
      />

      <InsuranceModal
        open={insuranceOpen}
        onClose={() => setInsuranceOpen(false)}
        onOpenBooking={() => openBookingModal()}
      />

      <AddTestimonialModal
        open={testimonialModalOpen}
        onClose={() => setTestimonialModalOpen(false)}
        onAddTestimonial={handleAddTestimonial}
      />
    </div>
  );
}
