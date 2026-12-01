import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="border-t border-[#EAD2D9] bg-[#FFFCFD] py-8">
      <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-4 px-4 text-xs text-[#695259] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="font-serif text-sm font-semibold text-[#291D21]">{PROFILE.name}</p>
          <p className="mt-0.5">
            {PROFILE.majorId} · {PROFILE.university} · © {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors duration-150 hover:text-[#8E4457]"
          >
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-[#8E4457]"
          >
            LinkedIn
          </a>
          <a
            href="#atas"
            className="inline-flex min-h-[36px] items-center gap-1 font-semibold text-[#8E4457] transition-colors duration-150 hover:text-[#733344] whitespace-nowrap"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
