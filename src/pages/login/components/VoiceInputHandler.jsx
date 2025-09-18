import React, { useState, useEffect } from 'react';



const VoiceInputHandler = ({ currentLanguage, onVoiceResult }) => {
  const [isListening, setIsListening] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [recognition, setRecognition] = useState(null);
  const [currentField, setCurrentField] = useState(null);

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsSupported(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = false;
      recognitionInstance.interimResults = false;
      recognitionInstance.lang = currentLanguage === 'hi' ? 'hi-IN' : 'en-IN';
      
      recognitionInstance.onstart = () => {
        setIsListening(true);
      };
      
      recognitionInstance.onend = () => {
        setIsListening(false);
        setCurrentField(null);
      };
      
      recognitionInstance.onresult = (event) => {
        const transcript = event?.results?.[0]?.[0]?.transcript;
        if (onVoiceResult && currentField) {
          onVoiceResult(currentField, transcript);
        }
      };
      
      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event?.error);
        setIsListening(false);
        setCurrentField(null);
      };
      
      setRecognition(recognitionInstance);
    }
  }, [currentLanguage, onVoiceResult, currentField]);

  const startListening = (field) => {
    if (recognition && !isListening) {
      setCurrentField(field);
      recognition?.start();
    }
  };

  const stopListening = () => {
    if (recognition && isListening) {
      recognition?.stop();
    }
  };

  const getLocalizedText = (key) => {
    const texts = {
      hi: {
        voiceInput: 'आवाज़ से इनपुट',
        listening: 'सुन रहा है...',
        speakNow: 'अब बोलें',
        notSupported: 'आवाज़ इनपुट समर्थित नहीं है'
      },
      en: {
        voiceInput: 'Voice Input',
        listening: 'Listening...',
        speakNow: 'Speak now',
        notSupported: 'Voice input not supported'
      }
    };
    return texts?.[currentLanguage]?.[key] || texts?.en?.[key];
  };

  if (!isSupported) {
    return null;
  }

  return {
    startVoiceInput: startListening,
    stopVoiceInput: stopListening,
    isListening,
    currentField
  };
};

export default VoiceInputHandler;