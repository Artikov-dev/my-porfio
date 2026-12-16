import React, { useRef, useState } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Copy } from 'lucide-react';
import toast from 'react-hot-toast';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Button } from '@/components/ui/Button';
import { useI18n } from '@/contexts/I18nContext';
import { api } from '@/lib/api';
import { GithubIcon, LinkedinIcon, InstagramIcon, MailIcon, TelegramIcon } from '@/components/ui/SocialIcons';

const EMPTY_FORM = { name: '', email: '', subject: '', body: '' };
const EMAIL = 'artikovrozik52@gmail.com';

const inputClass =
  'w-full bg-background border border-border rounded-xl px-4 py-3 text-base sm:text-sm text-foreground placeholder:text-foreground/40 focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 transition-colors';

// Posts to /api/contact — saved in the DB, shown in the admin "Messages" page and sent to Telegram
const ContactForm = () => {
  const { t } = useI18n();
  const [form, setForm] = useState(EMPTY_FORM);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  // Anti-spam: a hidden field only bots fill in, and the time the form was open
  const [website, setWebsite] = useState('');
  const openedAt = useRef(Date.now());

  const update = (field: keyof typeof EMPTY_FORM) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    try {
      await api.post('/contact', {
        name: form.name.trim(),
        email: form.email.trim(),
        subject: form.subject.trim() || null,
        body: form.body.trim(),
        website,
        elapsed_ms: Date.now() - openedAt.current,
      });
      setSent(true);
      setForm(EMPTY_FORM);
      openedAt.current = Date.now();
    } catch (err: any) {
      toast.error(err?.response?.status === 429 ? t('form_rate_limited') : t('form_error'));
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <div className="card p-8 md:p-10 h-full flex flex-col items-center justify-center text-center gap-3" role="status">
        <CheckCircle2 className="w-12 h-12 text-[var(--color-success)]" aria-hidden="true" />
        <h3 className="text-xl md:text-2xl font-bold text-foreground">{t('form_sent_title')}</h3>
        <p className="text-text-secondary max-w-sm">{t('form_sent_text')}</p>
        <Button type="button" variant="outline" onClick={() => setSent(false)} className="mt-3 rounded-xl px-5 h-11">
          {t('form_send_another')}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 md:p-8 space-y-4 text-left">
      <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">{t('form_title')}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label htmlFor="contact-name" className="text-sm font-medium text-text-secondary">{t('form_name')}</label>
          <input id="contact-name" required minLength={2} maxLength={100} autoComplete="name" value={form.name} onChange={update('name')} className={inputClass} />
        </div>
        <div className="space-y-2">
          <label htmlFor="contact-email" className="text-sm font-medium text-text-secondary">{t('form_email')}</label>
          <input id="contact-email" type="email" required autoComplete="email" value={form.email} onChange={update('email')} className={inputClass} />
        </div>
      </div>
      {/* Honeypot: invisible to people and screen readers, filled in by naive bots */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>
      <div className="space-y-2">
        <label htmlFor="contact-subject" className="text-sm font-medium text-text-secondary">{t('form_subject')}</label>
        <input id="contact-subject" maxLength={200} value={form.subject} onChange={update('subject')} className={inputClass} />
      </div>
      <div className="space-y-2">
        <label htmlFor="contact-body" className="text-sm font-medium text-text-secondary">{t('form_message')}</label>
        <textarea id="contact-body" required minLength={10} maxLength={2000} rows={5} value={form.body} onChange={update('body')} className={`${inputClass} resize-y`} />
      </div>
      <Button type="submit" variant="solid" isLoading={sending} className="w-full md:w-auto px-8 h-12 text-base rounded-xl">
        {t('form_send')}
      </Button>
    </form>
  );
};

export const ContactSection = () => {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      toast.success(t('email_copied'));
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const socials = [
    { name: 'Telegram', handle: '@artikov_06_tt', icon: TelegramIcon, href: 'https://t.me/artikov_06_tt' },
    { name: 'LinkedIn', handle: 'in/artikovdev', icon: LinkedinIcon, href: 'https://www.linkedin.com/in/artikovdev/' },
    { name: 'GitHub', handle: 'Artikov-dev', icon: GithubIcon, href: 'https://github.com/Artikov-dev' },
    { name: 'Instagram', handle: '@artikovv_r', icon: InstagramIcon, href: 'https://instagram.com/artikovv_r' },
  ];

  return (
    <section id="contact" className="section">
      <SectionHeader eyebrow={t('eyebrow_contact')} title={t('get_in_touch')} description={t('contact_desc')} />

      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-5 lg:gap-6 items-start">
        <ScrollReveal delay={0.1}>
          <div className="flex flex-col gap-4">
            {/* Email: the most direct channel, with one-click copy */}
            <div className="card p-5 md:p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-primary/10 text-primary">
                  <MailIcon className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-text-tertiary">Email</p>
                  <a href={`mailto:${EMAIL}`} className="block truncate font-semibold text-foreground hover:text-primary transition-colors">
                    {EMAIL}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={copyEmail}
                className="w-full inline-flex items-center justify-center gap-2 h-11 rounded-xl border border-border text-sm font-semibold text-foreground hover:border-primary/50 hover:text-primary transition-colors"
              >
                {copied ? <Check className="w-4 h-4" aria-hidden="true" /> : <Copy className="w-4 h-4" aria-hidden="true" />}
                {copied ? t('email_copied') : t('copy_email')}
              </button>
            </div>

            <ul className="card divide-y divide-border overflow-hidden">
              {socials.map(({ name, handle, icon: Icon, href }) => (
                <li key={name}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 px-5 py-3.5 hover:bg-primary/5 transition-colors"
                  >
                    <Icon className="w-5 h-5 text-text-secondary group-hover:text-primary transition-colors" />
                    <span className="font-medium text-foreground">{name}</span>
                    <span className="ml-auto text-sm text-text-tertiary whitespace-nowrap">{handle}</span>
                    <ArrowUpRight className="w-4 h-4 text-text-tertiary group-hover:text-primary transition-colors" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.2} className="h-full">
          <ContactForm />
        </ScrollReveal>
      </div>
    </section>
  );
};
