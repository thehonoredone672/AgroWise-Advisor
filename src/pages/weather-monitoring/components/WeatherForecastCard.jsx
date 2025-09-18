import React from 'react';
import Icon from '../../../components/AppIcon';

const WeatherForecastCard = ({ forecast }) => {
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

  const getFarmingActivityIcon = (activity) => {
    const iconMap = {
      'planting': 'Sprout',
      'irrigation': 'Droplets',
      'harvesting': 'Wheat',
      'fertilizing': 'TestTube',
      'pest-control': 'Shield',
      'soil-prep': 'Shovel',
      'rest': 'Home'
    };
    return iconMap?.[activity] || 'Calendar';
  };

  const getActivityColor = (suitability) => {
    switch (suitability) {
      case 'excellent': return 'text-green-600 bg-green-50';
      case 'good': return 'text-green-500 bg-green-50';
      case 'moderate': return 'text-yellow-600 bg-yellow-50';
      case 'poor': return 'text-red-500 bg-red-50';
      default: return 'text-gray-500 bg-gray-50';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow?.setDate(tomorrow?.getDate() + 1);

    if (date?.toDateString() === today?.toDateString()) {
      return 'Today';
    } else if (date?.toDateString() === tomorrow?.toDateString()) {
      return 'Tomorrow';
    } else {
      return date?.toLocaleDateString('en-IN', { 
        weekday: 'short', 
        day: 'numeric',
        month: 'short'
      });
    }
  };

  return (
    <div className="bg-card rounded-agricultural shadow-agricultural-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          7-Day Weather Forecast
        </h2>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Calendar" size={16} />
          <span>Agricultural Planning</span>
        </div>
      </div>
      <div className="space-y-4">
        {forecast?.map((day, index) => (
          <div 
            key={index}
            className="bg-background border border-border rounded-agricultural p-4 hover:shadow-agricultural transition-agricultural"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              {/* Date and Weather */}
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <p className="font-medium text-foreground">
                    {formatDate(day?.date)}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(day.date)?.toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })}
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-agricultural-sm">
                    <Icon 
                      name={getWeatherIcon(day?.condition)} 
                      size={24} 
                      className="text-accent"
                    />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      {day?.maxTemp}° / {day?.minTemp}°
                    </p>
                    <p className="text-sm text-muted-foreground capitalize">
                      {day?.condition?.replace('-', ' ')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Weather Details */}
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <Icon name="Droplets" size={16} className="text-blue-500 mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Rain</p>
                  <p className="text-sm font-medium text-foreground">{day?.rainfall}mm</p>
                </div>
                <div>
                  <Icon name="Wind" size={16} className="text-gray-500 mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Wind</p>
                  <p className="text-sm font-medium text-foreground">{day?.windSpeed}km/h</p>
                </div>
                <div>
                  <Icon name="Eye" size={16} className="text-purple-500 mx-auto mb-1" />
                  <p className="text-xs text-muted-foreground">Humidity</p>
                  <p className="text-sm font-medium text-foreground">{day?.humidity}%</p>
                </div>
              </div>

              {/* Farming Activities */}
              <div className="md:col-span-2">
                <p className="text-sm font-medium text-foreground mb-2">Recommended Activities:</p>
                <div className="flex flex-wrap gap-2">
                  {day?.farmingActivities?.map((activity, actIndex) => (
                    <div 
                      key={actIndex}
                      className={`flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium ${getActivityColor(activity?.suitability)}`}
                    >
                      <Icon 
                        name={getFarmingActivityIcon(activity?.type)} 
                        size={14} 
                      />
                      <span className="capitalize">{activity?.type?.replace('-', ' ')}</span>
                      <span className="text-xs opacity-75">({activity?.suitability})</span>
                    </div>
                  ))}
                </div>
                {day?.warning && (
                  <div className="mt-2 flex items-center space-x-2 text-xs text-warning">
                    <Icon name="AlertTriangle" size={14} />
                    <span>{day?.warning}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Legend */}
      <div className="mt-6 p-4 bg-muted rounded-agricultural">
        <h3 className="text-sm font-medium text-foreground mb-2">Activity Suitability Legend:</h3>
        <div className="flex flex-wrap gap-4 text-xs">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-muted-foreground">Excellent/Good</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <span className="text-muted-foreground">Moderate</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-muted-foreground">Poor</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherForecastCard;