import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/AppIcon';
import LanguageCard from './components/LanguageCard';
import VoicePreview from './components/VoicePreview';
import TrustBadge from './components/TrustBadge';
import WelcomeBanner from './components/WelcomeBanner';

const LanguageSelection = () => {
  const navigate = useNavigate();
  const [selectedLanguage, setSelectedLanguage] = useState(null);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);

  const languageOptions = [
    {
      code: 'hi',
      name: 'हिंदी',
      englishName: 'Hindi',
      region: 'मुख्य भाषा',
      symbol: '🌾',
      sampleText: 'कृषि सलाहकार में आपका स्वागत है',
      flag: '🇮🇳'
    },
    {
      code: 'en',
      name: 'English',
      englishName: 'English',
      region: 'Primary Language',
      symbol: '🚜',
      sampleText: 'Welcome to AgriCrop Advisor',
      flag: '🇬🇧'
    },
    {
      code: 'nagpuri',
      name: 'नागपुरी',
      englishName: 'Nagpuri',
      region: 'झारखंड की स्थानीय भाषा',
      symbol: '🌱',
      sampleText: 'खेती के लिए सलाह',
      flag: '🏞️'
    },
    {
      code: 'khortha',
      name: 'खोरठा',
      englishName: 'Khortha',
      region: 'झारखंड की स्थानीय भाषा',
      symbol: '🌿',
      sampleText: 'खेत की जानकारी',
      flag: '🌳'
    },
    {
      code: 'kurmali',
      name: 'कुड़माली',
      englishName: 'Kurmali',
      region: 'झारखंड की स्थानीय भाषा',
      symbol: '🍃',
      sampleText: 'फसल की सलाह',
      flag: '🌺'
    },
    {
      code: 'santhali',
      name: 'ᱥᱟᱱᱛᱟᱲᱤ',
      englishName: 'Santhali',
      region: 'आदिवासी भाषा',
      symbol: '🌾',
      sampleText: 'ᱟᱜᱟᱢ ᱞᱟᱹᱜᱤᱫ ᱠᱟᱹᱢᱤ',
      flag: '🏺'
    },
    {
      code: 'mundari',
      name: 'मुंडारी',
      englishName: 'Mundari',
      region: 'आदिवासी भाषा',
      symbol: '🌽',
      sampleText: 'खेती की मदद',
      flag: '🪶'
    }
  ];

  useEffect(() => {
    // Check if language is already selected
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage) {
      setSelectedLanguage(savedLanguage);
    }

    // Check for voice support
    if ('speechSynthesis' in window) {
      setIsVoiceEnabled(true);
    }
  }, []);

  const handleLanguageSelect = (languageCode) => {
    setSelectedLanguage(languageCode);
  };

  const handleContinue = () => {
    if (selectedLanguage) {
      localStorage.setItem('selectedLanguage', selectedLanguage);
      localStorage.setItem('isLanguageSelected', 'true');
      navigate('/login');
    }
  };

  const handleSkip = () => {
    localStorage.setItem('selectedLanguage', 'en');
    localStorage.setItem('isLanguageSelected', 'true');
    navigate('/login');
  };

  const playVoicePreview = (text, languageCode) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      
      // Set language-specific voice settings
      switch (languageCode) {
        case 'hi':
          utterance.lang = 'hi-IN';
          break;
        case 'en':
          utterance.lang = 'en-IN';
          break;
        default:
          utterance.lang = 'hi-IN';
      }
      
      utterance.rate = 0.8;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;
      
      speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-green-200">
        <div className="container mx-auto px-4 py-4">
          <WelcomeBanner />
        </div>
      </div>
      {/* Main Content */}
      <div className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Title Section */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="bg-green-600 rounded-full p-4">
                <Icon name="Languages" size={32} color="white" />
              </div>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
              अपनी भाषा चुनें | Choose Your Language
            </h1>
            <p className="text-gray-600 text-lg mb-6">
              कृषि सलाह के लिए अपनी पसंदीदा भाषा का चयन करें
            </p>
            <p className="text-gray-500 text-sm">
              Select your preferred language for farming guidance
            </p>
          </div>

          {/* Language Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
            {languageOptions?.map((language) => (
              <LanguageCard
                key={language?.code}
                language={language}
                isSelected={selectedLanguage === language?.code}
                onSelect={handleLanguageSelect}
                onVoicePreview={playVoicePreview}
                isVoiceEnabled={isVoiceEnabled}
              />
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-8">
            <button
              onClick={handleContinue}
              disabled={!selectedLanguage}
              className={`w-full sm:w-auto px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 ${
                selectedLanguage
                  ? 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl transform hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center justify-center space-x-2">
                <span>{selectedLanguage === 'hi' ? 'जारी रखें' : 'Continue'}</span>
                <Icon name="ArrowRight" size={20} />
              </div>
            </button>

            <button
              onClick={handleSkip}
              className="w-full sm:w-auto px-6 py-3 text-gray-600 hover:text-green-600 font-medium transition-colors duration-200 border border-gray-300 hover:border-green-300 rounded-lg"
            >
              Skip (Use English)
            </button>
          </div>

          {/* Trust Badges */}
          <div className="flex flex-wrap justify-center items-center space-x-4 space-y-2">
            <TrustBadge 
              icon="Shield" 
              text="सरकारी अनुमोदित | Government Approved" 
            />
            <TrustBadge 
              icon="Award" 
              text="कृषि विशेषज्ञ द्वारा सत्यापित | Expert Verified" 
            />
            <TrustBadge 
              icon="Users" 
              text="10L+ किसान भरोसा करते हैं | Farmers Trust" 
            />
          </div>
        </div>
      </div>
      {/* Voice Preview Component */}
      {isVoiceEnabled && (
        <VoicePreview 
          selectedLanguage={selectedLanguage}
          languageOptions={languageOptions}
        />
      )}
    </div>
  );
};

export default LanguageSelection;