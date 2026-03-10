import React from 'react';
import { CheckCircle, XCircle, AlertCircle } from 'lucide-react';

interface StatusBadgeProps {
  status: 'success' | 'error' | 'warning';
  text: string;
  large?: boolean;
}

export function StatusBadge({ status, text, large = false }: StatusBadgeProps) {
  const statusConfig = {
    success: {
      bg: 'bg-green-100',
      text: 'text-green-800',
      icon: <CheckCircle className={large ? "w-8 h-8" : "w-6 h-6"} />
    },
    error: {
      bg: 'bg-red-100',
      text: 'text-red-800',
      icon: <XCircle className={large ? "w-8 h-8" : "w-6 h-6"} />
    },
    warning: {
      bg: 'bg-yellow-100',
      text: 'text-yellow-800',
      icon: <AlertCircle className={large ? "w-8 h-8" : "w-6 h-6"} />
    }
  };

  const config = statusConfig[status];
  const sizeClass = large ? "px-6 py-4 text-xl" : "px-4 py-2 text-base";

  return (
    <div className={`${config.bg} ${config.text} ${sizeClass} rounded-lg flex items-center gap-3 font-semibold`}>
      {config.icon}
      <span>{text}</span>
    </div>
  );
}
