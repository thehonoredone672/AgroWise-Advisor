import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const OfflineStatusIndicator = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showStatus, setShowStatus] = useState(false);
  const [lastSyncTime, setLastSyncTime] = useState(null);

  // Features available offline
  const offlineFeatures = [
    'Dashboard (cached data)',
    'Cultivation Guide',
    'Basic Weather Info',
    'Saved Recommendations'
  ];

  // Features requiring internet
  const onlineFeatures = [
    'Live Weather Updates',
    'New Crop Recommendations',
    'Soil Analysis Sync',
    'Latest Agricultural News'
  ];

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setShowStatus(true);
      setLastSyncTime(new Date());
      
      // Hide status after 3 seconds when coming back online
      setTimeout(() => setShowStatus(false), 3000);
    };

    const handleOffline = () => {
      setIsOnline(false);
      setShowStatus(true);
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Show initial status if offline
    if (!navigator.onLine) {
      setShowStatus(true);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const toggleStatusDetails = () => {
    setShowStatus(!showStatus);
  };

  const formatLastSync = () => {
    if (!lastSyncTime) return 'Never';
    
    const now = new Date();
    const diff = now - lastSyncTime;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <div className="fixed top-20 right-4 z-navigation">
      {/* Status Indicator */}
      <button
        onClick={toggleStatusDetails}
        className={`flex items-center space-x-2 px-3 py-2 rounded-agricultural shadow-agricultural transition-agricultural ${
          isOnline 
            ? 'bg-success/10 text-success border border-success/20 hover:bg-success/20' :'bg-warning/10 text-warning border border-warning/20 hover:bg-warning/20'
        }`}
      >
        <Icon 
          name={isOnline ? "Wifi" : "WifiOff"} 
          size={16} 
          color={isOnline ? 'var(--color-success)' : 'var(--color-warning)'}
        />
        <span className="text-sm font-medium">
          {isOnline ? 'Online' : 'Offline'}
        </span>
        <Icon 
          name={showStatus ? "ChevronUp" : "ChevronDown"} 
          size={14} 
        />
      </button>
      {/* Detailed Status Panel */}
      {showStatus && (
        <div className="absolute top-full right-0 mt-2 w-80 bg-popover border border-border rounded-agricultural shadow-agricultural-lg animate-slide-up">
          <div className="p-4">
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <Icon 
                  name={isOnline ? "Wifi" : "WifiOff"} 
                  size={20} 
                  color={isOnline ? 'var(--color-success)' : 'var(--color-warning)'}
                />
                <h3 className="font-heading font-semibold text-foreground">
                  Connection Status
                </h3>
              </div>
              <button
                onClick={() => setShowStatus(false)}
                className="text-muted-foreground hover:text-foreground transition-agricultural"
              >
                <Icon name="X" size={16} />
              </button>
            </div>

            {/* Status Message */}
            <div className={`p-3 rounded-agricultural-sm mb-4 ${
              isOnline 
                ? 'bg-success/10 text-success-foreground' 
                : 'bg-warning/10 text-warning-foreground'
            }`}>
              <p className="text-sm font-medium">
                {isOnline 
                  ? 'Connected to internet - All features available' :'Working offline - Limited features available'
                }
              </p>
              {lastSyncTime && (
                <p className="text-xs mt-1 opacity-80">
                  Last sync: {formatLastSync()}
                </p>
              )}
            </div>

            {/* Available Features */}
            <div className="space-y-3">
              <div>
                <h4 className="text-sm font-medium text-foreground mb-2 flex items-center">
                  <Icon name="Check" size={16} className="mr-2 text-success" />
                  Available Now
                </h4>
                <ul className="space-y-1">
                  {(isOnline ? [...offlineFeatures, ...onlineFeatures] : offlineFeatures)?.map((feature, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-center">
                      <Icon name="Dot" size={12} className="mr-2" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {!isOnline && (
                <div>
                  <h4 className="text-sm font-medium text-foreground mb-2 flex items-center">
                    <Icon name="AlertCircle" size={16} className="mr-2 text-warning" />
                    Requires Internet
                  </h4>
                  <ul className="space-y-1">
                    {onlineFeatures?.map((feature, index) => (
                      <li key={index} className="text-sm text-muted-foreground flex items-center opacity-60">
                        <Icon name="Dot" size={12} className="mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Sync Button */}
            {isOnline && (
              <div className="mt-4 pt-3 border-t border-border">
                <button
                  onClick={() => {
                    setLastSyncTime(new Date());
                    // In real app, trigger sync here
                  }}
                  className="w-full flex items-center justify-center space-x-2 px-3 py-2 bg-primary text-primary-foreground rounded-agricultural-sm hover:bg-primary/90 transition-agricultural"
                >
                  <Icon name="RefreshCw" size={16} />
                  <span className="text-sm font-medium">Sync Now</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default OfflineStatusIndicator;