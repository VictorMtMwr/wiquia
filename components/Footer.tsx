import { COMPANY } from "@/lib/company";

export function Footer() {
  return (
    <footer className="w-full bg-tertiary py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="font-headline-md text-headline-md font-black text-secondary">
          {COMPANY.name}
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          <a
            href={`https://wa.me/${COMPANY.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-label-sm text-label-sm text-on-tertiary/80 transition-colors hover:text-secondary-container"
          >
            WhatsApp {COMPANY.phone}
          </a>
          <a
            href={`mailto:${COMPANY.email}`}
            className="font-label-sm text-label-sm text-on-tertiary/80 transition-colors hover:text-secondary-container"
          >
            {COMPANY.email}
          </a>
          <a href="#cotiza" className="font-label-sm text-label-sm text-on-tertiary/80 transition-colors hover:text-secondary-container">
            Cotizar
          </a>
          <a href="#nosotros" className="font-label-sm text-label-sm text-on-tertiary/80 transition-colors hover:text-secondary-container">
            Nosotros
          </a>
        </div>
        <div className="text-center font-body-md text-sm text-body-md text-on-tertiary md:text-right">
          © {new Date().getFullYear()} {COMPANY.name}. Energía Solar para un futuro sostenible.
          <div className="mt-2">
            Respaldados por{" "}
            <a
              href={COMPANY.partner.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-secondary-container hover:underline"
            >
              {COMPANY.partner.name}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
