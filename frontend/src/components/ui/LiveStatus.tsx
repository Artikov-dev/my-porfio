import React from 'react';
import { useSocket } from '@/hooks/useSocket';
import { useI18n } from '@/contexts/I18nContext';

export const LiveStatus = () => {
  const { activeUsers } = useSocket();
  const { t } = useI18n();

  // 0 = not connected (backend asleep / offline): show nothing rather than a made-up "1"
  if (activeUsers < 1) return null;

  return (
    <div className="hidden lg:flex items-center gap-2.5 h-12 px-4 rounded-full border border-border bg-background/80 backdrop-blur-md shadow-lg">
      <div className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
      </div>
      <span className="text-xs font-medium text-text-secondary whitespace-nowrap">
        <strong className="text-foreground dark:text-white">{activeUsers}</strong> {t('viewing_now')}
      </span>
    </div>
  );
};
