import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { PrimaryButton } from '../components/PrimaryButton';
import { StatusBadge } from '../components/StatusBadge';
import { Card } from '../components/Card';
import { QrCode, RefreshCw, Home } from 'lucide-react';

export default function ScanResult() {
  const navigate = useNavigate();
  const [qrCode, setQrCode] = useState('');
  const [status, setStatus] = useState<'success' | 'error' | 'warning'>('success');

  useEffect(() => {
    // Get scanned QR code from storage
    const scanned = localStorage.getItem('lastScannedQR') || 'QR-2026-03-10-12345';
    setQrCode(scanned);

    // Simulate random result
    const randomStatus = Math.random();
    if (randomStatus > 0.7) {
      setStatus('warning'); // Already registered
    } else if (randomStatus > 0.9) {
      setStatus('error'); // Error
    } else {
      setStatus('success'); // Success
      
      // Save to history
      const history = JSON.parse(localStorage.getItem('scanHistory') || '[]');
      history.unshift({
        qrCode: scanned,
        timestamp: new Date().toLocaleString(),
        status: 'success'
      });
      localStorage.setItem('scanHistory', JSON.stringify(history.slice(0, 50))); // Keep last 50
    }
  }, []);

  const getResultMessage = () => {
    switch (status) {
      case 'success':
        return {
          title: 'Successfully Registered!',
          message: 'The ticket has been registered in the system.'
        };
      case 'warning':
        return {
          title: 'Already Registered',
          message: 'This ticket was already registered previously.'
        };
      case 'error':
        return {
          title: 'Registration Failed',
          message: 'There was an error registering this ticket. Please try again.'
        };
    }
  };

  const result = getResultMessage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-sky-100">
      {/* Header */}
      <div className="bg-sky-500 text-white p-6 shadow-lg">
        <div className="max-w-md mx-auto">
          <h1 className="text-2xl font-bold text-center">Scan Result</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto p-6 space-y-6">
        {/* Status Icon */}
        <div className="flex justify-center pt-8">
          <div className={`w-32 h-32 rounded-full flex items-center justify-center ${
            status === 'success' ? 'bg-green-100' :
            status === 'warning' ? 'bg-yellow-100' :
            'bg-red-100'
          }`}>
            <QrCode className={`w-16 h-16 ${
              status === 'success' ? 'text-green-600' :
              status === 'warning' ? 'text-yellow-600' :
              'text-red-600'
            }`} />
          </div>
        </div>

        {/* Status Badge */}
        <div className="flex justify-center">
          <StatusBadge 
            status={status} 
            text={result.title}
            large
          />
        </div>

        {/* QR Code Details */}
        <Card>
          <h3 className="font-semibold text-lg text-gray-700 mb-3">QR Code</h3>
          <p className="font-mono text-xl text-sky-600 break-all bg-sky-50 p-4 rounded-lg">
            {qrCode}
          </p>
        </Card>

        {/* Message */}
        <Card className="bg-white">
          <p className="text-gray-700 text-lg text-center">
            {result.message}
          </p>
        </Card>

        {/* Timestamp */}
        <p className="text-center text-gray-500 text-base">
          {new Date().toLocaleString('en-US', { 
            dateStyle: 'medium', 
            timeStyle: 'short' 
          })}
        </p>

        {/* Actions */}
        <div className="space-y-4 pt-6">
          <PrimaryButton 
            onClick={() => navigate('/scanner')}
            fullWidth
            icon={<RefreshCw className="w-7 h-7" />}
          >
            Scan Another
          </PrimaryButton>

          <PrimaryButton 
            onClick={() => navigate('/dashboard')}
            fullWidth
            variant="secondary"
            icon={<Home className="w-7 h-7" />}
          >
            Back to Home
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
