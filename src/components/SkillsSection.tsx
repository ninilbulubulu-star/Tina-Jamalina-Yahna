import { ArrowUpRight } from 'lucide-react';
import { SKILLS, type WorkCategory } from '../data/portfolioData';

interface SkillsSectionProps {
  onSelectCategory: (category: WorkCategory) => void;
}

export function SkillsSection({ onSelectCategory }: SkillsSectionProps) {
  const handleJumpToWork = (category: WorkCategory) => {
    onSelectCategory(category);
    const section = document.getElementById('karya');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="keahlian"
      className="border-y border-[#EAD2D9] bg-[#FDF4F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#8E4457] sm:text-sm">
              Keahlian Utama
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold leading-snug tracking-tight text-[#291D21] sm:text-3xl">
              Enam Kompetensi dari Meja Liputan hingga Layar Digital
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#695259]">
            Klik salah satu keahlian untuk langsung meninjau karya yang relevan di bagian portofolio.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill) => (
            <article
              key={skill.id}
              className="flex flex-col justify-between rounded-2xl border border-[#EAD2D9] bg-white p-6 transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#F4E3E8] pb-3 text-xs text-[#695259]">
                  <span className="font-serif font-semibold text-[#8E4457] tabular-nums">
                    {skill.index}
                  </span>
                  <span>{skill.subtitleId}</span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold text-[#291D21]">
                  {skill.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#695259]">
                  {skill.description}
                </p>
              </div>

              <div className="mt-6 pt-2">
                <button
                  type="button"
                  onClick={() => handleJumpToWork(skill.relatedCategory)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-semibold text-[#8E4457] transition-colors duration-150 hover:text-[#733344] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8E4457]"
                >
                  <span>Lihat {skill.relatedCategory}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
