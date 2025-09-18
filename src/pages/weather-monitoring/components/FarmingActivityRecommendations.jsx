import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FarmingActivityRecommendations = ({ recommendations, currentWeather }) => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('today'); // 'today', 'week', 'month'
  const [selectedActivity, setSelectedActivity] = useState('all');

  const activityTypes = [
    { value: 'all', label: 'All Activities', icon: 'Calendar' },
    { value: 'planting', label: 'Planting', icon: 'Sprout' },
    { value: 'irrigation', label: 'Irrigation', icon: 'Droplets' },
    { value: 'fertilizing', label: 'Fertilizing', icon: 'TestTube' },
    { value: 'harvesting', label: 'Harvesting', icon: 'Wheat' },
    { value: 'pest-control', label: 'Pest Control', icon: 'Shield' },
    { value: 'soil-prep', label: 'Soil Preparation', icon: 'Shovel' }
  ];

  const getActivityIcon = (activity) => {
    const activityType = activityTypes?.find(type => type?.value === activity);
    return activityType ? activityType?.icon : 'Calendar';
  };

  const getSuitabilityColor = (suitability) => {
    switch (suitability) {
      case 'excellent': return 'bg-green-100 text-green-800 border-green-200';
      case 'good': return 'bg-green-50 text-green-700 border-green-200';
      case 'moderate': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'poor': return 'bg-red-50 text-red-700 border-red-200';
      case 'avoid': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const getSuitabilityIcon = (suitability) => {
    switch (suitability) {
      case 'excellent': return 'CheckCircle2';
      case 'good': return 'CheckCircle';
      case 'moderate': return 'AlertCircle';
      case 'poor': return 'XCircle';
      case 'avoid': return 'X';
      default: return 'Circle';
    }
  };

  const getTimeframeName = (timeframe) => {
    switch (timeframe) {
      case 'today': return 'Today';
      case 'week': return 'This Week';
      case 'month': return 'This Month';
      default: return 'Today';
    }
  };

  const filteredRecommendations = recommendations?.filter(rec => {
    const matchesTimeframe = rec?.timeframe === selectedTimeframe;
    const matchesActivity = selectedActivity === 'all' || rec?.activity === selectedActivity;
    return matchesTimeframe && matchesActivity;
  });

  const playRecommendation = (recommendation) => {
    if ('speechSynthesis' in window) {
      const text = `${recommendation?.title}. ${recommendation?.description}. Best time: ${recommendation?.bestTime}. ${recommendation?.reason}`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-IN';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="bg-card rounded-agricultural shadow-agricultural-lg p-6 mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Farming Activity Recommendations
          </h2>
          <p className="text-sm text-muted-foreground">
            Weather-based guidance for optimal farming activities
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              filteredRecommendations?.forEach(rec => playRecommendation(rec));
            }}
            className="text-xs"
          >
            <Icon name="Volume2" size={16} className="mr-1" />
            Play All
          </Button>
        </div>
      </div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        {/* Timeframe Filter */}
        <div className="flex-1">
          <label className="text-sm font-medium text-foreground mb-2 block">Time Period</label>
          <div className="flex bg-muted rounded-agricultural p-1">
            {['today', 'week', 'month']?.map((timeframe) => (
              <Button
                key={timeframe}
                variant={selectedTimeframe === timeframe ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedTimeframe(timeframe)}
                className="flex-1 text-xs"
              >
                {getTimeframeName(timeframe)}
              </Button>
            ))}
          </div>
        </div>

        {/* Activity Filter */}
        <div className="flex-1">
          <label className="text-sm font-medium text-foreground mb-2 block">Activity Type</label>
          <div className="grid grid-cols-4 sm:grid-cols-7 gap-1 bg-muted rounded-agricultural p-1">
            {activityTypes?.map((activity) => (
              <Button
                key={activity?.value}
                variant={selectedActivity === activity?.value ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedActivity(activity?.value)}
                className="text-xs p-2 flex flex-col items-center space-y-1"
                title={activity?.label}
              >
                <Icon name={activity?.icon} size={14} />
                <span className="hidden sm:block">{activity?.label?.split(' ')?.[0]}</span>
              </Button>
            ))}
          </div>
        </div>
      </div>
      {/* Current Weather Context */}
      <div className="bg-blue-50 rounded-agricultural p-4 mb-6">
        <div className="flex items-center space-x-3">
          <Icon name="CloudSun" size={24} className="text-blue-600" />
          <div className="flex-1">
            <h3 className="font-medium text-blue-800">Current Weather Context</h3>
            <p className="text-sm text-blue-600">
              {currentWeather?.temperature}°C, {currentWeather?.condition} • 
              Humidity: {currentWeather?.humidity}% • 
              Wind: {currentWeather?.windSpeed}km/h
            </p>
          </div>
        </div>
      </div>
      {/* Recommendations List */}
      {filteredRecommendations?.length === 0 ? (
        <div className="text-center py-8">
          <Icon name="Calendar" size={48} className="text-muted-foreground mx-auto mb-4" />
          <p className="text-muted-foreground">No recommendations for selected filters</p>
          <p className="text-sm text-muted-foreground mt-2">
            Try adjusting the time period or activity type
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredRecommendations?.map((recommendation, index) => (
            <div 
              key={index}
              className="border border-border rounded-agricultural p-4 hover:shadow-agricultural transition-agricultural"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  {/* Activity Icon */}
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon 
                      name={getActivityIcon(recommendation?.activity)} 
                      size={24} 
                      className="text-primary"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-heading font-semibold text-lg text-foreground">
                        {recommendation?.title}
                      </h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getSuitabilityColor(recommendation?.suitability)}`}>
                        <Icon 
                          name={getSuitabilityIcon(recommendation?.suitability)} 
                          size={12} 
                          className="mr-1 inline"
                        />
                        {recommendation?.suitability?.charAt(0)?.toUpperCase() + recommendation?.suitability?.slice(1)}
                      </span>
                    </div>

                    <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                      {recommendation?.description}
                    </p>

                    {/* Details Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-3">
                      <div className="flex items-center space-x-2">
                        <Icon name="Clock" size={16} className="text-accent" />
                        <div>
                          <p className="text-xs text-muted-foreground">Best Time</p>
                          <p className="text-sm font-medium text-foreground">{recommendation?.bestTime}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Icon name="Calendar" size={16} className="text-accent" />
                        <div>
                          <p className="text-xs text-muted-foreground">Duration</p>
                          <p className="text-sm font-medium text-foreground">{recommendation?.duration}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Icon name="Thermometer" size={16} className="text-accent" />
                        <div>
                          <p className="text-xs text-muted-foreground">Ideal Temp</p>
                          <p className="text-sm font-medium text-foreground">{recommendation?.idealTemp}</p>
                        </div>
                      </div>
                    </div>

                    {/* Reason */}
                    <div className="bg-muted rounded-agricultural-sm p-3">
                      <div className="flex items-start space-x-2">
                        <Icon name="Info" size={16} className="text-accent mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">Why now?</p>
                          <p className="text-sm text-muted-foreground">{recommendation?.reason}</p>
                        </div>
                      </div>
                    </div>

                    {/* Tools/Materials */}
                    {recommendation?.tools && (
                      <div className="mt-3">
                        <p className="text-sm font-medium text-foreground mb-2">Required Tools/Materials:</p>
                        <div className="flex flex-wrap gap-2">
                          {recommendation?.tools?.map((tool, toolIndex) => (
                            <span 
                              key={toolIndex}
                              className="px-2 py-1 bg-background border border-border rounded-agricultural-sm text-xs text-muted-foreground"
                            >
                              {tool}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col space-y-2 ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => playRecommendation(recommendation)}
                    className="text-xs"
                  >
                    <Icon name="Volume2" size={14} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                  >
                    <Icon name="Bookmark" size={14} />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs"
                  >
                    <Icon name="Share" size={14} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Quick Actions */}
      <div className="mt-6 p-4 bg-muted rounded-agricultural">
        <h3 className="font-medium text-foreground mb-3">Quick Actions</h3>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" className="text-xs">
            <Icon name="Calendar" size={14} className="mr-1" />
            Set Reminder
          </Button>
          <Button variant="outline" size="sm" className="text-xs">
            <Icon name="MessageCircle" size={14} className="mr-1" />
            Ask Expert
          </Button>
          <Button variant="outline" size="sm" className="text-xs">
            <Icon name="BookOpen" size={14} className="mr-1" />
            View Guide
          </Button>
          <Button variant="outline" size="sm" className="text-xs">
            <Icon name="Users" size={14} className="mr-1" />
            Share with Community
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FarmingActivityRecommendations;