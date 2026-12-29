"use client";
import { useT } from "next-i18next/client";
import { ChevronDown } from "lucide-react";
import { useId, useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";

enum Form {
  Initial,
  Loading,
  Success,
  Error,
}

interface FormState {
  state: Form;
  message?: string;
}

const subjectOptions = ["general", "project", "job", "other"] as const;

interface FormDataProps {
  name: string;
  email: string;
  subject: (typeof subjectOptions)[number] | "";
  message: string;
}

const initialFormData: FormDataProps = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const fieldClass =
  "block min-h-13 w-full rounded-lg border-2 border-soft bg-paper px-3.5 py-3 text-lg leading-snug placeholder:text-soft placeholder:opacity-100 hover:border-leaf";

export function EmailForm() {
  const { t } = useT("contact");
  const id = useId();
  const [formData, setFormData] = useState<FormDataProps>(initialFormData);
  const [formErrors, setFormErrors] = useState<Partial<FormDataProps>>({});
  const [form, setForm] = useState<FormState>({ state: Form.Initial });

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setFormErrors({
      ...formErrors,
      [name]: value || name === "name" ? undefined : `${name} ${t("form.error.required")}`,
    });
  }

  async function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    setForm({ state: Form.Loading });
    const errors = Object.values(formErrors).some((err) => err);

    if (!errors) {
      // Honeypot: hidden from people, often filled in by bots.
      const website = new FormData(e.currentTarget as HTMLFormElement).get("website") ?? "";
      const res = await fetch("/api/email", {
        body: JSON.stringify({ ...formData, website }),
        headers: { "Content-Type": "application/json" },
        method: "POST",
      }).catch(() => null);

      if (res?.status === 200) {
        setFormData(initialFormData);
        setFormErrors({});
        setForm({ state: Form.Success });
      } else {
        setForm({ state: Form.Error, message: t("form.error.failed") });
      }
    } else {
      setForm({ state: Form.Error });
    }
    setTimeout(() => setForm({ state: Form.Initial }), 5000);
  }

  const allFieldsFilled =
    Boolean(formData.email.trim()) &&
    Boolean(formData.subject.trim()) &&
    Boolean(formData.message.trim());
  const allFieldsEmpty =
    !formData.name.trim() && !formData.email.trim() && !formData.subject && !formData.message.trim();
  const disabledSubmit =
    !allFieldsFilled || form.state === Form.Loading || Object.values(formErrors).some((err) => err);
  const submitLabel =
    form.state === Form.Loading
      ? t("form.submit.loading")
      : allFieldsFilled
        ? t("form.submit.complete")
        : allFieldsEmpty
          ? t("form.submit.empty")
          : t("form.submit.partial");

  return (
    <section>
      <h2 className="mb-7 text-[clamp(1.875rem,3.4vw,2.875rem)] leading-tight font-semibold tracking-[-0.022em]">{t("form.title")}</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="absolute left-[-9999px] size-px overflow-hidden" aria-hidden>
          <label>
            Website
            <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-name`} className="font-semibold">
              {t("form.label.name")}
            </label>
            <input
              id={`${id}-name`}
              className={fieldClass}
              type="text"
              autoComplete="name"
              placeholder={t("form.placeholder.name")}
              name="name"
              maxLength={100}
              value={formData.name}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor={`${id}-email`} className="font-semibold">
              {t("form.label.email")} *
            </label>
            <input
              id={`${id}-email`}
              className={fieldClass}
              type="email"
              autoComplete="email"
              placeholder={t("form.placeholder.email")}
              name="email"
              maxLength={254}
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-subject`} className="font-semibold">
            {t("form.label.subject")} *
          </label>
          <div className="relative">
            <select
              id={`${id}-subject`}
              className={`${fieldClass} appearance-none pr-12 cursor-pointer ${formData.subject ? "" : "text-soft"}`}
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
            >
              <option value="" disabled>
                {t("form.placeholder.subject")}
              </option>
              {subjectOptions.map((option) => (
                <option key={option} value={option} className="text-ink">
                  {t(`form.subjects.${option}`)}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 size-5 text-soft"
              aria-hidden
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor={`${id}-message`} className="font-semibold">
            {t("form.label.message")} *
          </label>
          <textarea
            id={`${id}-message`}
            className={`${fieldClass} resize-y min-h-40`}
            placeholder={t("form.placeholder.message")}
            name="message"
            maxLength={5000}
            value={formData.message}
            onChange={handleChange}
            rows={6}
            required
          />
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            className="rounded border-2 border-leaf bg-leaf px-6 py-2.5 text-lg font-semibold text-leaf-ink enabled:hover:brightness-115 enabled:active:translate-y-px disabled:border-line disabled:bg-transparent disabled:text-soft"
            type="submit"
            disabled={disabledSubmit}
          >
            {submitLabel}
          </button>
          <p role="status" className="font-semibold">
            {form.state === Form.Error && (
              <span className="text-red-800 dark:text-red-200">
                {form.message ?? t("form.error.other")}
              </span>
            )}
            {form.state === Form.Success && (
              <span className="text-leaf">{t("form.success")}</span>
            )}
          </p>
        </div>
      </form>
    </section>
  );
}
