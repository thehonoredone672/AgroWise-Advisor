import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

import Select from '../../components/ui/Select';
import Header from '../../components/ui/Header';
import VoiceNavigationAssistant from '../../components/ui/VoiceNavigationAssistant';
import WeatherAlertBanner from '../../components/ui/WeatherAlertBanner';
import OfflineStatusIndicator from '../../components/ui/OfflineStatusIndicator';
import QuickActionToolbar from '../../components/ui/QuickActionToolbar';

// Import all components
import SoilParameterSlider from './components/SoilParameterSlider';
import SoilColorChart from './components/SoilColorChart';
import LocationCapture from './components/LocationCapture';
import VoiceInputAssistant from './components/VoiceInputAssistant';
import CameraCapture from './components/CameraCapture';
import HistoricalDataTracker from './components/HistoricalDataTracker';
import CostCalculator from './components/CostCalculator';

const SoilAnalysisInput = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResults, setShowResults] = useState(false);

  // Soil analysis form data
  const [soilData, setSoilData] = useState({
    ph: 7.0,
    nitrogen: 250,
    phosphorus: 40,
    potassium: 280,
    organicMatter: 2.5,
    moisture: 'medium',
    soilColor: '',
    soilType: 'alluvial',
    testMethod: 'visual'
  });

  // Location data
  const [locationData, setLocationData] = useState({
    latitude: '',
    longitude: '',
    farmName: '',
    village: '',
    farmSize: 1,
    accuracy: null
  });

  // Voice and camera data
  const [voiceInputActive, setVoiceInputActive] = useState(false);
  const [capturedImages, setCapturedImages] = useState([]);
  const [voiceTranscripts, setVoiceTranscripts] = useState([]);

  const steps = [
    {
      id: 1,
      title: 'मूल जानकारी',
      subtitle: 'Basic Information',
      icon: 'FileText',
      description: 'खेत और स्थान की जानकारी'
    },
    {
      id: 2,
      title: 'मिट्टी परीक्षण',
      subtitle: 'Soil Testing',
      icon: 'TestTube',
      description: 'मिट्टी के पैरामीटर दर्ज करें'
    },
    {
      id: 3,
      title: 'विज़ुअल विश्लेषण',
      subtitle: 'Visual Analysis',
      icon: 'Camera',
      description: 'फोटो और आवाज़ से जानकारी'
    },
    {
      id: 4,
      title: 'लागत गणना',
      subtitle: 'Cost Calculation',
      icon: 'Calculator',
      description: 'सुधार की अनुमानित लागत'
    }
  ];

  // Test method options
  const testMethodOptions = [
    { value: 'laboratory', label: 'प्रयोगशाला परीक्षण (Laboratory Test)' },
    { value: 'kit', label: 'होम टेस्ट किट (Home Test Kit)' },
    { value: 'visual', label: 'दृश्य विश्लेषण (Visual Analysis)' },
    { value: 'expert', label: 'विशेषज्ञ सलाह (Expert Advice)' }
  ];

  // Soil type options
  const soilTypeOptions = [
    { value: 'alluvial', label: 'जलोढ़ मिट्टी (Alluvial Soil)' },
    { value: 'black', label: 'काली मिट्टी (Black Soil)' },
    { value: 'red', label: 'लाल मिट्टी (Red Soil)' },
    { value: 'laterite', label: 'लैटेराइट मिट्टी (Laterite Soil)' },
    { value: 'sandy', label: 'बलुई मिट्टी (Sandy Soil)' },
    { value: 'clay', label: 'चिकनी मिट्टी (Clay Soil)' }
  ];

  // Handle parameter changes
  const handleParameterChange = (parameter, value) => {
    setSoilData(prev => ({
      ...prev,
      [parameter]: value
    }));
  };

  // Handle voice input
  const handleVoiceInput = (voiceData) => {
    setVoiceTranscripts(prev => [...prev, voiceData]);
    
    // Process voice data to update soil parameters
    if (voiceData?.processedData) {
      const processed = voiceData?.processedData;
      setSoilData(prev => ({
        ...prev,
        ...processed
      }));
    }
  };

  // Handle image capture
  const handleImageCapture = (imageData) => {
    if (Array.isArray(imageData)) {
      setCapturedImages(imageData);
    } else {
      setCapturedImages(prev => [...prev, imageData]);
    }
  };

  // Handle form submission
  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSubmitting(false);
    setShowResults(true);
  };

  // Navigate to next step
  const nextStep = () => {
    if (currentStep < steps?.length) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSubmit();
    }
  };

  // Navigate to previous step
  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  // Navigate to recommendations
  const viewRecommendations = () => {
    navigate('/crop-recommendations', {
      state: {
        soilData,
        locationData,
        source: 'soil-analysis'
      }
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <WeatherAlertBanner />
      <OfflineStatusIndicator />
      <VoiceNavigationAssistant />
      <QuickActionToolbar />
      <div className="container mx-auto px-4 py-6 max-w-6xl">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Icon name="TestTube" size={24} color="white" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                मिट्टी विश्लेषण (Soil Analysis)
              </h1>
              <p className="text-muted-foreground">
                अपनी मिट्टी की जांच करें और बेहतर फसल के लिए सुझाव पाएं
              </p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-between mb-6 overflow-x-auto">
            {steps?.map((step, index) => (
              <div key={step?.id} className="flex items-center flex-shrink-0">
                <div className="flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-agricultural ${
                    currentStep >= step?.id
                      ? 'bg-primary border-primary text-primary-foreground'
                      : 'bg-background border-border text-muted-foreground'
                  }`}>
                    <Icon name={step?.icon} size={20} />
                  </div>
                  <div className="text-center mt-2">
                    <div className={`text-sm font-medium ${
                      currentStep >= step?.id ? 'text-primary' : 'text-muted-foreground'
                    }`}>
                      {step?.title}
                    </div>
                    <div className="text-xs text-muted-foreground hidden sm:block">
                      {step?.subtitle}
                    </div>
                  </div>
                </div>
                {index < steps?.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${
                    currentStep > step?.id ? 'bg-primary' : 'bg-border'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="space-y-6">
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="bg-card border border-border rounded-agricultural p-6 shadow-agricultural">
                <h2 className="text-xl font-heading font-semibold text-foreground mb-4">
                  खेत की मूल जानकारी
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Select
                    label="परीक्षण विधि (Test Method)"
                    options={testMethodOptions}
                    value={soilData?.testMethod}
                    onChange={(value) => handleParameterChange('testMethod', value)}
                    description="आपने मिट्टी की जांच कैसे की है?"
                  />
                  <Select
                    label="मिट्टी का प्रकार (Soil Type)"
                    options={soilTypeOptions}
                    value={soilData?.soilType}
                    onChange={(value) => handleParameterChange('soilType', value)}
                    description="अपनी मिट्टी का प्रकार चुनें"
                  />
                </div>
              </div>
              
              <LocationCapture
                location={locationData}
                onLocationChange={setLocationData}
              />
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SoilParameterSlider
                  label="pH स्तर (pH Level)"
                  value={soilData?.ph}
                  onChange={(value) => handleParameterChange('ph', value)}
                  min={4.0}
                  max={9.0}
                  step={0.1}
                  unit=""
                  icon="Beaker"
                  description="मिट्टी की अम्लता/क्षारीयता"
                  colorIndicator={true}
                />
                
                <SoilParameterSlider
                  label="नाइट्रोजन (Nitrogen)"
                  value={soilData?.nitrogen}
                  onChange={(value) => handleParameterChange('nitrogen', value)}
                  min={100}
                  max={500}
                  step={10}
                  unit=" kg/ha"
                  icon="Leaf"
                  description="पत्तियों की वृद्धि के लिए"
                  colorIndicator={true}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SoilParameterSlider
                  label="फास्फोरस (Phosphorus)"
                  value={soilData?.phosphorus}
                  onChange={(value) => handleParameterChange('phosphorus', value)}
                  min={10}
                  max={100}
                  step={5}
                  unit=" kg/ha"
                  icon="Zap"
                  description="जड़ों की मजबूती के लिए"
                  colorIndicator={true}
                />
                
                <SoilParameterSlider
                  label="पोटेशियम (Potassium)"
                  value={soilData?.potassium}
                  onChange={(value) => handleParameterChange('potassium', value)}
                  min={150}
                  max={600}
                  step={10}
                  unit=" kg/ha"
                  icon="Zap"
                  description="फल और बीज के विकास के लिए"
                  colorIndicator={true}
                />
              </div>

              <SoilParameterSlider
                label="जैविक पदार्थ (Organic Matter)"
                value={soilData?.organicMatter}
                onChange={(value) => handleParameterChange('organicMatter', value)}
                min={0.5}
                max={6.0}
                step={0.1}
                unit="%"
                icon="Recycle"
                description="मिट्टी की उर्वरता के लिए"
                colorIndicator={true}
              />
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SoilColorChart
                  selectedColor={soilData?.soilColor}
                  onColorSelect={(color) => handleParameterChange('soilColor', color)}
                />
                
                <VoiceInputAssistant
                  onVoiceInput={handleVoiceInput}
                  isActive={voiceInputActive}
                  onToggle={setVoiceInputActive}
                />
              </div>

              <CameraCapture
                onImageCapture={handleImageCapture}
                capturedImages={capturedImages}
              />

              <HistoricalDataTracker 
                onDataUpdate={(data) => {
                  // Handle historical data updates if needed
                  console.log('Historical data updated:', data);
                }}
              />
            </div>
          )}

          {currentStep === 4 && (
            <div className="space-y-6">
              <CostCalculator
                soilData={soilData}
                farmSize={locationData?.farmSize || 1}
              />

              {/* Summary Card */}
              <div className="bg-card border border-border rounded-agricultural p-6 shadow-agricultural">
                <h3 className="text-lg font-heading font-semibold text-foreground mb-4">
                  विश्लेषण सारांश (Analysis Summary)
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-3 bg-muted/30 rounded-agricultural-sm">
                    <div className="text-lg font-semibold text-foreground">{soilData?.ph}</div>
                    <div className="text-sm text-muted-foreground">pH Level</div>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-agricultural-sm">
                    <div className="text-lg font-semibold text-foreground">{soilData?.nitrogen}</div>
                    <div className="text-sm text-muted-foreground">Nitrogen</div>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-agricultural-sm">
                    <div className="text-lg font-semibold text-foreground">{soilData?.phosphorus}</div>
                    <div className="text-sm text-muted-foreground">Phosphorus</div>
                  </div>
                  <div className="text-center p-3 bg-muted/30 rounded-agricultural-sm">
                    <div className="text-lg font-semibold text-foreground">{soilData?.potassium}</div>
                    <div className="text-sm text-muted-foreground">Potassium</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            पिछला
          </Button>

          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              onClick={() => navigate('/dashboard')}
              iconName="Home"
              iconPosition="left"
            >
              डैशबोर्ड
            </Button>

            {currentStep < steps?.length ? (
              <Button
                variant="default"
                onClick={nextStep}
                iconName="ChevronRight"
                iconPosition="right"
              >
                अगला
              </Button>
            ) : (
              <Button
                variant="default"
                onClick={handleSubmit}
                loading={isSubmitting}
                iconName="CheckCircle"
                iconPosition="left"
              >
                {isSubmitting ? 'विश्लेषण हो रहा है...' : 'विश्लेषण पूरा करें'}
              </Button>
            )}
          </div>
        </div>

        {/* Results Modal/Section */}
        {showResults && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-card border border-border rounded-agricultural p-6 max-w-md w-full shadow-agricultural-lg">
              <div className="text-center">
                <div className="w-16 h-16 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="CheckCircle" size={32} color="white" />
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                  विश्लेषण पूरा!
                </h3>
                <p className="text-muted-foreground mb-6">
                  आपकी मिट्टी का विश्लेषण सफलतापूर्वक हो गया है। अब आप फसल की सिफारिशें देख सकते हैं।
                </p>
                <div className="flex items-center space-x-3">
                  <Button
                    variant="outline"
                    onClick={() => setShowResults(false)}
                    className="flex-1"
                  >
                    बंद करें
                  </Button>
                  <Button
                    variant="default"
                    onClick={viewRecommendations}
                    iconName="ArrowRight"
                    iconPosition="right"
                    className="flex-1"
                  >
                    सिफारिशें देखें
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SoilAnalysisInput;