import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeatherIntegration = ({ onWeatherAlert, selectedCrop }) => {
  const [weatherData, setWeatherData] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  // Mock weather data - in real app, this would come from weather API
  const mockWeatherData = {
    current: {
      temperature: 28,
      humidity: 65,
      rainfall: 0,
      windSpeed: 12,
      condition: 'partly-cloudy',
      uvIndex: 6
    },
    forecast: [
      { day: 'आज', temp: 28, condition: 'partly-cloudy', rain: 0 },
      { day: 'कल', temp: 32, condition: 'sunny', rain: 0 },
      { day: 'परसों', temp: 26, condition: 'rainy', rain: 15 },
      { day: '3 दिन', temp: 24, condition: 'rainy', rain: 25 },
      { day: '4 दिन', temp: 29, condition: 'cloudy', rain: 5 }
    ]
  };

  const mockAlerts = [
    {
      id: 1,
      type: 'warning',
      title: 'बारिश की चेतावनी',
      message: 'अगले 2 दिनों में भारी बारिश की संभावना। फसल की सुरक्षा करें।',
      impact: 'high',
      action: 'तुरंत ड्रेनेज की व्यवस्था करें'
    },
    {
      id: 2,
      type: 'info',
      title: 'सिंचाई की सलाह',
      message: 'मिट्टी में नमी कम है। सिंचाई की आवश्यकता है।',
      impact: 'medium',
      action: 'शाम के समय सिंचाई करें'
    }
  ];

  const mockRecommendations = [
    {
      id: 1,
      activity: 'सिंचाई',
      timing: 'शाम 6-8 बजे',
      reason: 'दिन में तापमान अधिक होने के कारण',
      priority: 'high'
    },
    {
      id: 2,
      activity: 'छिड़काव',
      timing: 'सुबह 6-8 बजे',
      reason: 'हवा की गति कम और आर्द्रता अधिक',
      priority: 'medium'
    },
    {
      id: 3,
      activity: 'कटाई',
      timing: '2 दिन बाद',
      reason: 'बारिश से पहले फसल काट लें',
      priority: 'high'
    }
  ];

  useEffect(() => {
    // Simulate API calls
    setWeatherData(mockWeatherData);
    setAlerts(mockAlerts);
    setRecommendations(mockRecommendations);
  }, []);

  const getWeatherIcon = (condition) => {
    const iconMap = {
      'sunny': 'Sun',
      'partly-cloudy': 'CloudSun',
      'cloudy': 'Cloud',
      'rainy': 'CloudRain',
      'stormy': 'CloudLightning'
    };
    return iconMap?.[condition] || 'Sun';
  };

  const getAlertIcon = (type) => {
    const iconMap = {
      'warning': 'AlertTriangle',
      'error': 'AlertCircle',
      'info': 'Info',
      'success': 'CheckCircle'
    };
    return iconMap?.[type] || 'Info';
  };

  const getAlertStyles = (type) => {
    const styleMap = {
      'warning': 'bg-warning/10 border-warning text-warning-foreground',
      'error': 'bg-error/10 border-error text-error-foreground',
      'info': 'bg-blue-50 border-blue-200 text-blue-800',
      'success': 'bg-success/10 border-success text-success-foreground'
    };
    return styleMap?.[type] || 'bg-muted border-border text-foreground';
  };

  const getPriorityStyles = (priority) => {
    const styleMap = {
      'high': 'bg-error/10 text-error',
      'medium': 'bg-warning/10 text-warning',
      'low': 'bg-success/10 text-success'
    };
    return styleMap?.[priority] || 'bg-muted text-muted-foreground';
  };

  if (!weatherData) {
    return (
      <div className="bg-card border-agricultural shadow-agricultural p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-1/3 mb-4"></div>
          <div className="h-4 bg-muted rounded w-2/3 mb-2"></div>
          <div className="h-4 bg-muted rounded w-1/2"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Current Weather */}
      <div className="bg-card border-agricultural shadow-agricultural p-6">
        <h2 className="text-xl font-heading font-semibold text-foreground mb-4 flex items-center">
          <Icon name="CloudSun" size={24} className="mr-3 text-primary" />
          मौसम की जानकारी
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="text-center">
            <Icon 
              name={getWeatherIcon(weatherData?.current?.condition)} 
              size={32} 
              className="mx-auto mb-2 text-primary" 
            />
            <p className="text-2xl font-bold text-foreground">
              {weatherData?.current?.temperature}°C
            </p>
            <p className="text-sm text-muted-foreground">तापमान</p>
          </div>
          
          <div className="text-center">
            <Icon name="Droplets" size={32} className="mx-auto mb-2 text-blue-500" />
            <p className="text-2xl font-bold text-foreground">
              {weatherData?.current?.humidity}%
            </p>
            <p className="text-sm text-muted-foreground">आर्द्रता</p>
          </div>
          
          <div className="text-center">
            <Icon name="Wind" size={32} className="mx-auto mb-2 text-gray-500" />
            <p className="text-2xl font-bold text-foreground">
              {weatherData?.current?.windSpeed} km/h
            </p>
            <p className="text-sm text-muted-foreground">हवा की गति</p>
          </div>
          
          <div className="text-center">
            <Icon name="Zap" size={32} className="mx-auto mb-2 text-yellow-500" />
            <p className="text-2xl font-bold text-foreground">
              {weatherData?.current?.uvIndex}
            </p>
            <p className="text-sm text-muted-foreground">UV इंडेक्स</p>
          </div>
        </div>

        {/* 5-Day Forecast */}
        <div className="border-t border-border pt-4">
          <h3 className="font-medium text-foreground mb-3">5 दिन का पूर्वानुमान</h3>
          <div className="grid grid-cols-5 gap-2">
            {weatherData?.forecast?.map((day, index) => (
              <div key={index} className="text-center p-2 rounded-agricultural hover:bg-muted/50 transition-agricultural">
                <p className="text-xs text-muted-foreground mb-1">{day?.day}</p>
                <Icon 
                  name={getWeatherIcon(day?.condition)} 
                  size={20} 
                  className="mx-auto mb-1 text-primary" 
                />
                <p className="text-sm font-medium text-foreground">{day?.temp}°</p>
                {day?.rain > 0 && (
                  <p className="text-xs text-blue-500">{day?.rain}mm</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Weather Alerts */}
      {alerts?.length > 0 && (
        <div className="bg-card border-agricultural shadow-agricultural p-6">
          <h3 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center">
            <Icon name="AlertTriangle" size={20} className="mr-2 text-warning" />
            मौसम चेतावनी
          </h3>
          
          <div className="space-y-3">
            {alerts?.map((alert) => (
              <div key={alert?.id} className={`p-4 border-l-4 rounded-agricultural ${getAlertStyles(alert?.type)}`}>
                <div className="flex items-start space-x-3">
                  <Icon name={getAlertIcon(alert?.type)} size={20} className="flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <h4 className="font-medium mb-1">{alert?.title}</h4>
                    <p className="text-sm mb-2">{alert?.message}</p>
                    <p className="text-sm font-medium">
                      सुझाव: {alert?.action}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Weather-based Recommendations */}
      <div className="bg-card border-agricultural shadow-agricultural p-6">
        <h3 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Lightbulb" size={20} className="mr-2 text-accent" />
          मौसम आधारित सुझाव
        </h3>
        
        <div className="space-y-3">
          {recommendations?.map((rec) => (
            <div key={rec?.id} className="flex items-center justify-between p-3 border border-border rounded-agricultural hover:bg-muted/30 transition-agricultural">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <h4 className="font-medium text-foreground">{rec?.activity}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityStyles(rec?.priority)}`}>
                    {rec?.priority === 'high' ? 'जरूरी' : rec?.priority === 'medium' ? 'सामान्य' : 'कम जरूरी'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-1">
                  समय: {rec?.timing}
                </p>
                <p className="text-sm text-muted-foreground">
                  कारण: {rec?.reason}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onWeatherAlert && onWeatherAlert(rec)}
              >
                <Icon name="Bell" size={14} className="mr-1" />
                रिमाइंडर
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherIntegration;