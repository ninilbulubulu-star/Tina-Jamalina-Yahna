import { ArrowUpRight } from 'lucide-react';
import {
  WORK_CATEGORIES,
  WORKS,
  type WorkCategory,
  type WorkItem,
} from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface PortfolioSectionProps {
  selectedCategory: 'Semua Karya' | WorkCategory;
  onSelectCategory: (category: 'Semua Karya' | WorkCategory) => void;
  onOpenWork: (work: WorkItem) => void;
}

export function PortfolioSection({
  selectedCategory,
  onSelectCategory,
  onOpenWork,
}: PortfolioSectionProps) {
  const filteredWorks =
    selectedCategory === 'Semua Karya'
      ? WORKS
      : WORKS.filter((work) => work.category === selectedCategory);

  return (
    <section id="karya" className="bg-[#FFFCFD] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#8E4457] sm:text-sm">
              Karya &amp; Pengalaman
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold leading-snug tracking-tight text-[#291D21] sm:text-3xl">
              Portofolio Penulisan Berita, Liputan Lapangan, dan Konten Digital
            </h2>
          </div>

          {/* Interactive Filter Tabs (Segmented Control) */}
          <div
            role="tablist"
            aria-label="Filter kategori karya"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#EAD2D9] bg-[#FDF4F6] p-1.5"
          >
            {WORK_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4457] ${
                    active
                      ? 'bg-[#8E4457] text-white shadow-xs'
                      : 'text-[#695259] hover:bg-white/70 hover:text-[#291D21]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredWorks.map((work) => (
            <article
              key={work.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[#EAD2D9] bg-white transition-transform duration-150 hover:-translate-y-0.5"
            >
              {work.image ? (
                <div className="overflow-hidden border-b border-[#EAD2D9] bg-[#FDF4F6]">
                  <ResilientImage
                    src={work.image}
                    alt={work.imageAlt || work.title}
                    fallbackTitle={work.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] flex-col justify-between border-b border-[#EAD2D9] bg-gradient-to-br from-[#FDF4F6] via-[#FFFCFD] to-[#F7E3E9] p-6">
                  <div className="flex items-center justify-between text-xs text-[#8E4457]">
                    <span className="font-semibold">{work.category}</span>
                    <span className="tabular-nums">{work.date}</span>
                  </div>
                  <p className="font-serif text-xl font-medium leading-snug text-[#291D21]">
                    “{work.excerptHeading}”
                  </p>
                  <p className="text-xs text-[#695259]">{work.tools.slice(0, 2).join(' · ')}</p>
                </div>
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#695259]">
                    <span className="font-semibold text-[#8E4457]">{work.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{work.date}</span>
                  </div>

                  <h3 className="mt-2.5 font-serif text-lg font-semibold leading-snug text-[#291D21] sm:text-xl">
                    {work.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#695259]">
                    {work.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#F4E3E8] pt-4">
                  <span className="text-xs text-[#695259]">{work.role}</span>

                  <button
                    type="button"
                    onClick={() => onOpenWork(work)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#8E4457] transition-colors duration-150 hover:text-[#733344] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E4457]"
                  >
                    <span>Baca Detail</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
