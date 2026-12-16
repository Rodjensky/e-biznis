'use client';

import React from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { notifications, removeNotification } = useBusiness();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {notifications.map((notif) => {
        let Icon = Info;
        let borderClass = 'border-blue-500 bg-white text-slate-900 dark:bg-slate-900 dark:text-white';
        let iconColor = 'text-blue-500';

        if (notif.type === 'success') {
          Icon = CheckCircle2;
          borderClass = 'border-emerald-500 bg-white text-slate-900 dark:bg-slate-900 dark:text-white';
          iconColor = 'text-emerald-500';
        } else if (notif.type === 'warning') {
          Icon = AlertTriangle;
          borderClass = 'border-amber-500 bg-white text-slate-900 dark:bg-slate-900 dark:text-white';
          iconColor = 'text-amber-500';
        } else if (notif.type === 'error') {
          Icon = AlertCircle;
          borderClass = 'border-rose-500 bg-white text-slate-900 dark:bg-slate-900 dark:text-white';
          iconColor = 'text-rose-500';
        }

        return (
          <div
            key={notif.id}
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-xl border shadow-elevated transition-all duration-300 animate-slide-up ${borderClass}`}
          >
            <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${iconColor}`} />
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold">{notif.title}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{notif.message}</p>
            </div>
            <button
              onClick={() => removeNotification(notif.id)}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
