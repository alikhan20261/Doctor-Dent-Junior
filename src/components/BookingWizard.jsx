import { useMemo, useState } from "react";
import { Icon } from "./Icons.jsx";
import { DOCTORS, SERVICES, SHORT_ADDRESS } from "../data/clinic.js";
import {
  buildDays,
  buildSlots,
  bookingMessage,
  formatDayLong,
  formatDayShort,
  slotPeriod,
  toISODate,
  waLink,
  WEEKDAYS_SHORT,
} from "../lib/booking.js";
import { tr, useLang, useT } from "../i18n.js";

const PERIODS = ["morning", "afternoon", "evening"];

export default function BookingWizard({ initialService, initialDoctor }) {
  const { lang } = useLang();
  const t = useT();
  const b = t.booking;

  const days = useMemo(() => buildDays(), []);
  const [step, setStep] = useState(0);
  const [serviceId, setServiceId] = useState(initialService || "");
  const [doctorId, setDoctorId] = useState(initialDoctor || "any");
  const [dateISO, setDateISO] = useState(() => {
    const first = days.find((day) => buildSlots(toISODate(day)).length > 0);
    return toISODate(first || days[0]);
  });
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ name: "", phone: "", child: "", comment: "" });
  const [error, setError] = useState("");

  const service = SERVICES.find((item) => item.id === serviceId);
  const serviceLabel = service
    ? tr(service.name, lang)
    : serviceId === "other"
      ? lang === "kz"
        ? "Кеңес / диагнозды анықтау"
        : "Консультация / нужна помощь с выбором"
      : null;
  const doctor = DOCTORS.find((item) => item.id === doctorId);
  const slots = buildSlots(dateISO);
  const selectedDate = days.find((day) => toISODate(day) === dateISO) || days[0];

  const stepLabels = [b.step1, b.step2, b.step3, b.step4];

  function canGoNext() {
    if (step === 0) return Boolean(serviceId);
    if (step === 1) return Boolean(doctorId);
    if (step === 2) return Boolean(time);
    return true;
  }

  function next() {
    if (step === 2 && !time) return;
    setStep((s) => Math.min(3, s + 1));
  }

  function back() {
    setStep((s) => Math.max(0, s - 1));
  }

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError("");
  }

  const message = bookingMessage({
    lang,
    service: serviceLabel,
    doctor: doctor ? doctor.name : b.anyDoctor,
    dateLabel: selectedDate ? formatDayLong(selectedDate, lang) : null,
    time: time || null,
    name: form.name.trim() || null,
    phone: form.phone.trim() || null,
    child: form.child.trim() || null,
    comment: form.comment.trim() || null,
  });

  function handleSubmit(event) {
    if (!form.name.trim() || form.phone.trim().length < 5) {
      event.preventDefault();
      setError(b.required);
    }
  }

  return (
    <div className="wizard">
      <ol className="wizard-progress">
        {stepLabels.map((label, index) => (
          <li
            key={label}
            className={
              index === step ? "is-current" : index < step ? "is-done" : ""
            }
          >
            <button
              type="button"
              onClick={() => index < step && setStep(index)}
              disabled={index > step}
            >
              <span className="wizard-num">
                {index < step ? <Icon name="check" size={14} /> : index + 1}
              </span>
              <span className="wizard-label">{label}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="wizard-body">
        {step === 0 && (
          <section className="wizard-step">
            <h2 className="wizard-title">{b.chooseService}</h2>
            <div className="service-pick-grid">
              {SERVICES.filter((item) => item.featured).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={serviceId === item.id ? "pick-card is-selected" : "pick-card"}
                  aria-pressed={serviceId === item.id}
                  onClick={() => setServiceId(item.id)}
                >
                  <span className="pick-icon">
                    <Icon name={item.icon} size={22} />
                  </span>
                  <span className="pick-text">
                    <strong>{tr(item.name, lang)}</strong>
                    <span>{tr(item.short, lang)}</span>
                  </span>
                  <span className="pick-price">{tr(item.price, lang)}</span>
                </button>
              ))}
              <button
                type="button"
                className={serviceId === "other" ? "pick-card is-selected" : "pick-card"}
                aria-pressed={serviceId === "other"}
                onClick={() => setServiceId("other")}
              >
                <span className="pick-icon">
                  <Icon name="plus" size={22} />
                </span>
                <span className="pick-text">
                  <strong>{lang === "kz" ? "Білмеймін / кеңес керек" : "Не знаю / нужна консультация"}</strong>
                  <span>
                    {lang === "kz"
                      ? "Дәрігер қарап, қажетті емді ұсынады"
                      : "Врач осмотрит и предложит нужное лечение"}
                  </span>
                </span>
                <span className="pick-price">7 500 ₸</span>
              </button>
            </div>
            <details className="service-more">
              <summary>{t.common.allServices}</summary>
              <div className="service-pick-grid">
                {SERVICES.filter((item) => !item.featured).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={serviceId === item.id ? "pick-card is-selected" : "pick-card"}
                    aria-pressed={serviceId === item.id}
                    onClick={() => setServiceId(item.id)}
                  >
                    <span className="pick-icon">
                      <Icon name={item.icon} size={22} />
                    </span>
                    <span className="pick-text">
                      <strong>{tr(item.name, lang)}</strong>
                      <span>{tr(item.short, lang)}</span>
                    </span>
                    <span className="pick-price">{tr(item.price, lang)}</span>
                  </button>
                ))}
              </div>
            </details>
          </section>
        )}

        {step === 1 && (
          <section className="wizard-step">
            <h2 className="wizard-title">{b.chooseDoctor}</h2>
            <div className="doctor-pick-list">
              <button
                type="button"
                className={doctorId === "any" ? "pick-card is-selected" : "pick-card"}
                aria-pressed={doctorId === "any"}
                onClick={() => setDoctorId("any")}
              >
                <span className="avatar avatar-neutral">
                  <Icon name="user" size={20} />
                </span>
                <span className="pick-text">
                  <strong>{b.anyDoctor}</strong>
                  <span>{b.anyDoctorText}</span>
                </span>
              </button>
              {DOCTORS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={doctorId === item.id ? "pick-card is-selected" : "pick-card"}
                  aria-pressed={doctorId === item.id}
                  onClick={() => setDoctorId(item.id)}
                >
                  <span className="avatar">{item.initials}</span>
                  <span className="pick-text">
                    <strong>{item.name}</strong>
                    <span>{tr(item.role, lang)}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="wizard-step">
            <h2 className="wizard-title">{b.chooseDate}</h2>
            <div className="day-strip">
              {days.map((day, index) => {
                const iso = toISODate(day);
                const isActive = iso === dateISO;
                return (
                  <button
                    key={iso}
                    type="button"
                    className={isActive ? "day-chip is-active" : "day-chip"}
                    aria-pressed={isActive}
                    onClick={() => {
                      setDateISO(iso);
                      setTime("");
                    }}
                  >
                    <span className="day-chip-week">{WEEKDAYS_SHORT[lang][day.getDay()]}</span>
                    <span className="day-chip-num">{day.getDate()}</span>
                    <span className="day-chip-month">
                      {index === 0 ? b.today : index === 1 ? b.tomorrow : formatDayShort(day, lang).split(" ")[1]}
                    </span>
                  </button>
                );
              })}
            </div>

            <h2 className="wizard-title wizard-title-sm">{b.chooseTime}</h2>
            {slots.length === 0 ? (
              <p className="wizard-empty">{b.noSlots}</p>
            ) : (
              <div className="slot-groups">
                {PERIODS.map((period) => {
                  const periodSlots = slots.filter((slot) => slotPeriod(slot) === period);
                  if (!periodSlots.length) return null;
                  return (
                    <div className="slot-group" key={period}>
                      <span className="slot-group-label">
                        <Icon name="clock" size={15} />
                        {b[period]}
                      </span>
                      <div className="slot-grid">
                        {periodSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            className={time === slot ? "slot is-active" : "slot"}
                            aria-pressed={time === slot}
                            onClick={() => setTime(slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <p className="wizard-note">
              <Icon name="shield" size={16} />
              {b.slotsNote}
            </p>
          </section>
        )}

        {step === 3 && (
          <section className="wizard-step">
            <h2 className="wizard-title">{b.summary}</h2>
            <dl className="summary">
              <div>
                <dt>{b.summaryService}</dt>
                <dd>
                  {serviceLabel ?? b.notChosen}
                  <button type="button" onClick={() => setStep(0)}>
                    {b.edit}
                  </button>
                </dd>
              </div>
              <div>
                <dt>{b.summaryDoctor}</dt>
                <dd>
                  {doctor ? doctor.name : b.anyDoctor}
                  <button type="button" onClick={() => setStep(1)}>
                    {b.edit}
                  </button>
                </dd>
              </div>
              <div>
                <dt>{b.summaryDate}</dt>
                <dd>
                  {formatDayLong(selectedDate, lang)}
                  <button type="button" onClick={() => setStep(2)}>
                    {b.edit}
                  </button>
                </dd>
              </div>
              <div>
                <dt>{b.summaryTime}</dt>
                <dd>
                  {time || b.notChosen}
                  <button type="button" onClick={() => setStep(2)}>
                    {b.edit}
                  </button>
                </dd>
              </div>
              <div>
                <dt>{b.summaryBranch}</dt>
                <dd>{tr(SHORT_ADDRESS, lang)}</dd>
              </div>
            </dl>

            <div className="form-grid">
              <label className="field">
                <span>
                  {b.name} <em>*</em>
                </span>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder={b.namePlaceholder}
                  autoComplete="name"
                />
              </label>
              <label className="field">
                <span>
                  {b.phone} <em>*</em>
                </span>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder={b.phonePlaceholder}
                  autoComplete="tel"
                />
              </label>
              <label className="field">
                <span>
                  {b.child} <i>{b.optional}</i>
                </span>
                <input
                  type="text"
                  value={form.child}
                  onChange={(e) => update("child", e.target.value)}
                  placeholder={b.childPlaceholder}
                />
              </label>
              <label className="field field-wide">
                <span>
                  {b.comment} <i>{b.optional}</i>
                </span>
                <textarea
                  rows={3}
                  value={form.comment}
                  onChange={(e) => update("comment", e.target.value)}
                  placeholder={b.commentPlaceholder}
                />
              </label>
            </div>

            {error && <p className="form-error">{error}</p>}

            <a
              className="btn btn-whatsapp btn-lg btn-block"
              href={waLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleSubmit}
            >
              <Icon name="whatsapp" size={20} />
              {b.submit}
            </a>
            <p className="wizard-note wizard-note-center">{b.submitHint}</p>
          </section>
        )}
      </div>

      {step < 3 && (
        <div className="wizard-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={back}
            disabled={step === 0}
          >
            <Icon name="chevronLeft" size={16} />
            {b.back}
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={next}
            disabled={!canGoNext()}
          >
            {b.next}
            <Icon name="chevronRight" size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
