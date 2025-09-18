import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeatherCard = ({ onViewDetails }) => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Mock weather data for Jharkhand
  const mockWeatherData = {
    location: "Ranchi, Jharkhand",
    current: {
      temperature: 28,
      condition: "Partly Cloudy",
      humidity: 72,
      windSpeed: 12,
      rainfall: 0,
      uvIndex: 6,
      icon: "CloudSun"
    },
    forecast: [
      {
        day: "Today",
        high: 32,
        low: 24,
        condition: "Partly Cloudy",
        rainfall: 20,
        icon: "CloudSun"
      },
      {
        day: "Tomorrow",
        high: 30,
        low: 22,
        condition: "Light Rain",
        rainfall: 80,
        icon: "CloudRain"
      },
      {
        day: "Day After",
        high: 29,
        low: 21,
        condition: "Heavy Rain",
        rainfall: 90,
        icon: "CloudRain"
      }
    ],
    alerts: [
      {
        type: "warning",
        message: "Heavy rainfall expected tomorrow. Protect crops and avoid field work.",
        icon: "AlertTriangle"
      }
    ]
  };

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setCurrentWeather(mockWeatherData);
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const getWeatherIcon = (condition) => {
    switch (condition?.toLowerCase()) {
      case 'sunny':
        return 'Sun';
      case 'partly cloudy':
        return 'CloudSun';
      case 'cloudy':
        return 'Cloud';
      case 'light rain':
        return 'CloudDrizzle';
      case 'heavy rain':
        return 'CloudRain';
      default:
        return 'CloudSun';
    }
  };

  const getTemperatureColor = (temp) => {
    if (temp >= 35) return 'text-red-600';
    if (temp >= 25) return 'text-orange-500';
    if (temp >= 15) return 'text-green-600';
    return 'text-blue-600';
  };

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-agricultural shadow-agricultural p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-1/3 mb-4"></div>
          <div className="h-16 bg-muted rounded mb-4"></div>
          <div className="space-y-2">
            <div className="h-4 bg-muted rounded w-full"></div>
            <div className="h-4 bg-muted rounded w-2/3"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-agricultural shadow-agricultural overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-semibold text-lg">आज का मौसम</h3>
            <p className="text-blue-100 text-sm">{currentWeather?.location}</p>
          </div>
          <Icon name="MapPin" size={20} color="white" />
        </div>
      </div>
      {/* Current Weather */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center">
              <Icon 
                name={getWeatherIcon(currentWeather?.current?.condition)} 
                size={32} 
                color="var(--color-primary)"
              />
            </div>
            <div>
              <div className={`text-3xl font-bold ${getTemperatureColor(currentWeather?.current?.temperature)}`}>
                {currentWeather?.current?.temperature}°C
              </div>
              <p className="text-muted-foreground text-sm">
                {currentWeather?.current?.condition}
              </p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={onViewDetails}
            iconName="ExternalLink"
            iconPosition="right"
          >
            विस्तार देखें
          </Button>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-muted/30 rounded-agricultural p-3">
            <div className="flex items-center space-x-2 mb-1">
              <Icon name="Droplets" size={16} color="var(--color-primary)" />
              <span className="text-sm font-medium">नमी</span>
            </div>
            <p className="text-lg font-semibold">{currentWeather?.current?.humidity}%</p>
          </div>
          
          <div className="bg-muted/30 rounded-agricultural p-3">
            <div className="flex items-center space-x-2 mb-1">
              <Icon name="Wind" size={16} color="var(--color-primary)" />
              <span className="text-sm font-medium">हवा</span>
            </div>
            <p className="text-lg font-semibold">{currentWeather?.current?.windSpeed} km/h</p>
          </div>
        </div>

        {/* 3-Day Forecast */}
        <div className="space-y-3">
          <h4 className="font-medium text-foreground mb-3">3 दिन का पूर्वानुमान</h4>
          {currentWeather?.forecast?.map((day, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-b-0">
              <div className="flex items-center space-x-3">
                <Icon 
                  name={getWeatherIcon(day?.condition)} 
                  size={20} 
                  color="var(--color-primary)"
                />
                <div>
                  <p className="font-medium text-sm">{day?.day}</p>
                  <p className="text-xs text-muted-foreground">{day?.condition}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold">{day?.high}°</span>
                  <span className="text-muted-foreground">{day?.low}°</span>
                </div>
                {day?.rainfall > 0 && (
                  <p className="text-xs text-blue-600">{day?.rainfall}% बारिश</p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Weather Alert */}
        {currentWeather?.alerts?.length > 0 && (
          <div className="mt-4 p-3 bg-warning/10 border border-warning/20 rounded-agricultural">
            <div className="flex items-start space-x-2">
              <Icon name={currentWeather?.alerts?.[0]?.icon} size={16} color="var(--color-warning)" />
              <p className="text-sm text-warning-foreground">
                {currentWeather?.alerts?.[0]?.message}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherCard;