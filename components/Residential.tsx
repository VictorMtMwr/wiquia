import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { Icon } from "@/components/Icon";

export function Residential() {
  return (
    <section id="residencial" className="bg-surface-container-lowest py-20">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 font-headline-lg text-headline-lg-mobile text-primary md:text-headline-lg">
            Soluciones para el Hogar
          </h2>
          <p className="mx-auto max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
            Sistemas fotovoltaicos diseñados a la medida de tu consumo residencial,
            garantizando independencia y sostenibilidad.
          </p>
        </div>

        <div className="grid auto-rows-[minmax(250px,auto)] grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="group relative min-h-[420px] overflow-hidden rounded-xl lg:col-span-8 md:min-h-[520px]">
            <Image
              src={IMAGES.home}
              alt="Casa residencial con paneles solares en el techo, en un entorno montañoso"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 66vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-on-background/80 via-on-background/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <div className="mb-3 inline-flex items-center gap-1 rounded bg-secondary-container px-3 py-1 font-label-bold text-label-sm text-on-secondary-container">
                <Icon name="home" className="text-[16px]" />
                Sector Residencial
              </div>
              <h3 className="mb-2 font-headline-md text-headline-md text-on-primary">
                Integración Arquitectónica
              </h3>
              <p className="max-w-md font-body-md text-body-md text-on-primary/90">
                Instalaciones estéticas que valorizan tu propiedad sin comprometer el
                diseño original.
              </p>
            </div>
          </div>

          <div className="soft-shadow flex flex-col justify-between rounded-xl border border-outline-variant bg-surface p-8 lg:col-span-4">
            <div>
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded bg-primary-container text-on-primary-container">
                <Icon name="grid_on" fill={1} />
              </div>
              <h4 className="mb-3 font-headline-md text-body-lg font-bold text-on-surface">
                Configuraciones Flexibles
              </h4>
              <p className="mb-4 font-body-md text-body-md text-on-surface-variant">
                Sistemas escalables desde <strong>4 hasta 12 paneles</strong> solares de
                alta eficiencia, adaptables al área disponible de tu cubierta.
              </p>
            </div>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 font-body-md text-on-surface">
                <Icon name="check_circle" className="text-secondary" />
                Monitoreo vía App 24/7
              </li>
              <li className="flex items-center gap-3 font-body-md text-on-surface">
                <Icon name="check_circle" className="text-secondary" />
                Baterías opcionales
              </li>
              <li className="flex items-center gap-3 font-body-md text-on-surface">
                <Icon name="check_circle" className="text-secondary" />
                25 años de garantía
              </li>
            </ul>
          </div>

          <div className="soft-shadow relative flex flex-col items-center justify-between gap-6 overflow-hidden rounded-xl bg-primary p-8 md:flex-row lg:col-span-12">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-primary-container opacity-20 blur-3xl" />
            <div className="relative z-10 flex items-center gap-6">
              <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-surface">
                <Icon name="verified" className="text-3xl text-primary" />
              </div>
              <div>
                <h4 className="mb-2 font-headline-md text-headline-md text-on-primary">
                  Certificación RETIE Garantizada
                </h4>
                <p className="max-w-3xl font-body-md text-body-md text-on-primary/80">
                  Todas nuestras instalaciones residenciales cumplen estrictamente con el
                  Reglamento Técnico de Instalaciones Eléctricas, asegurando protección y
                  tranquilidad para tu familia.
                </p>
              </div>
            </div>
            <a
              href="#cotiza"
              className="relative z-10 whitespace-nowrap rounded bg-surface px-6 py-3 font-label-bold text-label-bold text-primary transition-colors hover:bg-surface-variant"
            >
              Cotizar Sistema
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
