import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import Header from '../../components/ui/Header';
import VoiceNavigationAssistant from '../../components/ui/VoiceNavigationAssistant';
import WeatherAlertBanner from '../../components/ui/WeatherAlertBanner';
import OfflineStatusIndicator from '../../components/ui/OfflineStatusIndicator';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';

// Import page components
import CropCard from './components/CropCard';
import EnvironmentalFactors from './components/EnvironmentalFactors';
import SeasonalCalendar from './components/SeasonalCalendar';
import CropComparison from './components/CropComparison';
import VoiceGuidance from './components/VoiceGuidance';

const CropRecommendations = () => {
  const navigate = useNavigate();
  const [selectedCrops, setSelectedCrops] = useState([]);
  const [comparisonCrops, setComparisonCrops] = useState([]);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState('hindi');
  const [activeTab, setActiveTab] = useState('recommendations');

  // Environmental factors state
  const [environmentalFactors, setEnvironmentalFactors] = useState({
    soilPH: 6.5,
    temperature: 28,
    rainfall: 1200,
    soilType: 'loamy',
    farmSize: 'medium',
    irrigation: 'rain-fed',
    budget: 50000,
    district: 'रांची',
    block: 'कांके'
  });

  // Mock crop recommendations data
  const mockCrops = [
    {
      id: 1,
      name: 'धान (Rice)',
      localName: 'चावल',
      image: 'https://images.pexels.com/photos/2589457/pexels-photo-2589457.jpeg?auto=compress&cs=tinysrgb&w=800',
      expectedYield: '25 क्विंटल/एकड़',
      investment: 45000,
      currentPrice: 2200,
      priceChange: 5.2,
      profitability: 'high',
      confidenceScore: 5,
      isRecommended: true,
      plantingSeasons: ['खरीफ', 'जून-जुलाई'],
      suitability: {
        temperature: 95,
        rainfall: 90,
        soil: 85
      }
    },
    {
      id: 2,
      name: 'मक्का (Maize)',
      localName: 'भुट्टा',
      image: 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg?auto=compress&cs=tinysrgb&w=800',
      expectedYield: '30 क्विंटल/एकड़',
      investment: 35000,
      currentPrice: 1800,
      priceChange: 2.1,
      profitability: 'high',
      confidenceScore: 4,
      isRecommended: true,
      plantingSeasons: ['खरीफ', 'जायद'],
      suitability: {
        temperature: 88,
        rainfall: 75,
        soil: 90
      }
    },
    {
      id: 3,
      name: 'गेहूं (Wheat)',
      localName: 'गेहूं',
      image: 'https://images.pexels.com/photos/326082/pexels-photo-326082.jpeg?auto=compress&cs=tinysrgb&w=800',
      expectedYield: '22 क्विंटल/एकड़',
      investment: 40000,
      currentPrice: 2100,
      priceChange: -1.5,
      profitability: 'medium',
      confidenceScore: 3,
      isRecommended: false,
      plantingSeasons: ['रबी', 'नवंबर-दिसंबर'],
      suitability: {
        temperature: 70,
        rainfall: 60,
        soil: 80
      }
    },
    {
      id: 4,
      name: 'अरहर (Pigeon Pea)',
      localName: 'तुअर दाल',
      image: 'https://images.pexels.com/photos/4750270/pexels-photo-4750270.jpeg?auto=compress&cs=tinysrgb&w=800',
      expectedYield: '12 क्विंटल/एकड़',
      investment: 25000,
      currentPrice: 6500,
      priceChange: 8.3,
      profitability: 'high',
      confidenceScore: 4,
      isRecommended: true,
      plantingSeasons: ['खरीफ', 'जून-जुलाई'],
      suitability: {
        temperature: 85,
        rainfall: 80,
        soil: 75
      }
    },
    {
      id: 5,
      name: 'सोयाबीन (Soybean)',
      localName: 'भटमास',
      image: 'https://images.pexels.com/photos/6937/soybean-plant-agriculture-farm.jpg?auto=compress&cs=tinysrgb&w=800',
      expectedYield: '18 क्विंटल/एकड़',
      investment: 30000,
      currentPrice: 4200,
      priceChange: 3.7,
      profitability: 'medium',
      confidenceScore: 4,
      isRecommended: false,
      plantingSeasons: ['खरीफ', 'जून-जुलाई'],
      suitability: {
        temperature: 82,
        rainfall: 85,
        soil: 78
      }
    },
    {
      id: 6,
      name: 'कपास (Cotton)',
      localName: 'रुई',
      image: 'https://images.pexels.com/photos/6129507/pexels-photo-6129507.jpeg?auto=compress&cs=tinysrgb&w=800',
      expectedYield: '8 क्विंटल/एकड़',
      investment: 55000,
      currentPrice: 5800,
      priceChange: -2.1,
      profitability: 'low',
      confidenceScore: 2,
      isRecommended: false,
      plantingSeasons: ['खरीफ', 'मई-जून'],
      suitability: {
        temperature: 65,
        rainfall: 70,
        soil: 60
      }
    }
  ];

  const [crops, setCrops] = useState(mockCrops);
  const [filteredCrops, setFilteredCrops] = useState(mockCrops);

  // Load language preference
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage') || 'hindi';
    setCurrentLanguage(savedLanguage);
  }, []);

  // Filter crops based on environmental factors
  useEffect(() => {
    const filtered = crops?.filter(crop => {
      // Simple filtering logic based on environmental factors
      const tempSuitability = crop?.suitability?.temperature >= 70;
      const rainfallSuitability = crop?.suitability?.rainfall >= 70;
      const soilSuitability = crop?.suitability?.soil >= 70;
      
      return tempSuitability && rainfallSuitability && soilSuitability;
    });
    
    setFilteredCrops(filtered?.length > 0 ? filtered : crops);
  }, [environmentalFactors, crops]);

  const handleFactorChange = (field, value) => {
    setEnvironmentalFactors(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleAnalyze = () => {
    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      // Update crop recommendations based on factors
      const updatedCrops = crops?.map(crop => ({
        ...crop,
        confidenceScore: Math.max(1, Math.min(5, crop?.confidenceScore + (Math.random() - 0.5))),
        isRecommended: Math.random() > 0.4
      }));
      
      setCrops(updatedCrops);
      setIsAnalyzing(false);
    }, 2000);
  };

  const handleSelectCrop = (crop) => {
    setSelectedCrops(prev => {
      const isSelected = prev?.find(c => c?.id === crop?.id);
      if (isSelected) {
        return prev?.filter(c => c?.id !== crop?.id);
      } else {
        return [...prev, crop];
      }
    });
  };

  const handleCompareCrop = (crop) => {
    setComparisonCrops(prev => {
      const isComparing = prev?.find(c => c?.id === crop?.id);
      if (isComparing) {
        return prev?.filter(c => c?.id !== crop?.id);
      } else if (prev?.length < 3) {
        return [...prev, crop];
      } else {
        // Replace oldest comparison
        return [prev?.[1], prev?.[2], crop];
      }
    });
  };

  const handleRemoveFromComparison = (crop) => {
    setComparisonCrops(prev => prev?.filter(c => c?.id !== crop?.id));
  };

  const handleClearComparison = () => {
    setComparisonCrops([]);
  };

  const handleSaveRecommendations = () => {
    // Save to localStorage or send to backend
    localStorage.setItem('savedCropRecommendations', JSON.stringify(selectedCrops));
    alert('सुझाव सेव हो गए!');
  };

  const handleSetReminders = () => {
    navigate('/cultivation-guide');
  };

  const tabs = [
    { id: 'recommendations', label: 'सुझाव', icon: 'Lightbulb' },
    { id: 'comparison', label: 'तुलना', icon: 'BarChart3' },
    { id: 'calendar', label: 'कैलेंडर', icon: 'Calendar' },
    { id: 'factors', label: 'कारक', icon: 'Settings' }
  ];

  const voiceContent = `आपके खेत के लिए AI की सिफारिश के अनुसार धान और मक्का सबसे अच्छी फसलें हैं। धान में 25 क्विंटल प्रति एकड़ उत्पादन और 45 हजार रुपए निवेश की जरूरत है। मक्का में 30 क्विंटल उत्पादन और 35 हजार रुपए निवेश होगा। दोनों फसलों में अच्छा मुनाफा है।`;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WeatherAlertBanner />
      <OfflineStatusIndicator />
      <VoiceNavigationAssistant />
      <QuickActionToolbar />
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-primary rounded-agricultural flex items-center justify-center">
              <Icon name="Sprout" size={24} color="white" />
            </div>
            <div>
              <h1 className="text-3xl font-heading font-bold text-foreground">
                फसल सुझाव
              </h1>
              <p className="text-muted-foreground">
                AI की मदद से सबसे अच्छी फसल चुनें
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            <div className="bg-card border rounded-agricultural p-4 text-center">
              <Icon name="Target" size={24} className="mx-auto mb-2 text-success" />
              <p className="text-2xl font-bold text-foreground">{filteredCrops?.length}</p>
              <p className="text-sm text-muted-foreground">उपयुक्त फसलें</p>
            </div>
            <div className="bg-card border rounded-agricultural p-4 text-center">
              <Icon name="CheckCircle" size={24} className="mx-auto mb-2 text-primary" />
              <p className="text-2xl font-bold text-foreground">{selectedCrops?.length}</p>
              <p className="text-sm text-muted-foreground">चुनी गई फसलें</p>
            </div>
            <div className="bg-card border rounded-agricultural p-4 text-center">
              <Icon name="BarChart3" size={24} className="mx-auto mb-2 text-accent" />
              <p className="text-2xl font-bold text-foreground">{comparisonCrops?.length}</p>
              <p className="text-sm text-muted-foreground">तुलना में</p>
            </div>
            <div className="bg-card border rounded-agricultural p-4 text-center">
              <Icon name="TrendingUp" size={24} className="mx-auto mb-2 text-warning" />
              <p className="text-2xl font-bold text-foreground">
                {filteredCrops?.filter(c => c?.profitability === 'high')?.length}
              </p>
              <p className="text-sm text-muted-foreground">लाभदायक</p>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex overflow-x-auto scrollbar-hide space-x-1 bg-muted p-1 rounded-agricultural">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-agricultural-sm text-sm font-medium transition-agricultural whitespace-nowrap ${
                  activeTab === tab?.id
                    ? 'bg-background text-foreground shadow-agricultural-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'recommendations' && (
            <>
              {/* Voice Guidance */}
              <VoiceGuidance
                content={voiceContent}
                isActive={isVoiceActive}
                onToggle={() => setIsVoiceActive(!isVoiceActive)}
              />

              {/* Crop Recommendations Grid */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-heading font-semibold text-foreground">
                    AI सुझाव ({filteredCrops?.length})
                  </h2>
                  <div className="flex space-x-2">
                    <Button
                      variant="outline"
                      onClick={handleSaveRecommendations}
                      disabled={selectedCrops?.length === 0}
                      iconName="Save"
                      iconPosition="left"
                      iconSize={16}
                    >
                      सेव करें
                    </Button>
                    <Button
                      variant="default"
                      onClick={handleSetReminders}
                      disabled={selectedCrops?.length === 0}
                      iconName="Bell"
                      iconPosition="left"
                      iconSize={16}
                    >
                      रिमाइंडर सेट करें
                    </Button>
                  </div>
                </div>

                {isAnalyzing ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-lg font-medium text-foreground">AI विश्लेषण हो रहा है...</p>
                    <p className="text-sm text-muted-foreground">कृपया प्रतीक्षा करें</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCrops?.map((crop) => (
                      <CropCard
                        key={crop?.id}
                        crop={crop}
                        onSelect={handleSelectCrop}
                        onCompare={handleCompareCrop}
                        isSelected={selectedCrops?.some(c => c?.id === crop?.id)}
                        isComparing={comparisonCrops?.some(c => c?.id === crop?.id)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'comparison' && (
            <CropComparison
              comparisonCrops={comparisonCrops}
              onRemoveFromComparison={handleRemoveFromComparison}
              onClearComparison={handleClearComparison}
            />
          )}

          {activeTab === 'calendar' && (
            <SeasonalCalendar
              selectedCrops={selectedCrops}
              currentMonth={new Date()?.getMonth()}
            />
          )}

          {activeTab === 'factors' && (
            <EnvironmentalFactors
              factors={environmentalFactors}
              onFactorChange={handleFactorChange}
              onAnalyze={handleAnalyze}
            />
          )}
        </div>

        {/* Quick Actions */}
        <div className="mt-12 bg-card border rounded-agricultural p-6">
          <h3 className="font-heading font-semibold text-lg text-foreground mb-4">
            अगले कदम
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <Button
              variant="outline"
              onClick={() => navigate('/cultivation-guide')}
              className="h-auto p-4 flex flex-col items-center space-y-2"
            >
              <Icon name="BookOpen" size={24} className="text-primary" />
              <span className="font-medium">खेती गाइड</span>
              <span className="text-xs text-muted-foreground text-center">
                विस्तृत जानकारी
              </span>
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/weather-monitoring')}
              className="h-auto p-4 flex flex-col items-center space-y-2"
            >
              <Icon name="CloudSun" size={24} className="text-warning" />
              <span className="font-medium">मौसम देखें</span>
              <span className="text-xs text-muted-foreground text-center">
                आज का मौसम
              </span>
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate('/soil-analysis-input')}
              className="h-auto p-4 flex flex-col items-center space-y-2"
            >
              <Icon name="TestTube" size={24} className="text-accent" />
              <span className="font-medium">मिट्टी जांच</span>
              <span className="text-xs text-muted-foreground text-center">
                मिट्टी की जांच
              </span>
            </Button>
            <Button
              variant="outline"
              onClick={() => window.open('tel:+911234567890')}
              className="h-auto p-4 flex flex-col items-center space-y-2"
            >
              <Icon name="Phone" size={24} className="text-success" />
              <span className="font-medium">सहायता</span>
              <span className="text-xs text-muted-foreground text-center">
                विशेषज्ञ से बात करें
              </span>
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CropRecommendations;