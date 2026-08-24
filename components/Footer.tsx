import { COMPANY } from "@/lib/company";

export function Footer() {
  return (
    <footer className="w-full bg-tertiary py-12">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center justify-between gap-6 px-6 md:flex-row">
        <div className="font-headline-md text-headline-md font-black text-secondary">
          {COMPANY.name}
        </div>
        <div className="flex flex-wrap justify-center gap-6">
          <a href="#cotiza" className="font-label-sm text-label-sm text-on-tertiary/80 transition-colors hover:text-secondary-container">
            Contacto
          </a>
          <a href="#nosotros" className="font-label-sm text-label-sm text-on-tertiary/80 transition-colors hover:text-secondary-container">
            Soporte
          </a>
          <a href="#cotiza" className="font-label-sm text-label-sm text-on-tertiary/80 transition-colors hover:text-secondary-container">
            Privacidad
          </a>
          <a href="#cotiza" className="font-label-sm text-label-sm text-on-tertiary/80 transition-colors hover:text-secondary-container">
            Términos
          </a>
        </div>
        <div className="text-center font-body-md text-sm text-body-md text-on-tertiary md:text-right">
          © {new Date().getFullYear()} {COMPANY.name}. Energía Solar para un futuro sostenible.
        </div>
      </div>
    </footer>
  );
}
