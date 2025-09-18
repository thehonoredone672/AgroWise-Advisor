import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const VoiceNavigationAssistant = () => {
  const navigate = useNavigate();
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [lastCommand, setLastCommand] = useState('');

  const navigationCommands = {
    // English commands
    'dashboard': '/dashboard',
    'home': '/dashboard',
    'crop recommendations': '/crop-recommendations',
    'crop guide': '/crop-recommendations',
    'recommendations': '/crop-recommendations',
    'cultivation guide': '/cultivation-guide',
    'cultivation': '/cultivation-guide',
    'growing guide': '/cultivation-guide',
    'weather': '/weather-monitoring',
    'weather monitoring': '/weather-monitoring',
    'weather data': '/weather-monitoring',
    'soil analysis': '/soil-analysis-input',
    'soil test': '/soil-analysis-input',
    'soil testing': '/soil-analysis-input',
    
    // Hindi commands (transliterated)
    'ghar': '/dashboard',
    'fasal': '/crop-recommendations',
    'kheti': '/cultivation-guide',
    'mausam': '/weather-monitoring',
    'mitti': '/soil-analysis-input'
  };

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsSupported(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = 'en-IN'; // English (India) for better Hindi-English mix support
      
      recognitionInstance.onstart = () => {
        setIsListening(true);
      };
      
      recognitionInstance.onend = () => {
        setIsListening(false);
      };
      
      recognitionInstance.onresult = (event) => {
        const transcript = event?.results?.[0]?.[0]?.transcript?.toLowerCase()?.trim();
        setLastCommand(transcript);
        handleVoiceCommand(transcript);
      };
      
      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event?.error);
        setIsListening(false);
      };
      
      setRecognition(recognitionInstance);
    }
  }, []);

  const handleVoiceCommand = (command) => {
    // Find matching navigation command
    const matchedPath = Object.keys(navigationCommands)?.find(key => 
      command?.includes(key) || key?.includes(command)
    );
    
    if (matchedPath) {
      const path = navigationCommands?.[matchedPath];
      navigate(path);
      
      // Provide audio feedback if supported
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(`Navigating to ${matchedPath}`);
        utterance.lang = 'en-IN';
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
      }
    }
  };

  const startListening = () => {
    if (recognition && !isListening) {
      recognition?.start();
    }
  };

  const stopListening = () => {
    if (recognition && isListening) {
      recognition?.stop();
    }
  };

  if (!isSupported) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-6 z-voice-interface">
      <div className="flex flex-col items-end space-y-2">
        {/* Command feedback */}
        {lastCommand && (
          <div className="bg-popover border border-border rounded-agricultural px-3 py-2 shadow-agricultural max-w-xs animate-fade-in">
            <p className="text-xs text-muted-foreground">Last command:</p>
            <p className="text-sm font-medium text-foreground">{lastCommand}</p>
          </div>
        )}
        
        {/* Voice button */}
        <Button
          variant={isListening ? "default" : "secondary"}
          size="lg"
          onClick={isListening ? stopListening : startListening}
          className={`rounded-full w-14 h-14 shadow-agricultural-lg transition-agricultural ${
            isListening ? 'animate-pulse bg-accent hover:bg-accent/90' : ''
          }`}
        >
          <Icon 
            name={isListening ? "MicOff" : "Mic"} 
            size={24} 
            color={isListening ? "white" : "currentColor"}
          />
        </Button>
        
        {/* Instructions tooltip */}
        <div className="bg-popover border border-border rounded-agricultural px-3 py-2 shadow-agricultural max-w-xs">
          <p className="text-xs text-muted-foreground text-center">
            Say: "Dashboard", "Weather", "Crop Guide", "Cultivation", or "Soil Analysis"
          </p>
          <p className="text-xs text-muted-foreground text-center mt-1">
            Hindi: "Ghar", "Mausam", "Fasal", "Kheti", "Mitti"
          </p>
        </div>
      </div>
    </div>
  );
};

export default VoiceNavigationAssistant;