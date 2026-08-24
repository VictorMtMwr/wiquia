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
      </div>
    </section>
  );
}
