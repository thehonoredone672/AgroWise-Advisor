import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import WeatherAlertBanner from '../../components/ui/WeatherAlertBanner';
import OfflineStatusIndicator from '../../components/ui/OfflineStatusIndicator';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';
import VoiceNavigationAssistant from '../../components/ui/VoiceNavigationAssistant';
import WeatherCard from './components/WeatherCard';
import CropRecommendationCard from './components/CropRecommendationCard';
import FarmingCalendar from './components/FarmingCalendar';
import QuickActionsGrid from './components/QuickActionsGrid';
import VoiceChatbot from './components/VoiceChatbot';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('hi');
  const [userName, setUserName] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Mock user data
  const mockUserData = {
    name: 'राम कुमार',
    location: 'रांची, झारखंड',
    farmSize: '2.5 एकड़',
    primaryCrop: 'धान',
    experience: '15 साल'
  };

  useEffect(() => {
    // Check for saved language preference
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'hi';
    setCurrentLanguage(savedLanguage);

    // Simulate user data loading
    const timer = setTimeout(() => {
      setUserName(mockUserData?.name);
      setIsLoading(false);
    }, 1000);

    // Update current time every minute
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => {
      clearTimeout(timer);
      clearInterval(timeInterval);
    };
  }, []);

  const getGreeting = () => {
    const hour = currentTime?.getHours();
    if (hour < 12) return 'सुप्रभात';
    if (hour < 17) return 'नमस्कार';
    return 'शुभ संध्या';
  };

  const handleWeatherDetails = () => {
    navigate('/weather-monitoring');
  };

  const handleViewAllRecommendations = () => {
    navigate('/crop-recommendations');
  };

  const handleViewCalendar = () => {
    navigate('/cultivation-guide');
  };

  const handleVoiceAnnouncement = () => {
    if ('speechSynthesis' in window) {
      const announcement = `${getGreeting()} ${userName}। आज का तापमान 28 डिग्री है। धान की रोपाई के लिए अच्छा समय है। आज सिंचाई करना न भूलें।`;
      const utterance = new SpeechSynthesisUtterance(announcement);
      utterance.lang = 'hi-IN';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="h-20 bg-muted rounded-agricultural"></div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="h-96 bg-muted rounded-agricultural"></div>
              <div className="h-96 bg-muted rounded-agricultural"></div>
              <div className="h-96 bg-muted rounded-agricultural"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>डैशबोर्ड - AgriCrop Advisor</title>
        <meta name="description" content="किसानों के लिए स्मार्ट कृषि डैशबोर्ड - फसल सुझाव, मौसम अपडेट और खेती की जानकारी" />
        <meta name="keywords" content="कृषि डैशबोर्ड, फसल सुझाव, मौसम, खेती, झारखंड" />
      </Helmet>
      {/* Header */}
      <Header />
      {/* Weather Alert Banner */}
      <WeatherAlertBanner />
      {/* Offline Status Indicator */}
      <OfflineStatusIndicator />
      {/* Main Content */}
      <main className="container mx-auto px-4 py-6 space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-agricultural shadow-agricultural-lg overflow-hidden">
          <div className="p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h1 className="text-2xl sm:text-3xl font-heading font-bold mb-2">
                  {getGreeting()}, {userName}!
                </h1>
                <p className="text-green-100 mb-4">
                  आज {currentTime?.toLocaleDateString('hi-IN', { 
                    weekday: 'long', 
                    year: 'numeric', 
                    month: 'long', 
                    day: 'numeric' 
                  })}
                </p>
                <div className="flex items-center space-x-4 text-sm text-green-100">
                  <div className="flex items-center space-x-1">
                    <Icon name="MapPin" size={14} />
                    <span>{mockUserData?.location}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Icon name="Wheat" size={14} />
                    <span>{mockUserData?.farmSize}</span>
                  </div>
                </div>
              </div>
              
              {/* Voice Announcement Button */}
              <div className="hidden sm:block">
                <Button
                  variant="secondary"
                  onClick={handleVoiceAnnouncement}
                  iconName="Volume2"
                  iconPosition="left"
                  className="bg-white/20 text-white border-white/30 hover:bg-white/30"
                >
                  आज की जानकारी सुनें
                </Button>
              </div>
            </div>
          </div>
          
          {/* Quick Stats */}
          <div className="bg-white/10 px-6 sm:px-8 py-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold">28°C</p>
                <p className="text-xs text-green-100">आज का तापमान</p>
              </div>
              <div>
                <p className="text-2xl font-bold">3</p>
                <p className="text-xs text-green-100">आज के कार्य</p>
              </div>
              <div>
                <p className="text-2xl font-bold">92%</p>
                <p className="text-xs text-green-100">AI सुझाव स्कोर</p>
              </div>
              <div>
                <p className="text-2xl font-bold">₹2.2K</p>
                <p className="text-xs text-green-100">धान का भाव</p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Weather */}
          <div className="lg:col-span-1">
            <WeatherCard onViewDetails={handleWeatherDetails} />
          </div>

          {/* Middle Column - Crop Recommendations */}
          <div className="lg:col-span-1">
            <CropRecommendationCard onViewAll={handleViewAllRecommendations} />
          </div>

          {/* Right Column - Farming Calendar */}
          <div className="lg:col-span-1">
            <FarmingCalendar onViewCalendar={handleViewCalendar} />
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="mt-8">
          <QuickActionsGrid />
        </div>

        {/* Emergency Information */}
        <div className="bg-card border border-border rounded-agricultural shadow-agricultural p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center">
                <Icon name="Phone" size={20} color="var(--color-error)" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">आपातकालीन सहायता</h3>
                <p className="text-sm text-muted-foreground">कृषि विशेषज्ञों से तुरंत संपर्क करें</p>
              </div>
            </div>
            <Button
              variant="outline"
              onClick={() => window.open('tel:+911234567890')}
              iconName="Phone"
              iconPosition="left"
              className="text-error border-error hover:bg-error/10"
            >
              कॉल करें
            </Button>
          </div>
        </div>

        {/* Footer Information */}
        <div className="text-center py-6 border-t border-border">
          <p className="text-sm text-muted-foreground mb-2">
            झारखंड सरकार कृषि विभाग के सहयोग से
          </p>
          <p className="text-xs text-muted-foreground">
            © {new Date()?.getFullYear()} AgriCrop Advisor. सभी अधिकार सुरक्षित।
          </p>
        </div>
      </main>
      {/* Floating Components */}
      <QuickActionToolbar />
      <VoiceNavigationAssistant />
      <VoiceChatbot />
    </div>
  );
};

export default Dashboard;