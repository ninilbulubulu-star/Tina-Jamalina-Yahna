import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { HERO_METRICS, PROFILE } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="atas"
      className="bg-gradient-to-b from-[#FDF4F6] via-[#FFFCFD] to-[#FFFCFD] pt-8 pb-12 sm:pt-12 sm:pb-16 lg:pt-14 lg:pb-20"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {/* Split-Screen Editorial Hero */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[#8E4457] sm:text-sm">
              {PROFILE.major} ({PROFILE.majorId}) · {PROFILE.university}
            </p>

            <h1 className="mt-4 font-serif text-[clamp(2.25rem,4vw,3.6rem)] font-semibold leading-[1.12] tracking-tight text-[#291D21]">
              Merangkai Fakta Jadi Cerita yang{' '}
              <span className="text-[#8E4457]">Jelas</span>, Hangat, dan Berdampak.
            </h1>

            <p className="mt-5 max-w-[62ch] text-base leading-[1.7] text-[#695259] sm:text-[17px]">
              Halo! Saya <strong className="font-semibold text-[#291D21]">{PROFILE.name}</strong>,
              mahasiswa Humas dan Komunikasi Digital di Universitas Negeri Jakarta. Saya menulis
              berita dengan disiplin, turun meliput dengan ramah, dan meracik konten digital
              dengan kreativitas—plus selipan humor secukupnya supaya meja redaksi tetap ceria.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#karya"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#8E4457] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#733344] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4457]"
              >
                <span>Jelajahi Karya</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#tentang"
                className="inline-flex min-h-[44px] items-center gap-1.5 px-3 py-2 text-sm font-semibold text-[#8E4457] underline decoration-[#D99FAC] underline-offset-4 transition-colors duration-150 hover:text-[#733344] hover:decoration-[#8E4457] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E4457]"
              >
                <span>Kenalan Lebih Dekat</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Column: Matching-Height Portrait Container */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-2xl border border-[#EAD2D9] bg-[#FDF4F6] sm:min-h-[440px]">
              <ResilientImage
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                fallbackTitle={PROFILE.name}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#291D21]/80 via-[#291D21]/35 to-transparent px-5 pt-12 pb-4 text-white">
                <p className="font-serif text-base font-medium leading-snug">
                  {PROFILE.name}
                </p>
                <p className="mt-0.5 text-xs text-white/85">
                  Humas &amp; Komunikasi Digital · {PROFILE.city}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip Below Hero Split */}
        <div className="mt-10 grid grid-cols-2 divide-y divide-[#EAD2D9] border-y border-[#EAD2D9] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="px-4 py-5 sm:px-6">
              <p className="font-serif text-2xl font-semibold tracking-tight text-[#8E4457] tabular-nums sm:text-3xl">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-[#291D21]">{metric.label}</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#695259]">{metric.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
