import { PERSONALITY_TRAITS, PROFILE } from '../data/portfolioData';

export function AboutSection() {
  return (
    <section id="tentang" className="bg-[#FFFCFD] py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Narrative Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#8E4457] sm:text-sm">
              Tentang Saya
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold leading-snug tracking-tight text-[#291D21] sm:text-3xl">
              Serius soal akurasi, santai dalam kolaborasi.
            </h2>

            <div className="mt-5 space-y-4 text-[15px] leading-[1.7] text-[#695259] sm:text-base">
              <p>
                Sebagai mahasiswa <strong className="font-semibold text-[#291D21]">{PROFILE.major}</strong>{' '}
                ({PROFILE.majorId}) di <strong className="font-semibold text-[#291D21]">{PROFILE.university}</strong>,
                saya terbiasa hidup di persimpangan antara ruang redaksi dan strategi komunikasi digital.
              </p>
              <p>
                Bagi saya, tulisan yang baik bukan sekadar rapi secara tata bahasa, tetapi juga mampu
                membuat pembaca merasa diajak bicara oleh teman yang paham duduk perkaranya—lengkap
                dengan data yang utuh dan sedikit senyum di sela paragraf.
              </p>
            </div>

            <div className="mt-8 border-t border-[#EAD2D9] pt-6">
              <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs text-[#695259]">Program Studi</dt>
                  <dd className="mt-1 font-semibold text-[#291D21]">{PROFILE.majorId}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#695259]">Institusi</dt>
                  <dd className="mt-1 font-semibold text-[#291D21]">Universitas Negeri Jakarta</dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right Column: 5 Personality Traits */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#EAD2D9] bg-[#FDF4F6] p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EAD2D9] pb-4">
                <h3 className="font-serif text-xl font-semibold text-[#291D21]">
                  Gaya Personal &amp; Etos Kerja
                </h3>
                <span className="text-xs font-medium text-[#8E4457]">
                  5 Prinsip Sehari-hari
                </span>
              </div>

              <div className="divide-y divide-[#EAD2D9]">
                {PERSONALITY_TRAITS.map((trait) => (
                  <div
                    key={trait.index}
                    className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4 sm:py-5 first:pt-5 last:pb-1"
                  >
                    <div className="flex items-baseline gap-3 sm:col-span-4">
                      <span className="font-serif text-sm font-semibold text-[#8E4457] tabular-nums">
                        {trait.index}.
                      </span>
                      <h4 className="text-base font-semibold text-[#291D21]">{trait.title}</h4>
                    </div>
                    <p className="text-sm leading-relaxed text-[#695259] sm:col-span-8">
                      {trait.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
