import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { Icon } from "@/components/Icon";

export function Industrial() {
  return (
    <section id="industrial" className="bg-surface py-20">
      <div className="mx-auto max-w-[1280px] px-6">
        <div className="flex flex-col items-center gap-16 lg:flex-row">
          <div className="relative w-full flex-1 lg:order-1">
            <div className="soft-shadow relative aspect-[4/3] overflow-hidden rounded-2xl md:aspect-auto md:h-[600px]">
              <Image
                src={IMAGES.industry}
                alt="Cubierta industrial con instalación masiva de paneles solares"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-primary/10 mix-blend-multiply" />
            </div>
            <div className="glass-panel soft-shadow absolute -bottom-10 -right-4 w-64 rounded-xl p-6 md:right-8 lg:-right-12">
              <p className="mb-1 font-label-sm text-label-sm uppercase tracking-wider text-on-surface-variant">
                Retorno de Inversión
              </p>
              <p className="mb-2 font-display-lg text-headline-md font-bold text-primary">
                3 a 5 Años
              </p>
              <div className="flex items-center gap-2 font-label-sm text-secondary">
                <Icon name="energy_savings_leaf" className="text-[16px]" />
                Impacto ESG Inmediato
              </div>
            </div>
          </div>

          <div className="flex-1 lg:order-2">
            <div className="mb-4 inline-flex items-center gap-2 rounded border border-tertiary-container/20 bg-tertiary-container/10 px-3 py-1 font-label-bold text-label-sm text-tertiary-container">
              <Icon name="factory" className="text-[16px]" />
              Sector Industrial
            </div>
            <h2 className="mb-6 font-headline-lg text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Potencia Industrial a Gran Escala
            </h2>
            <p className="mb-6 font-body-lg text-body-lg text-on-surface-variant">
              Optimizamos los costos operativos de tu empresa mediante arreglos
              coplanares masivos diseñados específicamente para cubiertas de bodegas y
              naves industriales.
            </p>
            <div className="mb-8 space-y-6">
              <div className="flex gap-4">
                <div className="mt-1 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded bg-surface-container-highest">
                  <Icon name="roofing" className="text-primary" />
                </div>
                <div>
                  <h4 className="mb-1 font-headline-md text-body-lg font-bold text-on-surface">
                    Arreglos Coplanares
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Aprovechamiento máximo del área de techo industrial, minimizando la
                    carga estructural y maximizando la generación.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="mt-1 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded bg-secondary-container">
                  <Icon name="account_balance" className="text-on-secondary-container" />
                </div>
                <div>
                  <h4 className="mb-1 font-headline-md text-body-lg font-bold text-on-surface">
                    Beneficios Ley 1715
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">
                    Te asesoramos para deducir hasta el 50% de la inversión en tu
                    declaración de renta y acceder a exclusiones de IVA y aranceles.
                  </p>
                </div>
              </div>
            </div>
            <a
              href="#cotiza"
              className="group inline-flex items-center gap-2 font-label-bold text-label-bold text-primary transition-colors hover:text-primary-container"
            >
              Solicitar asesoría B2B
              <Icon name="arrow_forward" className="transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
