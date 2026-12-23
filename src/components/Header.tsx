import { useState, useEffect, useRef } from 'react';
import { Phone, Mail, Clock, Search, ChevronDown, Menu, X } from 'lucide-react';
import { CLINIC_INFO, SERVICES } from '../data/clinicData';
import { BrandMark } from './BrandMark';

interface HeaderProps {
  activeSection: string;
  onOpenBooking: (preselectedServiceId?: string, preselectedDoctorId?: string) => void;
  onOpenSearch: () => void;
  onSelectService: (serviceId: string) => void;
  onNavigate: (sectionId: string) => void;
}

export function Header({
  activeSection,
  onOpenBooking,
  onOpenSearch,
  onSelectService,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'servicios' | 'medicos' | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleLinkClick = (sectionId: string) => {
    setOpenMenu(null);
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      {/* Non-sticky top utility strip matching reference screenshot 0001 (hidden on mobile to stay under 15% sticky cap) */}
      <div className="hidden lg:block bg-white border-b border-slate-100">
        <div className="max-w-[1200px] mx-auto px-6 h-11 flex items-center justify-between text-[13px] text-[#556270]">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${CLINIC_INFO.phoneDisplay.replace(/[^+\d]/g, '')}`}
              className="inline-flex items-center gap-2 hover:text-[#1F3344] transition-colors whitespace-nowrap shrink-0 tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#F82454]" strokeWidth={2} />
              <span>{CLINIC_INFO.phoneDisplay}</span>
            </a>
            <a
              href={`mailto:${CLINIC_INFO.email}`}
              className="inline-flex items-center gap-2 hover:text-[#1F3344] transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="h-3.5 w-3.5 text-[#F82454]" strokeWidth={2} />
              <span>{CLINIC_INFO.email}</span>
            </a>
            <span className="inline-flex items-center gap-2 whitespace-nowrap shrink-0">
              <Clock className="h-3.5 w-3.5 text-[#F82454]" strokeWidth={2} />
              <span>{CLINIC_INFO.hoursShort}.</span>
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {[
              { label: 'Facebook', glyph: 'f', href: '#contacto' },
              { label: 'X', glyph: '𝕏', href: '#contacto' },
              { label: 'LinkedIn', glyph: 'in', href: '#contacto' },
              { label: 'Instagram', glyph: 'ig', href: '#contacto' },
            ].map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick('contacto');
                }}
                aria-label={item.label}
                className="h-7 w-7 border border-[#F82454]/60 text-[#1F3344] hover:bg-[#F82454] hover:border-[#F82454] hover:text-white transition-colors inline-flex items-center justify-center text-[11px] font-bold"
              >
                {item.glyph}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main sticky navigation bar: exact 3-zone structure */}
      <header
        ref={navRef}
        className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-6">
          {/* Zone 1: Brand mark */}
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('inicio');
            }}
            className="focus-visible:outline-2 focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
            aria-label="CONSULTORIODRCHUNG Inicio"
          >
            <BrandMark variant="light" />
          </a>

          {/* Zone 2: Reference menus */}
          <nav
            className="hidden lg:flex items-center gap-6 text-[14px] font-medium text-[#1F3344]"
            aria-label="Navegación principal"
          >
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('inicio');
              }}
              className={`relative h-[68px] inline-flex items-center whitespace-nowrap shrink-0 transition-colors hover:text-[#F82454] ${
                activeSection === 'inicio' ? 'text-[#F82454]' : 'text-[#1F3344]'
              }`}
            >
              Inicio
              {activeSection === 'inicio' && (
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#F82454]" />
              )}
            </a>

            <a
              href="#sobre-nosotros"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('sobre-nosotros');
              }}
              className={`relative h-[68px] inline-flex items-center whitespace-nowrap shrink-0 transition-colors hover:text-[#F82454] ${
                activeSection === 'sobre-nosotros' ? 'text-[#F82454]' : 'text-[#1F3344]'
              }`}
            >
              Sobre nosotros
              {activeSection === 'sobre-nosotros' && (
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#F82454]" />
              )}
            </a>

            {/* Servicios Dropdown */}
            <div className="relative h-[68px] flex items-center">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'servicios' ? null : 'servicios')}
                aria-expanded={openMenu === 'servicios'}
                className={`relative h-[68px] inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#F82454] cursor-pointer ${
                  activeSection === 'servicios' ? 'text-[#F82454]' : 'text-[#1F3344]'
                }`}
              >
                Servicios
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === 'servicios' ? 'rotate-180' : ''
                  }`}
                />
                {activeSection === 'servicios' && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#F82454]" />
                )}
              </button>

              {openMenu === 'servicios' && (
                <div className="absolute top-[68px] left-0 w-60 bg-white border border-slate-200 shadow-lg py-2 animate-modal-reveal">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('servicios')}
                    className="w-full text-left px-4 py-2 text-[13px] font-semibold text-[#F82454] hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-100 mb-1"
                  >
                    Ver todos los servicios
                  </button>
                  {SERVICES.map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onSelectService(svc.id);
                      }}
                      className="w-full text-left px-4 py-2 text-[13.5px] text-[#1F3344] hover:bg-slate-50 hover:text-[#F82454] transition-colors cursor-pointer flex items-center justify-between"
                    >
                      <span>{svc.title}</span>
                      <span className="text-[11px] text-slate-400 tabular-nums">{svc.duration}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Médicos Dropdown */}
            <div className="relative h-[68px] flex items-center">
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'medicos' ? null : 'medicos')}
                aria-expanded={openMenu === 'medicos'}
                className={`relative h-[68px] inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#F82454] cursor-pointer ${
                  activeSection === 'medicos' || activeSection === 'testimonios'
                    ? 'text-[#F82454]'
                    : 'text-[#1F3344]'
                }`}
              >
                Médicos
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-150 ${
                    openMenu === 'medicos' ? 'rotate-180' : ''
                  }`}
                />
                {(activeSection === 'medicos' || activeSection === 'testimonios') && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#F82454]" />
                )}
              </button>

              {openMenu === 'medicos' && (
                <div className="absolute top-[68px] left-0 w-56 bg-white border border-slate-200 shadow-lg py-2 animate-modal-reveal">
                  <button
                    type="button"
                    onClick={() => handleLinkClick('medicos')}
                    className="w-full text-left px-4 py-2 text-[13.5px] text-[#1F3344] hover:bg-slate-50 hover:text-[#F82454] transition-colors cursor-pointer"
                  >
                    Dr. Chung (Director Médico)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('medicos')}
                    className="w-full text-left px-4 py-2 text-[13.5px] text-[#1F3344] hover:bg-slate-50 hover:text-[#F82454] transition-colors cursor-pointer"
                  >
                    Equipo médico asociado
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLinkClick('testimonios')}
                    className="w-full text-left px-4 py-2 text-[13.5px] text-[#1F3344] hover:bg-slate-50 hover:text-[#F82454] transition-colors cursor-pointer"
                  >
                    Testimonios de pacientes
                  </button>
                </div>
              )}
            </div>

            <a
              href="#blog"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('blog');
              }}
              className={`relative h-[68px] inline-flex items-center whitespace-nowrap shrink-0 transition-colors hover:text-[#F82454] ${
                activeSection === 'blog' ? 'text-[#F82454]' : 'text-[#1F3344]'
              }`}
            >
              Blog
              {activeSection === 'blog' && (
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#F82454]" />
              )}
            </a>

            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('contacto');
              }}
              className={`relative h-[68px] inline-flex items-center whitespace-nowrap shrink-0 transition-colors hover:text-[#F82454] ${
                activeSection === 'contacto' ? 'text-[#F82454]' : 'text-[#1F3344]'
              }`}
            >
              Contáctanos
              {activeSection === 'contacto' && (
                <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#F82454]" />
              )}
            </a>
          </nav>

          {/* Zone 3: Search trigger + Primary CTA button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Buscar servicios o artículos"
              className="h-10 w-10 inline-flex items-center justify-center text-[#1F3344] hover:text-[#F82454] transition-colors cursor-pointer shrink-0"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={2.2} />
            </button>

            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="hidden sm:inline-flex items-center justify-center bg-[#F82454] hover:bg-[#D91B47] text-white text-[13px] font-bold tracking-wider uppercase px-5 h-10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              CITA
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileOpen}
              className="lg:hidden h-10 w-10 inline-flex items-center justify-center text-[#1F3344] hover:text-[#F82454] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-5 py-4 space-y-1 animate-modal-reveal">
            {[
              { id: 'inicio', label: 'Inicio' },
              { id: 'sobre-nosotros', label: 'Sobre nosotros' },
              { id: 'servicios', label: 'Servicios' },
              { id: 'medicos', label: 'Médicos' },
              { id: 'testimonios', label: 'Testimonios' },
              { id: 'blog', label: 'Blog' },
              { id: 'contacto', label: 'Contáctanos' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`w-full text-left py-2.5 px-2 text-[15px] font-medium border-b border-slate-100 last:border-b-0 ${
                  activeSection === item.id ? 'text-[#F82454]' : 'text-[#1F3344]'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-3 flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenBooking();
                }}
                className="w-full bg-[#F82454] hover:bg-[#D91B47] text-white text-[13px] font-bold tracking-wider uppercase py-3 transition-colors"
              >
                Agendar Cita
              </button>
              <a
                href={`tel:${CLINIC_INFO.phoneDisplay.replace(/[^+\d]/g, '')}`}
                className="text-center text-[13px] text-[#556270] py-1.5 tabular-nums"
              >
                {CLINIC_INFO.phoneDisplay} · {CLINIC_INFO.hoursShort}
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
