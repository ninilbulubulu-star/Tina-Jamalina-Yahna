import { useEffect } from 'react';
import { X } from 'lucide-react';
import type { WorkItem } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface WorkModalProps {
  work: WorkItem | null;
  onClose: () => void;
}

export function WorkModal({ work, onClose }: WorkModalProps) {
  useEffect(() => {
    if (!work) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [work, onClose]);

  if (!work) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-karya-judul"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#291D21]/60 p-4 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#EAD2D9] bg-[#FFFCFD] shadow-xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#EAD2D9] bg-[#FFFCFD]/95 px-6 py-4 backdrop-blur-xs">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#695259]">
            <span className="font-semibold text-[#8E4457]">{work.category}</span>
            <span aria-hidden="true">·</span>
            <span>{work.date}</span>
            <span aria-hidden="true">·</span>
            <span>{work.role}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail karya"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#EAD2D9] bg-white text-[#291D21] transition-colors duration-150 hover:bg-[#FDF4F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4457]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <h3
            id="modal-karya-judul"
            className="font-serif text-2xl font-semibold leading-snug text-[#291D21] sm:text-3xl"
          >
            {work.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#695259] sm:text-base">
            {work.summary}
          </p>

          {work.image && (
            <div className="mt-6 overflow-hidden rounded-xl border border-[#EAD2D9] bg-[#FDF4F6]">
              <ResilientImage
                src={work.image}
                alt={work.imageAlt || work.title}
                fallbackTitle={work.title}
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          )}

          <div className="mt-7 rounded-xl border border-[#EAD2D9] bg-[#FDF4F6] p-5 sm:p-6">
            <h4 className="font-serif text-lg font-semibold text-[#291D21]">
              {work.excerptHeading}
            </h4>
            <div className="mt-3 space-y-3 text-sm leading-[1.7] text-[#291D21]/85 sm:text-[15px]">
              {work.excerptParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="mt-7">
            <h4 className="text-sm font-semibold text-[#291D21]">
              Sorotan Kontribusi &amp; Hasil
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#695259]">
              {work.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start gap-3">
                  <span className="mt-0.5 font-serif text-xs font-semibold text-[#8E4457] tabular-nums">
                    0{index + 1}.
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 border-t border-[#EAD2D9] pt-5 text-xs text-[#695259]">
            <span className="font-semibold text-[#291D21]">Pendekatan &amp; Perangkat: </span>
            {work.tools.join(' · ')}
          </div>
        </div>
      </div>
    </div>
  );
}
