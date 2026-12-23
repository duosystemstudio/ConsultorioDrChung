import { useState, useMemo, useEffect, FormEvent } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Trash2,
  Video,
  Building2,
  AlertCircle,
} from 'lucide-react';
import {
  SERVICES,
  DOCTORS,
  TIME_SLOTS,
  getUpcomingDates,
  AppointmentRecord,
} from '../data/clinicData';
import { SectionDivider } from './BrandMark';

interface AppointmentSchedulerProps {
  appointments: AppointmentRecord[];
  onCreateAppointment: (record: AppointmentRecord) => void;
  onCancelAppointment: (id: string) => void;
  initialServiceId?: string;
  initialDoctorId?: string;
  compact?: boolean;
}

export function AppointmentScheduler({
  appointments,
  onCreateAppointment,
  onCancelAppointment,
  initialServiceId,
  initialDoctorId,
  compact = false,
}: AppointmentSchedulerProps) {
  const upcomingDates = useMemo(() => getUpcomingDates(6), []);

  const [serviceId, setServiceId] = useState(initialServiceId || SERVICES[0].id);
  const [doctorId, setDoctorId] = useState(initialDoctorId || DOCTORS[0].id);
  const [modality, setModality] = useState<'Presencial' | 'Teleconsulta'>('Presencial');
  const [selectedDate, setSelectedDate] = useState(upcomingDates[0]?.iso ?? '');
  const [selectedTime, setSelectedTime] = useState('');
  const [patientName, setPatientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');
  const [lastConfirmed, setLastConfirmed] = useState<AppointmentRecord | null>(null);

  useEffect(() => {
    if (initialServiceId) setServiceId(initialServiceId);
  }, [initialServiceId]);

  useEffect(() => {
    if (initialDoctorId) setDoctorId(initialDoctorId);
  }, [initialDoctorId]);

  const selectedService = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[0];
  const selectedDoctor = DOCTORS.find((d) => d.id === doctorId) ?? DOCTORS[0];

  const reservedSlotsForDay = useMemo(() => {
    return new Set(
      appointments
        .filter((a) => a.date === selectedDate && a.doctorName === selectedDoctor.name)
        .map((a) => a.time)
    );
  }, [appointments, selectedDate, selectedDoctor.name]);

  // Ensure selected time clears if it becomes reserved
  useEffect(() => {
    if (selectedTime && reservedSlotsForDay.has(selectedTime)) {
      setSelectedTime('');
    }
  }, [selectedTime, reservedSlotsForDay]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError('');

    if (!selectedDate) {
      setError('Selecciona una fecha disponible.');
      return;
    }
    if (!selectedTime) {
      setError('Elige un horario disponible para tu cita.');
      return;
    }
    if (patientName.trim().length < 3) {
      setError('Ingresa tu nombre completo.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Ingresa un correo electrónico válido.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 7) {
      setError('Ingresa un número de teléfono o WhatsApp válido.');
      return;
    }

    const codeSuffix = String(Math.floor(1000 + Math.random() * 9000));
    const newAppointment: AppointmentRecord = {
      id: `${Date.now()}-${codeSuffix}`,
      reference: `DC-${codeSuffix}`,
      serviceId: selectedService.id,
      serviceTitle: selectedService.title,
      doctorName: selectedDoctor.name,
      modality,
      date: selectedDate,
      time: selectedTime,
      patientName: patientName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      reason: reason.trim(),
      createdAt: new Date().toISOString(),
    };

    onCreateAppointment(newAppointment);
    setLastConfirmed(newAppointment);
    setSelectedTime('');
    setReason('');
  };

  const formContent = (
    <div>
      {lastConfirmed ? (
        <div className="bg-white border border-emerald-600/30 p-7 sm:p-9 text-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-700 mb-4">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="text-[24px] font-bold text-[#1F3344]">Cita confirmada</h3>
          <p className="mt-2 text-[14.5px] text-[#5A6876] max-w-md mx-auto">
            Hemos registrado tu solicitud en nuestra agenda. Guarda tu código de referencia para
            cualquier cambio o consulta previa.
          </p>

          <div className="mt-6 max-w-md mx-auto bg-[#F7F8FA] border border-slate-200 p-5 text-left space-y-2.5 text-[14px]">
            <div className="flex justify-between gap-4 border-b border-slate-200 pb-2">
              <span className="text-[#5A6876]">Código de reserva</span>
              <span className="font-bold text-[#F82454] tabular-nums">{lastConfirmed.reference}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#5A6876]">Paciente</span>
              <span className="font-semibold text-[#1F3344]">{lastConfirmed.patientName}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#5A6876]">Servicio</span>
              <span className="font-semibold text-[#1F3344]">{lastConfirmed.serviceTitle}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#5A6876]">Especialista</span>
              <span className="font-semibold text-[#1F3344]">{lastConfirmed.doctorName}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#5A6876]">Fecha y hora</span>
              <span className="font-semibold text-[#1F3344] tabular-nums">
                {lastConfirmed.date} · {lastConfirmed.time}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[#5A6876]">Modalidad</span>
              <span className="font-semibold text-[#1F3344]">{lastConfirmed.modality}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setLastConfirmed(null)}
            className="mt-7 bg-[#1F3344] hover:bg-[#172734] text-white text-[13px] font-bold uppercase tracking-wider px-7 py-3.5 transition-colors cursor-pointer"
          >
            Agendar otra cita
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Row 1: Service, Doctor, Modality */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label
                htmlFor={compact ? 'modal-service' : 'agenda-service'}
                className="block text-[12.5px] font-bold uppercase tracking-wider text-[#1F3344] mb-2"
              >
                Servicio
              </label>
              <select
                id={compact ? 'modal-service' : 'agenda-service'}
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="w-full h-11 px-3.5 bg-white border border-slate-300 text-[14px] text-[#1F3344] focus:border-[#F82454] focus:outline-none"
              >
                {SERVICES.map((svc) => (
                  <option key={svc.id} value={svc.id}>
                    {svc.title} ({svc.fee})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor={compact ? 'modal-doctor' : 'agenda-doctor'}
                className="block text-[12.5px] font-bold uppercase tracking-wider text-[#1F3344] mb-2"
              >
                Médico
              </label>
              <select
                id={compact ? 'modal-doctor' : 'agenda-doctor'}
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                className="w-full h-11 px-3.5 bg-white border border-slate-300 text-[14px] text-[#1F3344] focus:border-[#F82454] focus:outline-none"
              >
                {DOCTORS.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-[12.5px] font-bold uppercase tracking-wider text-[#1F3344] mb-2">
                Modalidad
              </span>
              <div className="grid grid-cols-2 border border-slate-300 h-11 bg-[#F7F8FA]">
                <button
                  type="button"
                  onClick={() => setModality('Presencial')}
                  className={`inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                    modality === 'Presencial'
                      ? 'bg-[#1F3344] text-white'
                      : 'text-[#5A6876] hover:text-[#1F3344]'
                  }`}
                >
                  <Building2 className="h-3.5 w-3.5" />
                  <span>Presencial</span>
                </button>
                <button
                  type="button"
                  onClick={() => setModality('Teleconsulta')}
                  className={`inline-flex items-center justify-center gap-1.5 text-[13px] font-semibold transition-colors cursor-pointer ${
                    modality === 'Teleconsulta'
                      ? 'bg-[#1F3344] text-white'
                      : 'text-[#5A6876] hover:text-[#1F3344]'
                  }`}
                >
                  <Video className="h-3.5 w-3.5" />
                  <span>Virtual</span>
                </button>
              </div>
            </div>
          </div>

          {/* Row 2: Date Picker & Slot Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            <div>
              <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#1F3344] mb-2.5 flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#F82454]" />
                <span>Elige una fecha</span>
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 gap-2">
                {upcomingDates.map((d) => {
                  const active = selectedDate === d.iso;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      onClick={() => setSelectedDate(d.iso)}
                      className={`py-2.5 px-2 border text-center transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1F3344] border-[#1F3344] text-white'
                          : 'bg-white border-slate-300 text-[#1F3344] hover:border-[#F82454]'
                      }`}
                    >
                      <span
                        className={`block text-[11px] uppercase tracking-wider ${
                          active ? 'text-slate-300' : 'text-[#5A6876]'
                        }`}
                      >
                        {d.dayName}
                      </span>
                      <span className="block text-[17px] font-bold tabular-nums leading-tight mt-0.5">
                        {d.dayNum}
                      </span>
                      <span
                        className={`block text-[11px] ${
                          active ? 'text-[#F82454] font-semibold' : 'text-[#5A6876]'
                        }`}
                      >
                        {d.month}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-[12.5px] font-bold uppercase tracking-wider text-[#1F3344] mb-2.5 flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#F82454]" />
                <span>Horarios disponibles</span>
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2">
                {TIME_SLOTS.map((slot) => {
                  const isReserved = reservedSlotsForDay.has(slot);
                  const active = selectedTime === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isReserved}
                      onClick={() => setSelectedTime(slot)}
                      className={`h-11 border text-[13.5px] font-semibold tabular-nums transition-colors ${
                        isReserved
                          ? 'bg-slate-100 border-slate-200 text-slate-400 line-through cursor-not-allowed'
                          : active
                          ? 'bg-[#F82454] border-[#F82454] text-white cursor-pointer'
                          : 'bg-white border-slate-300 text-[#1F3344] hover:border-[#F82454] cursor-pointer'
                      }`}
                    >
                      {slot}
                    </button>
                  );
                })}
              </div>
              <p className="text-[12px] text-[#5A6876] mt-2">
                Horario de consultas: Lunes a Viernes, 12:00 PM a 6:00 PM · Duración estimada:{' '}
                {selectedService.duration}.
              </p>
            </div>
          </div>

          {/* Row 3: Patient info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2 border-t border-slate-200">
            <div>
              <label
                htmlFor={compact ? 'modal-name' : 'agenda-name'}
                className="block text-[12.5px] font-semibold text-[#1F3344] mb-1.5"
              >
                Nombre completo *
              </label>
              <input
                id={compact ? 'modal-name' : 'agenda-name'}
                type="text"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Ej. María Fernanda Quispe"
                className="w-full h-11 px-3.5 bg-white border border-slate-300 text-[14px] text-[#1F3344] focus:border-[#F82454] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor={compact ? 'modal-email' : 'agenda-email'}
                className="block text-[12.5px] font-semibold text-[#1F3344] mb-1.5"
              >
                Correo electrónico *
              </label>
              <input
                id={compact ? 'modal-email' : 'agenda-email'}
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="correo@ejemplo.com"
                className="w-full h-11 px-3.5 bg-white border border-slate-300 text-[14px] text-[#1F3344] focus:border-[#F82454] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor={compact ? 'modal-phone' : 'agenda-phone'}
                className="block text-[12.5px] font-semibold text-[#1F3344] mb-1.5"
              >
                Teléfono / WhatsApp *
              </label>
              <input
                id={compact ? 'modal-phone' : 'agenda-phone'}
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Ej. 6000-0000"
                className="w-full h-11 px-3.5 bg-white border border-slate-300 text-[14px] text-[#1F3344] focus:border-[#F82454] focus:outline-none tabular-nums"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor={compact ? 'modal-reason' : 'agenda-reason'}
              className="block text-[12.5px] font-semibold text-[#1F3344] mb-1.5"
            >
              Motivo breve de consulta (opcional y confidencial)
            </label>
            <textarea
              id={compact ? 'modal-reason' : 'agenda-reason'}
              rows={2}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Ej. Control anual preventivo, revisión de resultados..."
              className="w-full p-3.5 bg-white border border-slate-300 text-[14px] text-[#1F3344] focus:border-[#F82454] focus:outline-none resize-none"
            />
          </div>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-[13.5px]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
            <p className="text-[12.5px] text-[#5A6876]">
              Tarifa referencial:{' '}
              <strong className="text-[#1F3344] tabular-nums">{selectedService.fee}</strong> · Sin
              pago adelantado obligatorio.
            </p>
            <button
              type="submit"
              className="bg-[#F82454] hover:bg-[#D91B47] text-white text-[13px] font-bold uppercase tracking-wider px-8 py-4 transition-colors cursor-pointer whitespace-nowrap"
            >
              Confirmar cita
            </button>
          </div>
        </form>
      )}
    </div>
  );

  if (compact) {
    return formContent;
  }

  return (
    <section id="agenda" className="bg-[#F7F8FA] py-20 lg:py-24 border-b border-slate-200/80">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[30px] sm:text-[34px] font-bold text-[#1F3344] tracking-tight">
            Agenda tu cita en línea
          </h2>
          <SectionDivider align="center" />
          <p className="mt-5 text-[15px] leading-[1.7] text-[#5A6876]">
            Elige el servicio, modalidad y horario disponible con el Dr. Chung o su equipo médico.
            Confirmación inmediata en pantalla.
          </p>
        </div>

        <div className="mt-12 bg-white border border-slate-200 p-6 sm:p-9 lg:p-11">
          {formContent}
        </div>

        {/* Saved appointments list */}
        {appointments.length > 0 && (
          <div className="mt-8 bg-white border border-slate-200 p-6 sm:p-8">
            <h3 className="text-[17px] font-bold text-[#1F3344] mb-4">
              Mis citas agendadas ({appointments.length})
            </h3>
            <div className="divide-y divide-slate-100">
              {appointments.map((apt) => (
                <div
                  key={apt.id}
                  className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[14px]"
                >
                  <div>
                    <p className="font-bold text-[#1F3344]">
                      {apt.serviceTitle}{' '}
                      <span className="font-normal text-[#5A6876]">con {apt.doctorName}</span>
                    </p>
                    <p className="text-[13px] text-[#5A6876] tabular-nums mt-0.5">
                      Código {apt.reference} · {apt.date} a las {apt.time} · {apt.modality} ·{' '}
                      {apt.patientName}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCancelAppointment(apt.id)}
                    className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-red-700 hover:text-red-900 cursor-pointer whitespace-nowrap self-start sm:self-center"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Cancelar cita</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
