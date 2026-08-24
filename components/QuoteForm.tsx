"use client";

import { FormEvent, useMemo, useState } from "react";
import { COMPANY } from "@/lib/company";
import {
  estimateQuote,
  formatCOP,
  type ProjectType,
  type QuoteFormData,
} from "@/lib/estimate";
import { Icon } from "@/components/Icon";

const EMPTY: QuoteFormData = {
  name: "",
  phone: "",
  city: "",
  projectType: "hogar",
  monthlyBill: 0,
};

export function QuoteForm() {
  const [form, setForm] = useState<QuoteFormData>(EMPTY);
  const [status, setStatus] = useState<"idle" | "sending" | "ok" | "error">("idle");
  const [message, setMessage] = useState("");

  const estimate = useMemo(
    () => (form.monthlyBill > 0 ? estimateQuote(form.monthlyBill, form.projectType) : null),
    [form.monthlyBill, form.projectType],
  );

  function update<K extends keyof QuoteFormData>(key: K, value: QuoteFormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setMessage("");

    try {
      const response = await fetch("/api/cotizar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { ok: boolean; error?: string };

      if (!response.ok || !data.ok) {
        throw new Error(data.error || "No se pudo enviar la cotización.");
      }

      const projectLabel = form.projectType === "hogar" ? "residencial" : "industrial";
      const preview = estimateQuote(form.monthlyBill, form.projectType);

      await fetch(`https://formsubmit.co/ajax/${COMPANY.email}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: `Nueva cotización WIQUIA — ${form.name}`,
          _template: "table",
          _captcha: "false",
          Nombre: form.name,
          Telefono: form.phone,
          Ciudad: form.city,
          Tipo: projectLabel,
          "Factura mensual": formatCOP(form.monthlyBill),
          "Ahorro mensual estimado": formatCOP(preview.monthlySavings),
          "Sistema estimado": `${preview.kWp.toFixed(1)} kWp · ${preview.panels} paneles`,
          Inversion: formatCOP(preview.investment),
          Retorno: `${preview.paybackYears.toFixed(1)} años`,
        }),
      }).catch(() => undefined);

      setStatus("ok");
      setMessage(
        "Recibimos tu solicitud. Un ingeniero WIQUIA analizará tu caso y te contactará.",
      );

      const text = encodeURIComponent(
        `Hola WIQUIA, soy ${form.name}. Quiero cotizar un proyecto ${projectLabel} en ${form.city}. Hoy pago ${formatCOP(form.monthlyBill)} al mes en energía. Tel: ${form.phone}`,
      );
      window.open(`https://wa.me/${COMPANY.whatsapp}?text=${text}`, "_blank");
    } catch {
      setStatus("error");
      setMessage("No pudimos enviar el formulario. Inténtalo de nuevo.");
    }
  }

  return (
    <section id="cotiza" className="relative overflow-hidden bg-surface-container-lowest py-20">
      <div className="absolute top-0 right-0 h-full w-1/2 origin-bottom translate-x-32 -skew-x-12 bg-surface-container-low" />
      <div className="relative z-10 mx-auto max-w-[1280px] px-6">
        <div className="soft-shadow mx-auto max-w-4xl rounded-2xl border border-outline-variant/50 bg-surface p-8 md:p-12">
          <div className="mb-10 text-center">
            <h2 className="mb-4 font-headline-lg text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Calcula tu Transición Solar
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Déjanos tus datos y un ingeniero especializado analizará tu caso para
              ofrecerte una propuesta preliminar sin compromiso.
            </p>
          </div>

          <form className="space-y-6" onSubmit={onSubmit}>
            <div className="grid grid-cols-2 gap-3">
              {(["hogar", "industria"] as ProjectType[]).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => update("projectType", type)}
                  className={`rounded-lg border px-4 py-3 text-left font-label-bold text-label-bold capitalize transition-colors ${
                    form.projectType === type
                      ? "border-primary bg-primary text-on-primary"
                      : "border-outline-variant text-on-surface hover:border-primary"
                  }`}
                >
                  {type === "hogar" ? "Residencial" : "Industrial"}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <Field
                id="name"
                label="Nombre Completo"
                placeholder="Ej. Juan Pérez"
                value={form.name}
                onChange={(value) => update("name", value)}
              />
              <Field
                id="phone"
                label="WhatsApp / Teléfono"
                type="tel"
                placeholder="300 123 4567"
                value={form.phone}
                onChange={(value) => update("phone", value)}
              />
              <div className="md:col-span-2">
                <Field
                  id="city"
                  label="Ciudad de Instalación"
                  placeholder="Ej. Bogotá, Medellín, Cali..."
                  value={form.city}
                  onChange={(value) => update("city", value)}
                />
              </div>
            </div>

            <div className="group mt-8 rounded-xl border border-outline-variant/30 bg-surface-container-low p-6">
              <label
                htmlFor="bill"
                className="mb-3 block font-headline-md text-body-lg font-bold text-on-surface transition-colors group-focus-within:text-primary"
              >
                ¿Cuánto pagas actualmente en tu recibo de energía? (COP)
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-4 text-lg font-bold text-on-surface-variant">$</span>
                <input
                  id="bill"
                  name="bill"
                  type="number"
                  min={0}
                  required
                  placeholder="0"
                  value={form.monthlyBill || ""}
                  onChange={(e) => update("monthlyBill", Number(e.target.value) || 0)}
                  className="w-full rounded-lg border-2 border-outline-variant bg-surface py-4 pr-4 pl-10 font-body-lg font-semibold text-on-surface transition-all focus:border-primary focus:ring-0"
                />
              </div>
              <p className="mt-2 flex items-center gap-1 text-xs text-on-surface-variant">
                <Icon name="info" className="text-[14px]" />
                Este dato es vital para dimensionar el sistema adecuadamente.
              </p>

              {estimate ? (
                <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4">
                  <MiniStat label="Ahorro mensual" value={formatCOP(estimate.monthlySavings)} />
                  <MiniStat label="Ahorro anual" value={formatCOP(estimate.yearlySavings)} />
                  <MiniStat label="Sistema" value={`${estimate.kWp.toFixed(1)} kWp`} />
                  <MiniStat label="Retorno" value={`${estimate.paybackYears.toFixed(1)} años`} />
                </div>
              ) : null}
            </div>

            <div className="flex justify-center pt-6">
              <button
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-8 py-4 font-label-bold text-lg text-label-bold text-on-primary shadow-md transition-colors duration-150 hover:bg-primary-container hover:shadow-lg active:scale-95 md:w-auto"
                type="submit"
                disabled={status === "sending"}
              >
                {status === "sending" ? "Enviando..." : "Enviar Solicitud de Cotización"}
                <Icon name="send" className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {message ? (
              <p
                className={`text-center text-sm ${
                  status === "ok" ? "text-primary" : "text-error"
                }`}
              >
                {message}
              </p>
            ) : null}

            <p className="text-center text-xs text-on-surface-variant">
              La solicitud llega al WhatsApp {COMPANY.phone} y a {COMPANY.email}.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  type?: string;
}) {
  return (
    <div className="group flex flex-col">
      <label
        htmlFor={id}
        className="mb-1 ml-1 font-label-sm text-label-sm text-on-surface-variant transition-colors group-focus-within:text-primary"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border-0 border-b-2 border-outline-variant bg-surface px-2 py-3 font-body-md text-on-surface transition-colors placeholder:text-outline/50 focus:border-primary focus:ring-0"
      />
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg bg-surface p-3">
      <p className="font-label-sm text-label-sm text-on-surface-variant">{label}</p>
      <p className="mt-1 font-bold text-primary">{value}</p>
    </div>
  );
}
