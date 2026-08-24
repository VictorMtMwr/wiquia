import { COMPANY } from "@/lib/company";
import { Icon } from "@/components/Icon";

const ITEMS = [
  {
    icon: "engineering",
    title: "Visita Técnica",
    text: "Evaluación precisa en sitio para garantizar la viabilidad.",
  },
  {
    icon: "architecture",
    title: "Diseño de Ingeniería",
    text: "Planificación optimizada para máxima captación solar.",
  },
  {
    icon: "solar_power",
    title: "Instalación Certificada",
    text: "Ejecución impecable bajo normativas vigentes.",
  },
  {
    icon: "verified",
    title: "25 años de garantía",
    text: "Paneles respaldados por un cuarto de siglo de cobertura.",
  },
];

export function TrustIcons() {
  return (
    <section id="nosotros" className="border-b border-surface-variant bg-surface-container-lowest py-16">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <p className="mb-3 font-label-bold text-label-bold uppercase tracking-wider text-secondary">
            Nosotros
          </p>
          <h2 className="mb-4 font-headline-lg text-headline-lg-mobile text-primary md:text-headline-lg">
            Empresa antioqueña, pionera en la región
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            {COMPANY.description}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {COMPANY.regions.map((region) => (
              <span
                key={region}
                className="rounded-full border border-outline-variant bg-surface px-4 py-2 font-label-sm text-label-sm text-primary"
              >
                {region}
              </span>
            ))}
          </div>
        </div>

        <div className="mb-16 grid overflow-hidden rounded-xl border border-outline-variant bg-surface soft-shadow lg:grid-cols-[minmax(0,280px)_1fr]">
          <div className="flex flex-col justify-between gap-6 p-6 md:px-8">
            <div className="flex items-start gap-4 text-left">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary-container/10">
                <Icon name="location_on" fill={1} className="text-primary" />
              </div>
              <div>
                <p className="mb-1 font-label-bold text-label-sm uppercase tracking-wider text-secondary">
                  Nuestra sede
                </p>
                <h3 className="font-headline-md text-body-lg font-bold text-on-surface">
                  {COMPANY.city}
                </h3>
                <p className="font-body-md text-body-md text-on-surface-variant">
                  Casco urbano · {COMPANY.address}
                </p>
              </div>
            </div>
            <a
              href={COMPANY.maps.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 self-start rounded bg-secondary-container px-5 py-3 font-label-bold text-label-bold text-on-secondary-container transition-colors hover:bg-secondary hover:text-on-secondary"
            >
              Cómo llegar
              <Icon name="open_in_new" className="text-[18px]" />
            </a>
          </div>
          <iframe
            title={`Mapa de ${COMPANY.name} en el casco urbano de ${COMPANY.city}`}
            src={COMPANY.maps.embedUrl}
            className="h-[220px] w-full border-0 lg:h-full lg:min-h-[220px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="group flex flex-col items-center rounded-lg p-6 transition-colors hover:bg-surface-container-low"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary-container/10 transition-transform group-hover:scale-110">
                <Icon name={item.icon} className="text-3xl text-primary" />
              </div>
              <h3 className="mb-2 font-headline-md text-body-lg font-bold text-on-surface">
                {item.title}
              </h3>
              <p className="font-body-md text-body-md text-on-surface-variant">{item.text}</p>
            </div>
          ))}
        </div>

        <a
          href={COMPANY.partner.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-16 flex flex-col items-center gap-6 rounded-xl border border-outline-variant bg-surface p-8 text-center transition-colors hover:border-secondary soft-shadow md:flex-row md:text-left"
        >
          <img
            src={COMPANY.partner.logo}
            alt={`Logo de ${COMPANY.partner.name}`}
            className="h-24 w-auto object-contain md:h-28"
          />
          <div className="flex-1">
            <p className="mb-2 font-label-bold text-label-sm uppercase tracking-wider text-secondary">
              Aliado tecnológico
            </p>
            <h3 className="mb-2 font-headline-md text-headline-md text-primary">
              {COMPANY.partner.title}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {COMPANY.partner.description}
            </p>
            <span className="mt-4 inline-flex items-center gap-2 font-label-bold text-label-bold text-primary">
              Conocer {COMPANY.partner.name}
              <Icon name="open_in_new" className="text-[18px]" />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
