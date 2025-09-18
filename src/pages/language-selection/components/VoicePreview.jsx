import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';

const VoicePreview = ({ selectedLanguage, languageOptions }) => {
  const [isListening, setIsListening] = useState(false);
  const [supportedVoices, setSupportedVoices] = useState([]);

  useEffect(() => {
    // Load available voices
    const loadVoices = () => {
      const voices = speechSynthesis.getVoices();
      setSupportedVoices(voices);
    };

    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const playSelectedLanguageDemo = () => {
    if (!selectedLanguage) return;

    const language = languageOptions?.find(lang => lang?.code === selectedLanguage);
    if (!language) return;

    setIsListening(true);
    
    const utterance = new SpeechSynthesisUtterance(language.sampleText);
    
    // Find appropriate voice for the language
    const voice = supportedVoices?.find(v => 
      v?.lang?.toLowerCase()?.includes(selectedLanguage) ||
      (selectedLanguage === 'hi' && v?.lang?.includes('hi-IN')) ||
      (selectedLanguage === 'en' && v?.lang?.includes('en-IN'))
    );
    
    if (voice) {
      utterance.voice = voice;
    }
    
    utterance.rate = 0.8;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    utterance.onend = () => {
      setIsListening(false);
    };
    
    utterance.onerror = () => {
      setIsListening(false);
    };
    
    speechSynthesis.speak(utterance);
  };

  if (!selectedLanguage) return null;

  const selectedLang = languageOptions?.find(lang => lang?.code === selectedLanguage);

  return (
    <div className="fixed bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-80 bg-white rounded-lg shadow-lg border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-2">
          <Icon name="Volume2" size={20} color="var(--color-primary)" />
          <span className="font-medium text-gray-800">Voice Preview</span>
        </div>
        <div className="text-lg">{selectedLang?.symbol}</div>
      </div>
      
      <div className="mb-3">
        <p className="text-sm text-gray-600 mb-1">Selected Language:</p>
        <p className="font-semibold text-gray-800">
          {selectedLang?.name} ({selectedLang?.englishName})
        </p>
      </div>
      
      <button
        onClick={playSelectedLanguageDemo}
        disabled={isListening}
        className={`
          w-full flex items-center justify-center space-x-2 py-2 px-4 rounded-lg font-medium text-sm transition-all duration-200
          ${isListening
            ? 'bg-green-200 text-green-800 cursor-wait' :'bg-green-600 hover:bg-green-700 text-white'
          }
        `}
      >
        <Icon 
          name={isListening ? "Volume2" : "Play"} 
          size={16} 
          className={isListening ? "animate-pulse" : ""} 
        />
        <span>
          {isListening ? 'Playing Sample...' : 'Play Sample'}
        </span>
      </button>
      
      <p className="text-xs text-gray-500 text-center mt-2">
        "{selectedLang?.sampleText}"
      </p>
    </div>
  );
};

export default VoicePreview;