import { useState, type FormEvent } from 'react';
import { Check, Copy, ExternalLink, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [senderName, setSenderName] = useState('');
  const [topic, setTopic] = useState('Kolaborasi Penulisan / Liputan');
  const [message, setMessage] = useState('');
  const [formNotice, setFormNotice] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setFormNotice(`Silakan salin manual alamat email: ${PROFILE.email}`);
    }
  };

  const handleComposeMail = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!senderName.trim() || !message.trim()) {
      setFormNotice('Mohon isi nama dan pesan singkat terlebih dahulu sebelum mengirim.');
      return;
    }

    const subject = encodeURIComponent(`[Portofolio] ${topic} — ${senderName.trim()}`);
    const body = encodeURIComponent(
      `Halo Qisthina,\n\nPerkenalkan, saya ${senderName.trim()}.\n\n${message.trim()}\n\nTerima kasih!`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormNotice('Draf email telah disiapkan di aplikasi email Anda. Sampai jumpa di kotak masuk!');
  };

  return (
    <section
      id="kontak"
      className="border-t border-[#EAD2D9] bg-[#FDF4F6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Direct Contact Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#8E4457] sm:text-sm">
              Kontak &amp; Kolaborasi
            </p>
            <h2 className="mt-2 font-serif text-2xl font-semibold leading-snug tracking-tight text-[#291D21] sm:text-3xl">
              Mari Berdiskusi atau Berkolaborasi Bersama
            </h2>
            <p className="mt-4 text-sm leading-[1.7] text-[#695259] sm:text-base">
              Terbuka untuk peluang magang kehumasan, proyek penulisan berita dan artikel, liputan
              acara, hingga pembuatan konten digital. Jangan ragu menyapa—balasan diusahakan
              secepat tenggat redaksi!
            </p>

            <div className="mt-8 space-y-4">
              {/* Email Card */}
              <div className="rounded-2xl border border-[#EAD2D9] bg-white p-5">
                <p className="text-xs font-medium text-[#695259]">Email Resmi</p>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-1 block break-all font-serif text-lg font-semibold text-[#291D21] transition-colors duration-150 hover:text-[#8E4457]"
                >
                  {PROFILE.email}
                </a>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#8E4457] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#733344] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4457]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Kirim Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#EAD2D9] bg-[#FDF4F6] px-4 py-2 text-xs font-semibold text-[#291D21] transition-colors duration-150 hover:bg-[#F7E3E9] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4457]"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8E4457]" aria-hidden="true" />
                        <span>Email Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#8E4457]" aria-hidden="true" />
                        <span>Salin Email</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* LinkedIn Card */}
              <div className="rounded-2xl border border-[#EAD2D9] bg-white p-5">
                <p className="text-xs font-medium text-[#695259]">Jejaring Profesional (LinkedIn)</p>
                <p className="mt-1 font-serif text-lg font-semibold text-[#291D21]">
                  {PROFILE.linkedinName}
                </p>
                <p className="mt-1 text-xs text-[#695259]">
                  {PROFILE.major} · Universitas Negeri Jakarta
                </p>
                <div className="mt-4">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#EAD2D9] bg-white px-4 py-2 text-xs font-semibold text-[#8E4457] transition-colors duration-150 hover:bg-[#FDF4F6] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4457]"
                  >
                    <span>Kunjungi LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Quick Message Composer */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleComposeMail}
              noValidate
              className="rounded-2xl border border-[#EAD2D9] bg-white p-6 sm:p-8"
            >
              <h3 className="font-serif text-xl font-semibold text-[#291D21]">
                Kirim Pesan Singkat
              </h3>
              <p className="mt-1.5 text-sm text-[#695259]">
                Tulis kebutuhan kolaborasi Anda di bawah ini untuk langsung menyiapkan draf email ke{' '}
                <span className="font-medium text-[#291D21]">{PROFILE.email}</span>.
              </p>

              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="nama-pengirim"
                      className="block text-xs font-semibold text-[#291D21]"
                    >
                      Nama Anda
                    </label>
                    <input
                      id="nama-pengirim"
                      type="text"
                      value={senderName}
                      onChange={(event) => {
                        setSenderName(event.target.value);
                        if (formNotice) setFormNotice(null);
                      }}
                      placeholder="Contoh: Raka Pratama"
                      className="mt-1.5 w-full min-h-[44px] rounded-lg border border-[#EAD2D9] bg-[#FFFCFD] px-3.5 py-2.5 text-sm text-[#291D21] placeholder:text-[#695259]/60 focus:border-[#8E4457] focus:outline-none focus:ring-2 focus:ring-[#D99FAC]/50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="topik-pesan"
                      className="block text-xs font-semibold text-[#291D21]"
                    >
                      Topik Diskusi
                    </label>
                    <select
                      id="topik-pesan"
                      value={topic}
                      onChange={(event) => setTopic(event.target.value)}
                      className="mt-1.5 w-full min-h-[44px] rounded-lg border border-[#EAD2D9] bg-[#FFFCFD] px-3.5 py-2.5 text-sm text-[#291D21] focus:border-[#8E4457] focus:outline-none focus:ring-2 focus:ring-[#D99FAC]/50"
                    >
                      <option value="Kolaborasi Penulisan / Liputan">
                        Kolaborasi Penulisan / Liputan
                      </option>
                      <option value="Magang Humas & Komunikasi Digital">
                        Magang Humas &amp; Komunikasi Digital
                      </option>
                      <option value="Proyek Digital Content Creation">
                        Proyek Digital Content Creation
                      </option>
                      <option value="Sapa Hangat & Diskusi Umum">
                        Sapa Hangat &amp; Diskusi Umum
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="isi-pesan"
                    className="block text-xs font-semibold text-[#291D21]"
                  >
                    Pesan Singkat
                  </label>
                  <textarea
                    id="isi-pesan"
                    rows={5}
                    value={message}
                    onChange={(event) => {
                      setMessage(event.target.value);
                      if (formNotice) setFormNotice(null);
                    }}
                    placeholder="Ceritakan singkat proyek, jadwal, atau hal yang ingin kita bahas bersama..."
                    className="mt-1.5 w-full rounded-lg border border-[#EAD2D9] bg-[#FFFCFD] px-3.5 py-2.5 text-sm leading-relaxed text-[#291D21] placeholder:text-[#695259]/60 focus:border-[#8E4457] focus:outline-none focus:ring-2 focus:ring-[#D99FAC]/50"
                  />
                </div>

                {formNotice && (
                  <p
                    role="status"
                    className="rounded-lg border border-[#EAD2D9] bg-[#FDF4F6] px-4 py-2.5 text-xs font-medium text-[#733344]"
                  >
                    {formNotice}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#8E4457] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#733344] sm:w-auto whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E4457]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Siapkan Email Sekarang</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
