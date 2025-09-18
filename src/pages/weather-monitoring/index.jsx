import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import VoiceNavigationAssistant from '../../components/ui/VoiceNavigationAssistant';
import WeatherAlertBanner from '../../components/ui/WeatherAlertBanner';
import OfflineStatusIndicator from '../../components/ui/OfflineStatusIndicator';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import WeatherForecastCard from './components/WeatherForecastCard';
import WeatherAlertsPanel from './components/WeatherAlertsPanel';
import RainfallTrackingChart from './components/RainfallTrackingChart';
import FarmingActivityRecommendations from './components/FarmingActivityRecommendations';
import LocationSelector from './components/LocationSelector';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const WeatherMonitoring = () => {
  const navigate = useNavigate();
  const [currentLocation, setCurrentLocation] = useState({
    id: 1,
    name: 'Ranchi',
    district: 'Ranchi',
    state: 'Jharkhand',
    coordinates: { lat: 23.3441, lng: 85.3096 },
    type: 'primary'
  });
  const [isLoading, setIsLoading] = useState(true);

  // Mock current weather data
  const currentWeather = {
    temperature: 28,
    feelsLike: 32,
    condition: 'partly-cloudy',
    description: 'Partly cloudy with light breeze',
    humidity: 65,
    windSpeed: 12,
    rainfall: 2.5,
    uvIndex: 6,
    farmingImpact: {
      title: 'Good for Field Work',
      description: 'Ideal conditions for most farming activities. Light irrigation recommended.',
      icon: 'CheckCircle',
      color: 'text-green-600'
    }
  };

  // Mock 7-day forecast data
  const forecastData = [
    {
      date: '2024-09-17',
      condition: 'partly-cloudy',
      maxTemp: 28,
      minTemp: 22,
      rainfall: 2.5,
      windSpeed: 12,
      humidity: 65,
      farmingActivities: [
        { type: 'planting', suitability: 'good' },
        { type: 'irrigation', suitability: 'excellent' },
        { type: 'fertilizing', suitability: 'moderate' }
      ]
    },
    {
      date: '2024-09-18',
      condition: 'rainy',
      maxTemp: 25,
      minTemp: 20,
      rainfall: 15.2,
      windSpeed: 18,
      humidity: 85,
      farmingActivities: [
        { type: 'harvesting', suitability: 'poor' },
        { type: 'pest-control', suitability: 'good' }
      ],
      warning: 'Heavy rain expected - avoid field work'
    },
    {
      date: '2024-09-19',
      condition: 'cloudy',
      maxTemp: 26,
      minTemp: 21,
      rainfall: 5.0,
      windSpeed: 15,
      humidity: 75,
      farmingActivities: [
        { type: 'soil-prep', suitability: 'moderate' },
        { type: 'planting', suitability: 'good' }
      ]
    },
    {
      date: '2024-09-20',
      condition: 'sunny',
      maxTemp: 30,
      minTemp: 24,
      rainfall: 0,
      windSpeed: 8,
      humidity: 55,
      farmingActivities: [
        { type: 'harvesting', suitability: 'excellent' },
        { type: 'irrigation', suitability: 'good' },
        { type: 'fertilizing', suitability: 'excellent' }
      ]
    },
    {
      date: '2024-09-21',
      condition: 'sunny',
      maxTemp: 32,
      minTemp: 25,
      rainfall: 0,
      windSpeed: 10,
      humidity: 50,
      farmingActivities: [
        { type: 'planting', suitability: 'moderate' },
        { type: 'irrigation', suitability: 'excellent' }
      ]
    },
    {
      date: '2024-09-22',
      condition: 'partly-cloudy',
      maxTemp: 29,
      minTemp: 23,
      rainfall: 1.0,
      windSpeed: 14,
      humidity: 60,
      farmingActivities: [
        { type: 'fertilizing', suitability: 'good' },
        { type: 'pest-control', suitability: 'excellent' }
      ]
    },
    {
      date: '2024-09-23',
      condition: 'cloudy',
      maxTemp: 27,
      minTemp: 22,
      rainfall: 8.5,
      windSpeed: 16,
      humidity: 70,
      farmingActivities: [
        { type: 'soil-prep', suitability: 'good' },
        { type: 'harvesting', suitability: 'moderate' }
      ]
    }
  ];

  // Mock weather alerts
  const weatherAlerts = [
    {
      id: 1,
      type: 'rain',
      severity: 'high',
      title: 'Heavy Rainfall Alert',
      description: 'Heavy rainfall expected tomorrow (18th Sept) with 15-20mm precipitation. Strong winds up to 25 km/h.',
      action: 'Secure loose farm equipment, ensure proper drainage, and avoid field operations during peak rainfall hours (2 PM - 6 PM).',
      timestamp: new Date(Date.now() - 300000),
      validUntil: new Date(Date.now() + 86400000),
      details: `This weather system is moving from the southwest and will affect the entire Ranchi district. Farmers should:\n• Cover harvested crops\n• Check irrigation channels for blockages\n• Postpone spraying activities\n• Monitor livestock for shelter needs`
    }
  ];

  // Mock farming activity recommendations
  const farmingRecommendations = [
    {
      timeframe: 'today',
      activity: 'irrigation',
      title: 'Morning Irrigation Recommended',
      description: 'Current weather conditions are ideal for watering crops. Low wind speed and moderate temperature will minimize water loss through evaporation.',
      suitability: 'excellent',
      bestTime: '6:00 AM - 9:00 AM',
      duration: '2-3 hours',
      idealTemp: '25-30°C',
      reason: 'Low evaporation rate due to moderate temperature and humidity levels. Light wind will help with water distribution.',
      tools: ['Sprinkler system', 'Water pump', 'Hose pipes']
    },
    {
      timeframe: 'today',
      activity: 'fertilizing',
      title: 'Organic Fertilizer Application',
      description: 'Apply organic fertilizers to vegetable crops. Current humidity levels will help with nutrient absorption.',
      suitability: 'good',
      bestTime: '4:00 PM - 6:00 PM',
      duration: '1-2 hours',
      idealTemp: '20-28°C',
      reason: 'Moderate humidity and temperature create optimal conditions for nutrient uptake by plants.',
      tools: ['Fertilizer spreader', 'Protective gloves', 'Measuring tools']
    },
    {
      timeframe: 'week',
      activity: 'planting',
      title: 'Rice Seedling Transplantation',
      description: 'Excellent week for transplanting rice seedlings. Expected rainfall will provide natural irrigation.',
      suitability: 'excellent',
      bestTime: 'Early morning',
      duration: 'Full day activity',
      idealTemp: '22-28°C',
      reason: 'Upcoming rainfall will eliminate need for immediate irrigation and provide ideal growing conditions.',
      tools: ['Seedling trays', 'Transplanting tools', 'Measuring rope']
    },
    {
      timeframe: 'week',
      activity: 'pest-control',
      title: 'Preventive Pest Management',
      description: 'Apply preventive pest control measures before the rainy period to avoid pest proliferation.',
      suitability: 'good',
      bestTime: 'Evening hours',
      duration: '2-3 hours',
      idealTemp: '20-25°C',
      reason: 'Dry conditions before rain are ideal for pesticide application and effectiveness.',
      tools: ['Sprayer', 'Pesticides', 'Protective equipment']
    },
    {
      timeframe: 'month',
      activity: 'harvesting',
      title: 'Kharif Crop Harvesting',
      description: 'Plan harvesting of mature kharif crops like rice and sugarcane during dry periods this month.',
      suitability: 'good',
      bestTime: 'Mid-morning to afternoon',
      duration: 'Multiple days',
      idealTemp: '25-32°C',
      reason: 'Dry weather windows between rain spells provide optimal harvesting conditions.',
      tools: ['Harvesting tools', 'Storage containers', 'Drying equipment']
    }
  ];

  // Mock rainfall data
  const rainfallData = {
    monthly: forecastData,
    seasonal: []
  };

  useEffect(() => {
    // Simulate loading weather data
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleLocationChange = (newLocation) => {
    setCurrentLocation(newLocation);
    setIsLoading(true);
    
    // Simulate fetching new weather data for the location
    setTimeout(() => {
      setIsLoading(false);
    }, 1000);
  };

  const handleNavigateToRecommendations = () => {
    navigate('/crop-recommendations');
  };

  const handleNavigateToCultivation = () => {
    navigate('/cultivation-guide');
  };

  const handleNavigateToSoilAnalysis = () => {
    navigate('/soil-analysis-input');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <div className="text-center">
            <Icon name="CloudSun" size={48} className="text-primary mx-auto mb-4 animate-pulse" />
            <h2 className="text-xl font-heading font-semibold text-foreground mb-2">
              Loading Weather Data
            </h2>
            <p className="text-muted-foreground">
              Fetching latest weather information for {currentLocation?.name}...
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WeatherAlertBanner />
      <OfflineStatusIndicator />
      <VoiceNavigationAssistant />
      <QuickActionToolbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
              Weather Monitoring
            </h1>
            <p className="text-muted-foreground">
              Real-time weather data and farming guidance for {currentLocation?.name}
            </p>
          </div>
          
          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <Button
              variant="outline"
              onClick={handleNavigateToRecommendations}
              className="text-sm"
            >
              <Icon name="Sprout" size={16} className="mr-2" />
              Crop Guide
            </Button>
            <Button
              variant="outline"
              onClick={handleNavigateToCultivation}
              className="text-sm"
            >
              <Icon name="BookOpen" size={16} className="mr-2" />
              Cultivation
            </Button>
            <Button
              variant="default"
              onClick={handleNavigateToSoilAnalysis}
              className="text-sm"
            >
              <Icon name="TestTube" size={16} className="mr-2" />
              Soil Analysis
            </Button>
          </div>
        </div>

        {/* Location Selector */}
        <LocationSelector 
          currentLocation={currentLocation}
          onLocationChange={handleLocationChange}
        />

        {/* Current Weather */}
        <CurrentWeatherCard 
          currentWeather={currentWeather}
          location={currentLocation}
        />

        {/* Weather Alerts */}
        <WeatherAlertsPanel alerts={weatherAlerts} />

        {/* Two Column Layout for Desktop */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-6">
            {/* 7-Day Forecast */}
            <WeatherForecastCard forecast={forecastData} />

            {/* Rainfall Tracking */}
            <RainfallTrackingChart rainfallData={rainfallData} />
          </div>

          {/* Sidebar */}
          <div className="xl:col-span-1">
            {/* Farming Activity Recommendations */}
            <FarmingActivityRecommendations 
              recommendations={farmingRecommendations}
              currentWeather={currentWeather}
            />
          </div>
        </div>

        {/* Emergency Information */}
        <div className="mt-8 bg-red-50 border border-red-200 rounded-agricultural p-6">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
              <Icon name="AlertTriangle" size={24} className="text-red-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-heading font-semibold text-red-800 mb-2">
                Emergency Weather Support
              </h3>
              <p className="text-red-700 mb-4">
                For severe weather emergencies affecting your crops or livestock, contact our 24/7 agricultural emergency helpline.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="outline"
                  onClick={() => window.open('tel:+918001234567')}
                  className="text-red-600 border-red-300 hover:bg-red-100"
                >
                  <Icon name="Phone" size={16} className="mr-2" />
                  Call Emergency Helpline
                </Button>
                <Button
                  variant="ghost"
                  onClick={() => window.open('sms:+918001234567')}
                  className="text-red-600 hover:bg-red-100"
                >
                  <Icon name="MessageSquare" size={16} className="mr-2" />
                  Send SMS Alert
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default WeatherMonitoring;