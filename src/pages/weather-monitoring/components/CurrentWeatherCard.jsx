import React from 'react';
import Icon from '../../../components/AppIcon';

const CurrentWeatherCard = ({ currentWeather, location }) => {
  const getWeatherIcon = (condition) => {
    const iconMap = {
      'sunny': 'Sun',
      'cloudy': 'Cloud',
      'rainy': 'CloudRain',
      'stormy': 'CloudLightning',
      'partly-cloudy': 'CloudSun',
      'foggy': 'CloudFog',
      'windy': 'Wind'
    };
    return iconMap?.[condition] || 'Sun';
  };

  const getTemperatureColor = (temp) => {
    if (temp >= 35) return 'text-red-600';
    if (temp >= 25) return 'text-orange-500';
    if (temp >= 15) return 'text-green-600';
    return 'text-blue-600';
  };

  const getHumidityColor = (humidity) => {
    if (humidity >= 80) return 'text-blue-600';
    if (humidity >= 60) return 'text-green-600';
    if (humidity >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-agricultural shadow-agricultural-lg p-6 mb-6">
      {/* Location Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="MapPin" size={20} className="text-primary" />
          <div>
            <h2 className="font-heading font-semibold text-lg text-foreground">
              {location?.name}
            </h2>
            <p className="text-sm text-muted-foreground">
              {location?.district}, {location?.state}
            </p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted-foreground">Last Updated</p>
          <p className="text-sm font-medium text-foreground">
            {new Date()?.toLocaleTimeString('en-IN', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: true 
            })}
          </p>
        </div>
      </div>
      {/* Main Weather Display */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Temperature Section */}
        <div className="text-center lg:text-left">
          <div className="flex items-center justify-center lg:justify-start space-x-4 mb-4">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-agricultural">
              <Icon 
                name={getWeatherIcon(currentWeather?.condition)} 
                size={40} 
                className="text-accent"
              />
            </div>
            <div>
              <div className={`text-5xl font-bold ${getTemperatureColor(currentWeather?.temperature)}`}>
                {currentWeather?.temperature}°
              </div>
              <p className="text-lg text-muted-foreground capitalize">
                {currentWeather?.condition?.replace('-', ' ')}
              </p>
            </div>
          </div>
          
          <div className="flex items-center justify-center lg:justify-start space-x-4 text-sm">
            <span className="text-muted-foreground">
              Feels like {currentWeather?.feelsLike}°C
            </span>
            <span className="text-muted-foreground">•</span>
            <span className="text-muted-foreground">
              {currentWeather?.description}
            </span>
          </div>
        </div>

        {/* Weather Details Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Humidity */}
          <div className="bg-white rounded-agricultural p-4 text-center shadow-agricultural">
            <Icon name="Droplets" size={24} className={getHumidityColor(currentWeather?.humidity)} />
            <p className="text-2xl font-bold text-foreground mt-2">
              {currentWeather?.humidity}%
            </p>
            <p className="text-sm text-muted-foreground">Humidity</p>
          </div>

          {/* Wind Speed */}
          <div className="bg-white rounded-agricultural p-4 text-center shadow-agricultural">
            <Icon name="Wind" size={24} className="text-blue-500" />
            <p className="text-2xl font-bold text-foreground mt-2">
              {currentWeather?.windSpeed}
            </p>
            <p className="text-sm text-muted-foreground">km/h Wind</p>
          </div>

          {/* Rainfall */}
          <div className="bg-white rounded-agricultural p-4 text-center shadow-agricultural">
            <Icon name="CloudRain" size={24} className="text-blue-600" />
            <p className="text-2xl font-bold text-foreground mt-2">
              {currentWeather?.rainfall}
            </p>
            <p className="text-sm text-muted-foreground">mm Rain</p>
          </div>

          {/* UV Index */}
          <div className="bg-white rounded-agricultural p-4 text-center shadow-agricultural">
            <Icon name="Sun" size={24} className="text-yellow-500" />
            <p className="text-2xl font-bold text-foreground mt-2">
              {currentWeather?.uvIndex}
            </p>
            <p className="text-sm text-muted-foreground">UV Index</p>
          </div>
        </div>
      </div>
      {/* Farming Impact Indicator */}
      <div className="mt-6 p-4 bg-white rounded-agricultural shadow-agricultural">
        <div className="flex items-center space-x-3">
          <Icon 
            name={currentWeather?.farmingImpact?.icon} 
            size={24} 
            className={currentWeather?.farmingImpact?.color}
          />
          <div className="flex-1">
            <h3 className="font-medium text-foreground">
              {currentWeather?.farmingImpact?.title}
            </h3>
            <p className="text-sm text-muted-foreground">
              {currentWeather?.farmingImpact?.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeatherCard;