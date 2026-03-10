import React from 'react';
import { StatusBadge } from './StatusBadge';
import { QrCode } from 'lucide-react';

interface HistoryItemProps {
  qrCode: string;
  timestamp: string;
  status: 'success' | 'error' | 'warning';
}

export function HistoryItem({ qrCode, timestamp, status }: HistoryItemProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 mb-4">
      <div className="flex items-start gap-4">
        <div className="bg-sky-100 p-3 rounded-lg">
          <QrCode className="w-8 h-8 text-sky-600" />
        </div>
        <div className="flex-1">
          <p className="font-mono text-lg mb-2">{qrCode}</p>
          <p className="text-gray-500 text-sm mb-3">{timestamp}</p>
          <StatusBadge status={status} text={status === 'success' ? 'Registered' : status === 'warning' ? 'Already Registered' : 'Error'} />
        </div>
      </div>
    </div>
  );
}
