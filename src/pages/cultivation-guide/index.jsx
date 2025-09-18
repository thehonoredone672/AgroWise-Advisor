import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CropSelector from './components/CropSelector';
import ProgressTimeline from './components/ProgressTimeline';
import CultivationPhaseCard from './components/CultivationPhaseCard';
import ResourceCalculator from './components/ResourceCalculator';
import WeatherIntegration from './components/WeatherIntegration';
import EmergencyContacts from './components/EmergencyContacts';

const CultivationGuide = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [currentPhase, setCurrentPhase] = useState('land-preparation');
  const [completedPhases, setCompletedPhases] = useState([]);
  const [expandedPhases, setExpandedPhases] = useState(['land-preparation']);
  const [activeTab, setActiveTab] = useState('guide');
  const [farmSize, setFarmSize] = useState(1);

  // Available crops for cultivation guide
  const availableCrops = [
    {
      id: 'wheat',
      name: 'गेहूं',
      season: 'रबी',
      duration: '120-150 दिन',
      difficulty: 'आसान',
      image: 'https://images.pexels.com/photos/326082/pexels-photo-326082.jpeg'
    },
    {
      id: 'rice',
      name: 'धान',
      season: 'खरीफ',
      duration: '90-120 दिन',
      difficulty: 'मध्यम',
      image: 'https://images.pexels.com/photos/1598073/pexels-photo-1598073.jpeg'
    },
    {
      id: 'maize',
      name: 'मक्का',
      season: 'खरीफ/रबी',
      duration: '80-110 दिन',
      difficulty: 'आसान',
      image: 'https://images.pexels.com/photos/547263/pexels-photo-547263.jpeg'
    },
    {
      id: 'sugarcane',
      name: 'गन्ना',
      season: 'वार्षिक',
      duration: '10-12 महीने',
      difficulty: 'कठिन',
      image: 'https://images.pexels.com/photos/8518706/pexels-photo-8518706.jpeg'
    },
    {
      id: 'potato',
      name: 'आलू',
      season: 'रबी',
      duration: '70-90 दिन',
      difficulty: 'मध्यम',
      image: 'https://images.pexels.com/photos/144248/potatoes-vegetables-erdfrucht-bio-144248.jpeg'
    },
    {
      id: 'tomato',
      name: 'टमाटर',
      season: 'खरीफ/रबी',
      duration: '60-80 दिन',
      difficulty: 'मध्यम',
      image: 'https://images.pexels.com/photos/1327838/pexels-photo-1327838.jpeg'
    }
  ];

  // Cultivation phases with detailed information
  const cultivationPhases = [
    {
      id: 'land-preparation',
      title: 'भूमि तैयारी',
      duration: '7-10 दिन',
      icon: 'Tractor',
      description: `खेत की तैयारी फसल की सफलता की पहली और सबसे महत्वपूर्ण चरण है। \nसही तरीके से तैयार की गई भूमि बेहतर उत्पादन देती है।`,
      image: 'https://images.pexels.com/photos/1595104/pexels-photo-1595104.jpeg',
      keyPoints: [
        'खेत की गहरी जुताई करें',
        'खरपतवार और पुराने अवशेष हटाएं',
        'मिट्टी को भुरभुरा बनाएं',
        'जल निकासी की व्यवस्था करें'
      ],
      activities: [
        {
          id: 'plowing',
          title: 'जुताई',
          description: 'ट्रैक्टर या बैल से खेत की गहरी जुताई करें',
          timing: 'सुबह या शाम के समय',
          quantity: '2-3 बार जुताई',
          cost: '1500',
          weather: 'सूखा मौसम',
          priority: 'high'
        },
        {
          id: 'leveling',
          title: 'समतलीकरण',
          description: 'खेत को समतल करके पानी का बहाव ठीक करें',
          timing: 'जुताई के बाद',
          quantity: '1 बार',
          cost: '800',
          weather: 'सामान्य',
          priority: 'high'
        },
        {
          id: 'organic-matter',
          title: 'जैविक खाद',
          description: 'गोबर की खाद या कंपोस्ट मिलाएं',
          timing: 'बुआई से 15 दिन पहले',
          quantity: '10-15 टन प्रति एकड़',
          cost: '3000',
          weather: 'सामान्य',
          priority: 'medium'
        }
      ],
      isExpanded: false,
      progress: 0
    },
    {
      id: 'sowing',
      title: 'बुआई',
      duration: '2-3 दिन',
      icon: 'Sprout',
      description: `बीज बोना एक महत्वपूर्ण प्रक्रिया है जिसमें सही समय, गहराई और दूरी का ध्यान रखना आवश्यक है। \nगुणवत्तापूर्ण बीज का चयन करें।`,
      image: 'https://images.pexels.com/photos/1072824/pexels-photo-1072824.jpeg',
      keyPoints: [
        'प्रमाणित बीज का उपयोग करें',
        'बीज उपचार जरूर करें',
        'सही गहराई पर बोएं',
        'उचित दूरी बनाए रखें'
      ],
      activities: [
        {
          id: 'seed-treatment',
          title: 'बीज उपचार',
          description: 'बीज को कवकनाशी से उपचारित करें',
          timing: 'बुआई से 1 दिन पहले',
          quantity: '2-3 ग्राम प्रति किलो बीज',
          cost: '200',
          weather: 'सामान्य',
          priority: 'high'
        },
        {
          id: 'sowing-process',
          title: 'बीज बुआई',
          description: 'सीड ड्रिल या हाथ से बीज बोएं',
          timing: 'सुबह या शाम',
          quantity: 'फसल के अनुसार',
          cost: '1000',
          weather: 'नम मिट्टी',
          priority: 'high'
        },
        {
          id: 'covering',
          title: 'मिट्टी से ढकना',
          description: 'बीज को हल्की मिट्टी से ढक दें',
          timing: 'बुआई के तुरंत बाद',
          quantity: '1-2 सेमी गहराई',
          cost: '300',
          weather: 'सामान्य',
          priority: 'medium'
        }
      ],
      isExpanded: false,
      progress: 0
    },
    {
      id: 'irrigation',
      title: 'सिंचाई',
      duration: 'नियमित',
      icon: 'Droplets',
      description: `पानी फसल की जीवनदायिनी है। सही समय पर उचित मात्रा में पानी देना फसल की वृद्धि के लिए आवश्यक है। \nमिट्टी की नमी की जांच करते रहें।`,
      image: 'https://images.pexels.com/photos/1595108/pexels-photo-1595108.jpeg',
      keyPoints: [
        'मिट्टी की नमी की जांच करें',
        'सुबह या शाम को पानी दें',
        'जल भराव से बचें',
        'ड्रिप सिंचाई का उपयोग करें'
      ],
      activities: [
        {
          id: 'first-irrigation',
          title: 'पहली सिंचाई',
          description: 'बुआई के 3-4 दिन बाद हल्की सिंचाई करें',
          timing: 'शाम के समय',
          quantity: '2-3 इंच पानी',
          cost: '500',
          weather: 'सूखा मौसम',
          priority: 'high'
        },
        {
          id: 'regular-irrigation',
          title: 'नियमित सिंचाई',
          description: 'फसल की आवश्यकता के अनुसार पानी दें',
          timing: '7-10 दिन के अंतराल पर',
          quantity: '4-5 इंच पानी',
          cost: '800',
          weather: 'मिट्टी सूखने पर',
          priority: 'high'
        },
        {
          id: 'critical-irrigation',
          title: 'महत्वपूर्ण अवस्था सिंचाई',
          description: 'फूल आने और दाना भरने के समय अधिक पानी दें',
          timing: 'फसल की अवस्था के अनुसार',
          quantity: '5-6 इंच पानी',
          cost: '1000',
          weather: 'गर्म मौसम',
          priority: 'high'
        }
      ],
      isExpanded: false,
      progress: 0
    },
    {
      id: 'fertilization',
      title: 'उर्वरक प्रबंधन',
      duration: '3-4 बार',
      icon: 'Beaker',
      description: `संतुलित पोषण फसल की अच्छी वृद्धि के लिए आवश्यक है। \nमिट्टी परीक्षण के आधार पर उर्वरक का प्रयोग करें।`,
      image: 'https://images.pexels.com/photos/1595105/pexels-photo-1595105.jpeg',
      keyPoints: [
        'मिट्टी परीक्षण कराएं',
        'संतुलित उर्वरक का प्रयोग करें',
        'जैविक खाद को प्राथमिकता दें',
        'सही समय पर उर्वरक दें'
      ],
      activities: [
        {
          id: 'basal-fertilizer',
          title: 'आधारभूत उर्वरक',
          description: 'बुआई के समय DAP और पोटाश दें',
          timing: 'बुआई के समय',
          quantity: '50 किलो DAP + 25 किलो MOP',
          cost: '2500',
          weather: 'सामान्य',
          priority: 'high'
        },
        {
          id: 'top-dressing',
          title: 'टॉप ड्रेसिंग',
          description: '20-25 दिन बाद यूरिया का छिड़काव करें',
          timing: '20-25 दिन बाद',
          quantity: '25 किलो यूरिया',
          cost: '800',
          weather: 'नम मिट्टी',
          priority: 'high'
        },
        {
          id: 'foliar-spray',
          title: 'पत्तियों पर छिड़काव',
          description: 'माइक्रो न्यूट्रिएंट्स का छिड़काव करें',
          timing: 'फूल आने के समय',
          quantity: '2-3 ग्राम प्रति लीटर',
          cost: '400',
          weather: 'शाम का समय',
          priority: 'medium'
        }
      ],
      isExpanded: false,
      progress: 0
    },
    {
      id: 'pest-management',
      title: 'कीट प्रबंधन',
      duration: 'आवश्यकतानुसार',
      icon: 'Shield',
      description: `कीट और रोग नियंत्रण फसल सुरक्षा के लिए महत्वपूर्ण है। \nएकीकृत कीट प्रबंधन का उपयोग करें।`,
      image: 'https://images.pexels.com/photos/1595107/pexels-photo-1595107.jpeg',
      keyPoints: [
        'नियमित निरीक्षण करें',
        'जैविक नियंत्रण को प्राथमिकता दें',
        'रसायनों का सीमित उपयोग करें',
        'प्रतिरोधी किस्मों का चयन करें'
      ],
      activities: [
        {
          id: 'monitoring',
          title: 'निरीक्षण',
          description: 'नियमित रूप से फसल की जांच करें',
          timing: 'सप्ताह में 2-3 बार',
          quantity: 'पूरे खेत का निरीक्षण',
          cost: '0',
          weather: 'सुबह का समय',
          priority: 'high'
        },
        {
          id: 'biological-control',
          title: 'जैविक नियंत्रण',
          description: 'नीम का तेल या जैविक कीटनाशक का प्रयोग करें',
          timing: 'कीट दिखने पर',
          quantity: '5-10 मिली प्रति लीटर',
          cost: '300',
          weather: 'शाम का समय',
          priority: 'medium'
        },
        {
          id: 'chemical-control',
          title: 'रासायनिक नियंत्रण',
          description: 'आवश्यक होने पर ही रसायन का प्रयोग करें',
          timing: 'गंभीर संक्रमण पर',
          quantity: 'लेबल के अनुसार',
          cost: '800',
          weather: 'हवा रहित समय',
          priority: 'low'
        }
      ],
      isExpanded: false,
      progress: 0
    },
    {
      id: 'harvesting',
      title: 'कटाई',
      duration: '5-7 दिन',
      icon: 'Scissors',
      description: `सही समय पर कटाई करना उत्पादन की गुणवत्ता और मात्रा के लिए महत्वपूर्ण है। \nफसल की परिपक्वता की पहचान करना आवश्यक है।`,
      image: 'https://images.pexels.com/photos/1595109/pexels-photo-1595109.jpeg',
      keyPoints: [
        'फसल की परिपक्वता की जांच करें',
        'मौसम का ध्यान रखें',
        'सही उपकरण का उपयोग करें',
        'तुरंत भंडारण की व्यवस्था करें'
      ],
      activities: [
        {
          id: 'maturity-check',
          title: 'परिपक्वता जांच',
          description: 'फसल की परिपक्वता की जांच करें',
          timing: 'कटाई से 5-7 दिन पहले',
          quantity: 'नमूना जांच',
          cost: '0',
          weather: 'सामान्य',
          priority: 'high'
        },
        {
          id: 'harvesting-process',
          title: 'कटाई प्रक्रिया',
          description: 'हार्वेस्टर या हंसिया से फसल काटें',
          timing: 'सुबह का समय',
          quantity: 'पूरी फसल',
          cost: '3000',
          weather: 'सूखा मौसम',
          priority: 'high'
        },
        {
          id: 'post-harvest',
          title: 'कटाई के बाद',
          description: 'सफाई, सुखाना और भंडारण करें',
          timing: 'कटाई के तुरंत बाद',
          quantity: 'पूरा उत्पादन',
          cost: '1500',
          weather: 'धूप वाला दिन',
          priority: 'high'
        }
      ],
      isExpanded: false,
      progress: 0
    }
  ];

  const [phases, setPhases] = useState(cultivationPhases);

  // Get crop from navigation state or URL params
  useEffect(() => {
    const cropFromState = location?.state?.selectedCrop;
    const cropIdFromUrl = new URLSearchParams(location.search)?.get('crop');
    
    if (cropFromState) {
      setSelectedCrop(cropFromState);
    } else if (cropIdFromUrl) {
      const crop = availableCrops?.find(c => c?.id === cropIdFromUrl);
      if (crop) setSelectedCrop(crop);
    }
  }, [location]);

  const handleCropSelect = (crop) => {
    setSelectedCrop(crop);
    // Reset progress when changing crops
    setCompletedPhases([]);
    setCurrentPhase('land-preparation');
    setExpandedPhases(['land-preparation']);
  };

  const handleToggleExpand = (phaseId) => {
    setExpandedPhases(prev => {
      const updated = phases?.map(phase => ({
        ...phase,
        isExpanded: phase?.id === phaseId ? !phase?.isExpanded : phase?.isExpanded
      }));
      setPhases(updated);
      
      return prev?.includes(phaseId) 
        ? prev?.filter(id => id !== phaseId)
        : [...prev, phaseId];
    });
  };

  const handleMarkComplete = (phaseId) => {
    if (!completedPhases?.includes(phaseId)) {
      setCompletedPhases(prev => [...prev, phaseId]);
      
      // Move to next phase
      const currentIndex = phases?.findIndex(p => p?.id === phaseId);
      if (currentIndex < phases?.length - 1) {
        setCurrentPhase(phases?.[currentIndex + 1]?.id);
        setExpandedPhases(prev => [...prev, phases?.[currentIndex + 1]?.id]);
      }
    }
  };

  const handleWeatherAlert = (recommendation) => {
    // Handle weather-based recommendations
    alert(`रिमाइंडर सेट किया गया: ${recommendation?.activity} - ${recommendation?.timing}`);
  };

  const handleVoiceGuidance = () => {
    if ('speechSynthesis' in window && selectedCrop) {
      const text = `${selectedCrop?.name} की खेती गाइड। वर्तमान चरण: ${phases?.find(p => p?.id === currentPhase)?.title}`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'hi-IN';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const tabs = [
    { id: 'guide', label: 'खेती गाइड', icon: 'BookOpen' },
    { id: 'calculator', label: 'लागत कैलकुलेटर', icon: 'Calculator' },
    { id: 'weather', label: 'मौसम', icon: 'CloudSun' },
    { id: 'emergency', label: 'आपातकाल', icon: 'Phone' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border shadow-agricultural-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="p-2"
              >
                <Icon name="ArrowLeft" size={20} />
              </Button>
              <div>
                <h1 className="text-2xl font-heading font-bold text-foreground">
                  खेती गाइड
                </h1>
                <p className="text-sm text-muted-foreground">
                  चरणबद्ध खेती की जानकारी और मार्गदर्शन
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleVoiceGuidance}
                className="hidden sm:flex"
              >
                <Icon name="Volume2" size={16} className="mr-2" />
                आवाज़ में सुनें
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/dashboard')}
              >
                <Icon name="Home" size={16} className="mr-2" />
                डैशबोर्ड
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Crop Selection */}
        {!selectedCrop && (
          <CropSelector
            selectedCrop={selectedCrop}
            onCropSelect={handleCropSelect}
            availableCrops={availableCrops}
          />
        )}

        {selectedCrop && (
          <>
            {/* Selected Crop Info */}
            <div className="bg-card border-agricultural shadow-agricultural p-6 mb-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 overflow-hidden rounded-full">
                    <img
                      src={selectedCrop?.image}
                      alt={selectedCrop?.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h2 className="text-xl font-heading font-semibold text-foreground">
                      {selectedCrop?.name} की खेती
                    </h2>
                    <p className="text-sm text-muted-foreground">
                      {selectedCrop?.season} • {selectedCrop?.duration} • {selectedCrop?.difficulty}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={() => setSelectedCrop(null)}
                >
                  <Icon name="RefreshCw" size={16} className="mr-2" />
                  फसल बदलें
                </Button>
              </div>

              {/* Tab Navigation */}
              <div className="flex flex-wrap gap-2">
                {tabs?.map((tab) => (
                  <Button
                    key={tab?.id}
                    variant={activeTab === tab?.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveTab(tab?.id)}
                    className="flex items-center space-x-2"
                  >
                    <Icon name={tab?.icon} size={16} />
                    <span>{tab?.label}</span>
                  </Button>
                ))}
              </div>
            </div>

            {/* Tab Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {activeTab === 'guide' && (
                  <>
                    {/* Cultivation Phases */}
                    {phases?.map((phase) => (
                      <CultivationPhaseCard
                        key={phase?.id}
                        phase={phase}
                        isActive={currentPhase === phase?.id}
                        isCompleted={completedPhases?.includes(phase?.id)}
                        onToggleExpand={handleToggleExpand}
                        onMarkComplete={handleMarkComplete}
                      />
                    ))}
                  </>
                )}

                {activeTab === 'calculator' && (
                  <ResourceCalculator
                    selectedCrop={selectedCrop}
                    farmSize={farmSize}
                    onResourceUpdate={(calculations) => {
                      console.log('Resource calculations updated:', calculations);
                    }}
                  />
                )}

                {activeTab === 'weather' && (
                  <WeatherIntegration
                    onWeatherAlert={handleWeatherAlert}
                    selectedCrop={selectedCrop}
                  />
                )}

                {activeTab === 'emergency' && (
                  <EmergencyContacts />
                )}
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {activeTab === 'guide' && (
                  <ProgressTimeline
                    phases={phases}
                    currentPhase={currentPhase}
                    completedPhases={completedPhases}
                  />
                )}

                {/* Quick Actions */}
                <div className="bg-card border-agricultural shadow-agricultural p-6">
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                    त्वरित कार्य
                  </h3>
                  <div className="space-y-3">
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => navigate('/weather-monitoring')}
                    >
                      <Icon name="CloudSun" size={16} className="mr-3" />
                      मौसम देखें
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => navigate('/soil-analysis-input')}
                    >
                      <Icon name="TestTube" size={16} className="mr-3" />
                      मिट्टी जांच
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => navigate('/crop-recommendations')}
                    >
                      <Icon name="Lightbulb" size={16} className="mr-3" />
                      फसल सुझाव
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => window.open('tel:+911234567890')}
                    >
                      <Icon name="Phone" size={16} className="mr-3" />
                      विशेषज्ञ से बात करें
                    </Button>
                  </div>
                </div>

                {/* Tips */}
                <div className="bg-accent/5 border border-accent/20 rounded-agricultural p-6">
                  <h3 className="text-lg font-heading font-semibold text-foreground mb-4 flex items-center">
                    <Icon name="Lightbulb" size={20} className="mr-2 text-accent" />
                    आज का सुझाव
                  </h3>
                  <p className="text-sm text-foreground mb-3">
                    मौसम के अनुसार आज शाम के समय सिंचाई करना उत्तम रहेगा। 
                    तापमान कम होने से पानी की बर्बादी कम होगी।
                  </p>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab('weather')}
                  >
                    विस्तार से देखें
                  </Button>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CultivationGuide;