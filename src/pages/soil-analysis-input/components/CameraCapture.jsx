import React, { useState, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const CameraCapture = ({ onImageCapture, capturedImages = [] }) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [stream, setStream] = useState(null);
  const [error, setError] = useState('');
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);

  const startCamera = async () => {
    try {
      setError('');
      const mediaStream = await navigator.mediaDevices?.getUserMedia({
        video: { 
          facingMode: 'environment', // Use back camera on mobile
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });
      
      setStream(mediaStream);
      setIsCapturing(true);
      
      if (videoRef?.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      setError('कैमरा एक्सेस नहीं मिल सका। फ़ाइल अपलोड का उपयोग करें।');
      console.error('Camera access error:', err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream?.getTracks()?.forEach(track => track?.stop());
      setStream(null);
    }
    setIsCapturing(false);
  };

  const capturePhoto = () => {
    if (videoRef?.current && canvasRef?.current) {
      const canvas = canvasRef?.current;
      const video = videoRef?.current;
      
      canvas.width = video?.videoWidth;
      canvas.height = video?.videoHeight;
      
      const ctx = canvas?.getContext('2d');
      ctx?.drawImage(video, 0, 0);
      
      canvas?.toBlob((blob) => {
        const file = new File([blob], `soil-sample-${Date.now()}.jpg`, {
          type: 'image/jpeg'
        });
        
        const imageUrl = URL.createObjectURL(blob);
        
        onImageCapture({
          file,
          url: imageUrl,
          timestamp: new Date(),
          type: 'camera'
        });
        
        stopCamera();
      }, 'image/jpeg', 0.8);
    }
  };

  const handleFileUpload = (event) => {
    const file = event?.target?.files?.[0];
    if (file && file?.type?.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(file);
      
      onImageCapture({
        file,
        url: imageUrl,
        timestamp: new Date(),
        type: 'upload'
      });
    }
  };

  const removeImage = (index) => {
    const updatedImages = capturedImages?.filter((_, i) => i !== index);
    onImageCapture(updatedImages);
  };

  return (
    <div className="bg-card border border-border rounded-agricultural p-4 shadow-agricultural">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Camera" size={20} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">
              मिट्टी की फोटो (Soil Photos)
            </h3>
            <p className="text-sm text-muted-foreground">
              मिट्टी के नमूने की तस्वीर लें
            </p>
          </div>
        </div>
      </div>
      {error && (
        <div className="mb-4 p-3 bg-error/10 border border-error/20 rounded-agricultural-sm">
          <div className="flex items-center space-x-2">
            <Icon name="AlertCircle" size={16} color="var(--color-error)" />
            <span className="text-sm text-error">{error}</span>
          </div>
        </div>
      )}
      {!isCapturing ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <Button
              variant="outline"
              onClick={startCamera}
              iconName="Camera"
              iconPosition="left"
              className="w-full"
            >
              कैमरा खोलें
            </Button>
            <Button
              variant="outline"
              onClick={() => fileInputRef?.current?.click()}
              iconName="Upload"
              iconPosition="left"
              className="w-full"
            >
              फ़ाइल अपलोड करें
            </Button>
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      ) : (
        <div className="space-y-4">
          <div className="relative bg-black rounded-agricultural overflow-hidden">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              className="w-full h-64 object-cover"
            />
            <div className="absolute inset-0 border-2 border-dashed border-white/50 m-4 rounded-agricultural pointer-events-none" />
          </div>
          
          <div className="flex items-center justify-center space-x-3">
            <Button
              variant="default"
              onClick={capturePhoto}
              iconName="Camera"
              iconPosition="left"
              size="lg"
            >
              फोटो लें
            </Button>
            <Button
              variant="outline"
              onClick={stopCamera}
              iconName="X"
              iconPosition="left"
            >
              रद्द करें
            </Button>
          </div>
        </div>
      )}
      <canvas ref={canvasRef} className="hidden" />
      {/* Captured Images */}
      {capturedImages?.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm font-medium text-foreground mb-3">
            कैप्चर की गई तस्वीरें ({capturedImages?.length})
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {capturedImages?.map((image, index) => (
              <div key={index} className="relative group">
                <div className="aspect-square rounded-agricultural overflow-hidden border border-border">
                  <Image
                    src={image?.url}
                    alt={`Soil sample ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <button
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 w-6 h-6 bg-error text-error-foreground rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-agricultural"
                >
                  <Icon name="X" size={12} />
                </button>
                <div className="absolute bottom-2 left-2 right-2">
                  <div className="bg-black/70 text-white text-xs px-2 py-1 rounded-agricultural-sm">
                    {image?.type === 'camera' ? 'कैमरा' : 'अपलोड'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Photography Tips */}
      <div className="mt-4 p-3 bg-primary/5 border border-primary/20 rounded-agricultural-sm">
        <h4 className="text-sm font-medium text-primary mb-2">फोटो लेने के टिप्स:</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• अच्छी रोशनी में फोटो लें</li>
          <li>• मिट्टी को साफ करके दिखाएं</li>
          <li>• अलग-अलग कोणों से 2-3 फोटो लें</li>
          <li>• मिट्टी की नमी दिखाने के लिए पास से फोटो लें</li>
        </ul>
      </div>
    </div>
  );
};

export default CameraCapture;