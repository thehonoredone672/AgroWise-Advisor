import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const WeatherAlertBanner = () => {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState([]);
  const [currentAlertIndex, setCurrentAlertIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  // Mock weather alerts - in real app, this would come from weather API
  const mockAlerts = [
    {
      id: 1,
      type: 'warning',
      severity: 'high',
      title: 'Heavy Rain Alert',
      message: 'Heavy rainfall expected in next 6 hours. Protect crops and avoid field work.',
      action: 'View Weather Details',
      icon: 'CloudRain',
      timestamp: new Date(),
      actionPath: '/weather-monitoring'
    },
    {
      id: 2,
      type: 'success',
      severity: 'medium',
      title: 'Optimal Planting Conditions',
      message: 'Perfect weather conditions for sowing. Soil moisture ideal for next 3 days.',
      action: 'Check Crop Guide',
      icon: 'Sun',
      timestamp: new Date(),
      actionPath: '/crop-recommendations'
    },
    {
      id: 3,
      type: 'error',
      severity: 'critical',
      title: 'Frost Warning',
      message: 'Temperature dropping below 5°C tonight. Take immediate crop protection measures.',
      action: 'Emergency Guide',
      icon: 'Snowflake',
      timestamp: new Date(),
      actionPath: '/cultivation-guide'
    }
  ];

  useEffect(() => {
    // Simulate receiving weather alerts
    const timer = setTimeout(() => {
      setAlerts(mockAlerts);
      setIsVisible(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Auto-rotate alerts every 8 seconds
    if (alerts?.length > 1) {
      const rotateTimer = setInterval(() => {
        setCurrentAlertIndex((prev) => (prev + 1) % alerts?.length);
      }, 8000);

      return () => clearInterval(rotateTimer);
    }
  }, [alerts?.length]);

  const handleAction = (actionPath) => {
    navigate(actionPath);
    setIsDismissed(true);
  };

  const handleDismiss = () => {
    setIsDismissed(true);
  };

  const getAlertStyles = (type, severity) => {
    const baseStyles = "border-l-4 transition-agricultural";
    
    switch (type) {
      case 'warning':
        return `${baseStyles} bg-warning/10 border-warning text-warning-foreground`;
      case 'error':
        return `${baseStyles} bg-error/10 border-error text-error-foreground`;
      case 'success':
        return `${baseStyles} bg-success/10 border-success text-success-foreground`;
      default:
        return `${baseStyles} bg-muted border-border text-foreground`;
    }
  };

  const getIconColor = (type) => {
    switch (type) {
      case 'warning':
        return 'var(--color-warning)';
      case 'error':
        return 'var(--color-error)';
      case 'success':
        return 'var(--color-success)';
      default:
        return 'currentColor';
    }
  };

  if (!isVisible || isDismissed || alerts?.length === 0) {
    return null;
  }

  const currentAlert = alerts?.[currentAlertIndex];

  return (
    <div className="fixed top-16 left-0 right-0 z-weather-alert animate-slide-up">
      <div className="mx-4 sm:mx-6 lg:mx-8">
        <div className={`${getAlertStyles(currentAlert?.type, currentAlert?.severity)} rounded-agricultural shadow-agricultural-md p-4`}>
          <div className="flex items-start justify-between">
            <div className="flex items-start space-x-3 flex-1">
              {/* Alert Icon */}
              <div className="flex-shrink-0 mt-0.5">
                <Icon 
                  name={currentAlert?.icon} 
                  size={24} 
                  color={getIconColor(currentAlert?.type)}
                />
              </div>
              
              {/* Alert Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-heading font-semibold text-sm sm:text-base">
                    {currentAlert?.title}
                  </h3>
                  {currentAlert?.severity === 'critical' && (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-error text-error-foreground">
                      Critical
                    </span>
                  )}
                </div>
                <p className="text-sm text-foreground/80 mb-3">
                  {currentAlert?.message}
                </p>
                
                {/* Action Buttons */}
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleAction(currentAlert?.actionPath)}
                    className="text-xs sm:text-sm"
                  >
                    {currentAlert?.action}
                  </Button>
                  
                  {alerts?.length > 1 && (
                    <div className="flex items-center space-x-1">
                      {alerts?.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setCurrentAlertIndex(index)}
                          className={`w-2 h-2 rounded-full transition-agricultural ${
                            index === currentAlertIndex 
                              ? 'bg-foreground' 
                              : 'bg-muted-foreground/30'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
            
            {/* Dismiss Button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleDismiss}
              className="flex-shrink-0 ml-2 p-1"
            >
              <Icon name="X" size={16} />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherAlertBanner;