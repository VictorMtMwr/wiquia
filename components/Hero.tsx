import Image from "next/image";
import { IMAGES } from "@/lib/images";
import { Icon } from "@/components/Icon";

export function Hero() {
  return (
    <section id="inicio" className="relative flex min-h-[90vh] items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={IMAGES.hero}
          alt="Vista aérea de una cubierta industrial cubierta de paneles solares"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-fixed/90 via-primary-fixed/70 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-col items-center gap-20 px-6 py-20 md:flex-row">
        <div className="max-w-2xl flex-1 text-left">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface-container-lowest/80 px-4 py-2 shadow-sm backdrop-blur-sm">
            <Icon name="bolt" fill={1} className="text-secondary" />
            <span className="font-label-bold text-label-bold text-primary">Transición Energética</span>
          </div>
          <h1 className="mb-6 font-display-lg text-headline-lg-mobile leading-tight text-on-primary-fixed md:text-display-lg">
            Energía Solar Inteligente para Colombia
          </h1>
          <p className="mb-8 max-w-xl font-body-lg text-body-lg text-on-primary-fixed-variant">
            Transformamos el sol en ahorros reales para tu hogar e industria. Soluciones
            llave en mano con tecnología de vanguardia y respaldo técnico especializado.
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#cotiza"
              className="group flex items-center gap-2 rounded bg-secondary-container px-8 py-4 font-label-bold text-label-bold text-on-secondary-container shadow-md transition-colors hover:bg-secondary hover:text-on-secondary hover:shadow-lg"
            >
              Inicia tu ahorro
              <Icon name="arrow_forward" className="transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#residencial"
              className="flex items-center gap-2 rounded border-2 border-primary px-8 py-4 font-label-bold text-label-bold text-primary transition-colors hover:bg-primary/10"
            >
              Conocer más
            </a>
          </div>
        </div>

        <div className="glass-panel soft-shadow mb-12 hidden w-80 self-end rounded-xl p-6 lg:block">
          <div className="mb-4 flex items-center justify-between">
            <span className="font-label-bold text-label-bold text-primary">Eficiencia Promedio</span>
            <Icon name="trending_up" fill={1} className="text-secondary" />
          </div>
          <div className="mb-1 text-4xl font-bold text-primary">Hasta 40%</div>
          <div className="font-label-sm text-label-sm text-on-surface-variant">
            Ahorro en facturación energética
          </div>
          <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-surface-container-high">
            <div className="h-full w-3/4 rounded-full bg-secondary-container" />
          </div>
          <p className="mt-4 flex items-center gap-2 font-label-sm text-label-sm text-on-surface-variant">
            <Icon name="verified" fill={1} className="text-secondary" />
            25 años de garantía en paneles
          </p>
        </div>
      </div>
    </section>
  );
}
