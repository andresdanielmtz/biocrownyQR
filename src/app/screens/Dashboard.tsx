import React from 'react';
import { useNavigate } from 'react-router';
import { PrimaryButton } from '../components/PrimaryButton';
import { Card } from '../components/Card';
import { QrCode, History as HistoryIcon, CheckCircle, LogOut } from 'lucide-react';

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-sky-100">
      {/* Header */}
      <div className="bg-sky-500 text-white p-6 shadow-lg">
        <div className="max-w-md mx-auto flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold mb-1">Biocrowny</h1>
            <p className="text-sky-100 text-base">Welcome back!</p>
          </div>
          <button 
            onClick={() => navigate('/')}
            className="bg-sky-600 hover:bg-sky-700 p-3 rounded-xl transition-colors"
          >
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </div>

      <div className="max-w-md mx-auto p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-sky-600 mb-2">24</div>
              <p className="text-gray-600">Scanned Today</p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">22</div>
              <p className="text-gray-600">Successful</p>
            </div>
          </Card>
        </div>

        {/* Main Action - Scan QR */}
        <div className="pt-8">
          <PrimaryButton 
            onClick={() => navigate('/scanner')}
            fullWidth
            icon={<QrCode className="w-8 h-8" />}
          >
            Scan QR Code
          </PrimaryButton>
        </div>

        {/* Secondary Action - History */}
        <PrimaryButton 
          onClick={() => navigate('/history')}
          fullWidth
          variant="secondary"
          icon={<HistoryIcon className="w-7 h-7" />}
        >
          View History
        </PrimaryButton>

        {/* Info Card */}
        <Card className="bg-sky-50 border-2 border-sky-200">
          <div className="flex items-start gap-4">
            <CheckCircle className="w-8 h-8 text-sky-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-lg text-gray-800 mb-2">Ready to Scan</h3>
              <p className="text-gray-600">
                Tap "Scan QR Code" to start scanning tickets.
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
