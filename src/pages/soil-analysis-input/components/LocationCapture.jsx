import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const LocationCapture = ({ location, onLocationChange }) => {
  const [isCapturing, setIsCapturing] = useState(false);
  const [manualMode, setManualMode] = useState(false);
  const [locationError, setLocationError] = useState('');

  const captureLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('GPS उपलब्ध नहीं है');
      return;
    }

    setIsCapturing(true);
    setLocationError('');

    navigator.geolocation?.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position?.coords;
        onLocationChange({
          ...location,
          latitude: latitude?.toFixed(6),
          longitude: longitude?.toFixed(6),
          accuracy: position?.coords?.accuracy
        });
        setIsCapturing(false);
      },
      (error) => {
        setLocationError('स्थान प्राप्त नहीं हो सका');
        setIsCapturing(false);
        console.error('Geolocation error:', error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  };

  const handleManualLocationChange = (field, value) => {
    onLocationChange({
      ...location,
      [field]: value
    });
  };

  return (
    <div className="bg-card border border-border rounded-agricultural p-4 shadow-agricultural">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="MapPin" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">
              खेत का स्थान (Farm Location)
            </h3>
            <p className="text-sm text-muted-foreground">
              GPS या मैन्युअल रूप से स्थान दर्ज करें
            </p>
          </div>
        </div>
        <button
          onClick={() => setManualMode(!manualMode)}
          className="flex items-center space-x-2 px-3 py-2 bg-muted hover:bg-muted/80 rounded-agricultural-sm transition-agricultural"
        >
          <Icon name={manualMode ? "Smartphone" : "Edit"} size={16} />
          <span className="text-sm font-medium">
            {manualMode ? 'GPS' : 'Manual'}
          </span>
        </button>
      </div>
      {!manualMode ? (
        <div className="space-y-4">
          <Button
            variant="outline"
            onClick={captureLocation}
            disabled={isCapturing}
            loading={isCapturing}
            iconName="Navigation"
            iconPosition="left"
            className="w-full"
          >
            {isCapturing ? 'स्थान प्राप्त कर रहे हैं...' : 'GPS से स्थान प्राप्त करें'}
          </Button>

          {locationError && (
            <div className="flex items-center space-x-2 p-3 bg-error/10 border border-error/20 rounded-agricultural-sm">
              <Icon name="AlertCircle" size={16} color="var(--color-error)" />
              <span className="text-sm text-error">{locationError}</span>
            </div>
          )}

          {location?.latitude && location?.longitude && (
            <div className="p-3 bg-success/10 border border-success/20 rounded-agricultural-sm">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                <span className="text-sm font-medium text-success">स्थान सफलतापूर्वक प्राप्त</span>
              </div>
              <div className="text-sm text-muted-foreground space-y-1">
                <p>अक्षांश (Latitude): {location?.latitude}</p>
                <p>देशांतर (Longitude): {location?.longitude}</p>
                {location?.accuracy && (
                  <p>सटीकता (Accuracy): {Math.round(location?.accuracy)}m</p>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="खेत का नाम (Farm Name)"
              type="text"
              placeholder="जैसे: मुख्य खेत"
              value={location?.farmName || ''}
              onChange={(e) => handleManualLocationChange('farmName', e?.target?.value)}
            />
            <Input
              label="गांव/क्षेत्र (Village/Area)"
              type="text"
              placeholder="गांव का नाम"
              value={location?.village || ''}
              onChange={(e) => handleManualLocationChange('village', e?.target?.value)}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="अक्षांश (Latitude)"
              type="number"
              step="0.000001"
              placeholder="23.123456"
              value={location?.latitude || ''}
              onChange={(e) => handleManualLocationChange('latitude', e?.target?.value)}
            />
            <Input
              label="देशांतर (Longitude)"
              type="number"
              step="0.000001"
              placeholder="85.123456"
              value={location?.longitude || ''}
              onChange={(e) => handleManualLocationChange('longitude', e?.target?.value)}
            />
          </div>

          <Input
            label="खेत का आकार (Farm Size)"
            type="number"
            step="0.1"
            placeholder="एकड़ में"
            value={location?.farmSize || ''}
            onChange={(e) => handleManualLocationChange('farmSize', e?.target?.value)}
            description="एकड़ में खेत का कुल आकार"
          />
        </div>
      )}
      {/* Map Preview */}
      {location?.latitude && location?.longitude && (
        <div className="mt-4">
          <h4 className="text-sm font-medium text-foreground mb-2">स्थान पूर्वावलोकन</h4>
          <div className="w-full h-48 rounded-agricultural overflow-hidden border border-border">
            <iframe
              width="100%"
              height="100%"
              loading="lazy"
              title="Farm Location"
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${location?.latitude},${location?.longitude}&z=16&output=embed`}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationCapture;