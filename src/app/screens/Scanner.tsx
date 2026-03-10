import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { Html5Qrcode } from 'html5-qrcode';
import { PrimaryButton } from '../components/PrimaryButton';
import { ArrowLeft, Zap, ZapOff } from 'lucide-react';

export default function Scanner() {
  const navigate = useNavigate();
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [flashOn, setFlashOn] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    startScanning();

    return () => {
      stopScanning();
    };
  }, []);

  const startScanning = async () => {
    try {
      const html5QrCode = new Html5Qrcode("qr-reader");
      scannerRef.current = html5QrCode;

      await html5QrCode.start(
        { facingMode: "environment" },
        {
          fps: 10,
          qrbox: { width: 250, height: 250 }
        },
        (decodedText) => {
          // Store scanned data and navigate to result
          localStorage.setItem('lastScannedQR', decodedText);
          stopScanning();
          navigate('/scan-result');
        },
        (errorMessage) => {
          // Scanning error - this is normal, don't show it
        }
      );

      setIsScanning(true);
      setError('');
    } catch (err) {
      setError('Camera access denied. Please allow camera permissions.');
      setIsScanning(false);
    }
  };

  const stopScanning = async () => {
    if (scannerRef.current && isScanning) {
      try {
        await scannerRef.current.stop();
        scannerRef.current.clear();
      } catch (err) {
        // Already stopped
      }
    }
  };

  const toggleFlash = async () => {
    // Note: Flash control is limited in web browsers
    // This is a placeholder - actual implementation would need native access
    setFlashOn(!flashOn);
  };

  const handleBack = async () => {
    await stopScanning();
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <div className="bg-sky-500 text-white p-4">
        <div className="max-w-md mx-auto flex items-center gap-4">
          <button 
            onClick={handleBack}
            className="p-2 hover:bg-sky-600 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-7 h-7" />
          </button>
          <h1 className="text-xl font-bold">Scan QR Code</h1>
        </div>
      </div>

      {/* Scanner Area */}
      <div className="flex-1 flex flex-col items-center justify-center p-6">
        <div className="w-full max-w-md">
          {/* Instruction */}
          <div className="bg-sky-500 text-white text-center py-5 px-6 rounded-2xl mb-6 shadow-lg">
            <p className="text-xl font-semibold">
              Point camera at the QR code on the ticket
            </p>
          </div>

          {/* Scanner Container */}
          <div className="bg-white rounded-2xl p-4 shadow-2xl mb-6">
            <div id="qr-reader" className="w-full rounded-xl overflow-hidden"></div>
            
            {error && (
              <div className="mt-4 bg-red-100 text-red-800 p-4 rounded-xl text-center">
                <p className="font-semibold">{error}</p>
              </div>
            )}
          </div>

          {/* Flash Toggle */}
          <div className="flex justify-center">
            <button
              onClick={toggleFlash}
              className={`p-6 rounded-2xl shadow-lg transition-all ${
                flashOn 
                  ? 'bg-yellow-400 text-yellow-900' 
                  : 'bg-white text-gray-700'
              }`}
            >
              {flashOn ? (
                <Zap className="w-10 h-10" />
              ) : (
                <ZapOff className="w-10 h-10" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Cancel Button */}
      <div className="p-6 bg-gray-900">
        <div className="max-w-md mx-auto">
          <PrimaryButton 
            onClick={handleBack}
            fullWidth
            variant="outline"
          >
            Cancel
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
