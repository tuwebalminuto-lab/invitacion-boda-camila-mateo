import {STORY_MOMENTS, WEDDING_IMAGES} from '../data/weddingData';
import {SectionHeading} from './BotanicalDividers';
import {SafeImage} from './SafeImage';

export function StorySection() {
  return (
    <section id="historia" className="py-20 sm:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left: Watercolor couple illustration */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative w-full max-w-md lg:max-w-none h-full flex flex-col justify-center">
              <div className="overflow-hidden watercolor-wash">
                <SafeImage
                  src={WEDDING_IMAGES.coupleSketch}
                  alt="Ilustración en acuarela de Camila y Mateo caminando de la mano entre olivos"
                  wrapperClassName="relative z-10 w-full"
                  className="w-full h-auto max-h-[540px] object-cover aquarelle-blend aquarelle-vignette mx-auto"
                />
              </div>
              <p className="relative z-10 mt-3 text-center text-sm italic text-[var(--ink-muted)]">
                «El lugar favorito siempre será donde estemos juntos.»
              </p>
            </div>
          </div>

          {/* Right: Editorial letter & 3-moment timeline */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <SectionHeading
              align="left"
              kicker="Nuestra historia"
              title="Bienvenidos a nuestra boda"
            />

            <div className="mt-7 space-y-4 text-[18px] leading-[1.7] text-[var(--ink-secondary)] max-w-2xl">
              <p>
                Hay momentos en la vida que merecen celebrarse despacio, rodeados de las
                personas que nos han acompañado en cada paso. Después de seis años de viajes,
                mudanzas y sobremesas infinitas, ha llegado el momento de brindar por lo que
                viene.
              </p>
              <p>
                Hemos preparado esta página con todos los detalles prácticos para que solo
                tengáis que preocuparos de venir con ganas de disfrutar.
              </p>
            </div>

            <div className="mt-10 divide-y divide-[var(--hairline)] border-t border-b border-[var(--hairline)]">
              {STORY_MOMENTS.map((moment) => (
                <div
                  key={moment.year}
                  className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <div
                    className="sm:col-span-2 tabular-nums text-lg font-semibold"
                    style={{color: 'var(--wash-primary-deep)'}}
                  >
                    {moment.year}
                  </div>
                  <div className="sm:col-span-10">
                    <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
                      {moment.title}
                    </h3>
                    <p className="mt-1 text-[17px] leading-relaxed text-[var(--ink-secondary)]">
                      {moment.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
