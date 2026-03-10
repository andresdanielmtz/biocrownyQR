import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { PrimaryButton } from '../components/PrimaryButton';
import { HistoryItem } from '../components/HistoryItem';
import { ArrowLeft, Trash2 } from 'lucide-react';

interface HistoryScan {
  qrCode: string;
  timestamp: string;
  status: 'success' | 'error' | 'warning';
}

export default function History() {
  const navigate = useNavigate();
  const [scans, setScans] = useState<HistoryScan[]>([]);

  useEffect(() => {
    // Load history from storage
    const history = localStorage.getItem('scanHistory');
    if (history) {
      setScans(JSON.parse(history));
    } else {
      // Mock data for demonstration
      const mockData: HistoryScan[] = [
        {
          qrCode: 'QR-2026-03-10-12345',
          timestamp: 'Mar 10, 2026, 2:30 PM',
          status: 'success'
        },
        {
          qrCode: 'QR-2026-03-10-12344',
          timestamp: 'Mar 10, 2026, 2:15 PM',
          status: 'success'
        },
        {
          qrCode: 'QR-2026-03-10-12343',
          timestamp: 'Mar 10, 2026, 1:45 PM',
          status: 'warning'
        },
        {
          qrCode: 'QR-2026-03-10-12342',
          timestamp: 'Mar 10, 2026, 1:20 PM',
          status: 'success'
        },
        {
          qrCode: 'QR-2026-03-10-12341',
          timestamp: 'Mar 10, 2026, 12:50 PM',
          status: 'error'
        },
        {
          qrCode: 'QR-2026-03-10-12340',
          timestamp: 'Mar 10, 2026, 12:30 PM',
          status: 'success'
        },
      ];
      setScans(mockData);
    }
  }, []);

  const clearHistory = () => {
    if (window.confirm('Are you sure you want to clear all history?')) {
      localStorage.removeItem('scanHistory');
      setScans([]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-sky-100">
      {/* Header */}
      <div className="bg-sky-500 text-white p-6 shadow-lg">
        <div className="max-w-md mx-auto flex items-center gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="p-2 hover:bg-sky-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-7 h-7" />
          </button>
          <h1 className="text-2xl font-bold flex-1">Scan History</h1>
          {scans.length > 0 && (
            <button 
              onClick={clearHistory}
              className="p-2 hover:bg-sky-600 rounded-lg transition-colors"
            >
              <Trash2 className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>

      <div className="max-w-md mx-auto p-6">
        {scans.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-md p-12 text-center">
            <div className="text-gray-400 mb-4">
              <svg className="w-24 h-24 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No Scans Yet</h3>
            <p className="text-gray-500 mb-6">
              Your scan history will appear here
            </p>
            <PrimaryButton onClick={() => navigate('/scanner')}>
              Start Scanning
            </PrimaryButton>
          </div>
        ) : (
          <div>
            <div className="mb-4 bg-sky-100 rounded-xl p-4">
              <p className="text-sky-800 font-semibold text-lg text-center">
                Total Scans: {scans.length}
              </p>
            </div>
            
            <div>
              {scans.map((scan, index) => (
                <HistoryItem
                  key={index}
                  qrCode={scan.qrCode}
                  timestamp={scan.timestamp}
                  status={scan.status}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
