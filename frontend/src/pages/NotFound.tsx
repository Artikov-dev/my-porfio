import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Home } from 'lucide-react';
import { buttonClassName } from '@/components/ui/Button';
import { useI18n } from '@/contexts/I18nContext';
import { SEO } from '@/components/SEO/SEO';
import { transition } from '@/lib/motion';

export const NotFound = () => {
  const { t } = useI18n();
  const { pathname } = useLocation();

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-5 pt-24 pb-12 relative overflow-hidden">
      <SEO title={t('nf_title')} noindex />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[560px] bg-primary/10 rounded-full blur-[110px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition('slow')}
        className="relative z-10 w-full max-w-xl"
      >
        {/* Terminal window */}
        <div className="rounded-2xl border border-border bg-[#151312] shadow-2xl overflow-hidden font-mono text-sm">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-[#1e1c1a]">
            <span className="w-3 h-3 rounded-full bg-red-500/80" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <span className="w-3 h-3 rounded-full bg-green-500/80" />
            <span className="ml-2 text-xs text-white/40">roma@artikov.dev</span>
          </div>
          <div className="p-5 md:p-6 space-y-2 text-white/80 leading-relaxed">
            <p>
              <span className="text-green-400">~$</span> cd <span className="text-[#9cc2f0] break-all">{pathname}</span>
            </p>
            <p className="text-red-400">
              bash: cd: {pathname}: {t('nf_cmd')} (404)
            </p>
            <p>
              <span className="text-green-400">~$</span> cd /home<span className="inline-block w-2 h-4 bg-white/80 align-middle ml-1 animate-pulse" />
            </p>
          </div>
        </div>

        <div className="text-center mt-10">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">{t('nf_title')}</h1>
          <p className="text-text-secondary max-w-md mx-auto mb-8">{t('nf_desc')}</p>
          <Link to="/" className={buttonClassName('solid', 'h-12 px-7 text-base rounded-xl gap-2')}>
            <Home className="w-5 h-5" aria-hidden="true" />
            {t('nf_back')}
          </Link>
        </div>
      </motion.div>
    </div>
  );
};
