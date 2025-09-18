import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceInputAssistant = ({ onVoiceInput, isActive, onToggle }) => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isSupported, setIsSupported] = useState(false);
  const [recognition, setRecognition] = useState(null);

  // Common soil-related terms in Hindi and English
  const soilTerms = {
    // Soil types
    'काली मिट्टी': 'black soil',
    'लाल मिट्टी': 'red soil',
    'बलुई मिट्टी': 'sandy soil',
    'चिकनी मिट्टी': 'clay soil',
    'दोमट मिट्टी': 'loamy soil',
    
    // Soil conditions
    'सूखी': 'dry',
    'गीली': 'wet',
    'नम': 'moist',
    'कड़ी': 'hard',
    'नरम': 'soft',
    'खुरदरी': 'rough',
    'चिकनी': 'smooth',
    
    // pH levels
    'अम्लीय': 'acidic',
    'क्षारीय': 'alkaline',
    'सामान्य': 'neutral',
    
    // Fertility
    'उपजाऊ': 'fertile',
    'बंजर': 'barren',
    'कम उपजाऊ': 'less fertile',
    'अच्छी': 'good',
    'खराब': 'poor'
  };

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsSupported(true);
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const recognitionInstance = new SpeechRecognition();
      
      recognitionInstance.continuous = true;
      recognitionInstance.interimResults = true;
      recognitionInstance.lang = 'hi-IN'; // Hindi (India)
      
      recognitionInstance.onstart = () => {
        setIsListening(true);
      };
      
      recognitionInstance.onend = () => {
        setIsListening(false);
      };
      
      recognitionInstance.onresult = (event) => {
        let finalTranscript = '';
        let interimTranscript = '';
        
        for (let i = event?.resultIndex; i < event?.results?.length; i++) {
          const transcript = event?.results?.[i]?.[0]?.transcript;
          if (event?.results?.[i]?.isFinal) {
            finalTranscript += transcript;
          } else {
            interimTranscript += transcript;
          }
        }
        
        const fullTranscript = finalTranscript || interimTranscript;
        setTranscript(fullTranscript);
        
        if (finalTranscript) {
          processVoiceInput(finalTranscript);
        }
      };
      
      recognitionInstance.onerror = (event) => {
        console.error('Speech recognition error:', event?.error);
        setIsListening(false);
      };
      
      setRecognition(recognitionInstance);
    }
  }, []);

  const processVoiceInput = (input) => {
    const lowerInput = input?.toLowerCase();
    const processedData = {};
    
    // Process soil type
    Object.entries(soilTerms)?.forEach(([hindi, english]) => {
      if (lowerInput?.includes(hindi?.toLowerCase()) || lowerInput?.includes(english)) {
        if (['black soil', 'red soil', 'sandy soil', 'clay soil', 'loamy soil']?.includes(english)) {
          processedData.soilType = english;
        }
        if (['dry', 'wet', 'moist']?.includes(english)) {
          processedData.moisture = english;
        }
        if (['acidic', 'alkaline', 'neutral']?.includes(english)) {
          processedData.ph = english;
        }
        if (['fertile', 'barren', 'good', 'poor']?.includes(english)) {
          processedData.fertility = english;
        }
      }
    });
    
    // Extract numeric values for pH, NPK
    const phMatch = lowerInput?.match(/ph\s*(\d+\.?\d*)/i) || lowerInput?.match(/(\d+\.?\d*)\s*ph/i);
    if (phMatch) {
      processedData.phValue = parseFloat(phMatch?.[1]);
    }
    
    onVoiceInput({
      transcript: input,
      processedData,
      timestamp: new Date()
    });
  };

  const startListening = () => {
    if (recognition && !isListening) {
      setTranscript('');
      recognition?.start();
      onToggle(true);
    }
  };

  const stopListening = () => {
    if (recognition && isListening) {
      recognition?.stop();
      onToggle(false);
    }
  };

  const speakInstructions = () => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        'अपनी मिट्टी के बारे में बताएं। जैसे काली मिट्टी, लाल मिट्टी, सूखी या गीली, अम्लीय या क्षारीय।'
      );
      utterance.lang = 'hi-IN';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  if (!isSupported) {
    return (
      <div className="bg-card border border-border rounded-agricultural p-4 shadow-agricultural">
        <div className="flex items-center space-x-3 text-muted-foreground">
          <Icon name="MicOff" size={20} />
          <span className="text-sm">Voice input not supported on this device</span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-agricultural p-4 shadow-agricultural">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Mic" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">
              आवाज़ से जानकारी (Voice Input)
            </h3>
            <p className="text-sm text-muted-foreground">
              अपनी मिट्टी के बारे में बताएं
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={speakInstructions}
          iconName="Volume2"
          iconPosition="left"
        >
          सुनें
        </Button>
      </div>

      <div className="space-y-4">
        <div className="flex items-center space-x-3">
          <Button
            variant={isListening ? "destructive" : "default"}
            onClick={isListening ? stopListening : startListening}
            iconName={isListening ? "MicOff" : "Mic"}
            iconPosition="left"
            className={isListening ? 'animate-pulse' : ''}
          >
            {isListening ? 'रोकें (Stop)' : 'बोलना शुरू करें (Start)'}
          </Button>
          
          {isListening && (
            <div className="flex items-center space-x-2 text-accent">
              <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
              <span className="text-sm font-medium">सुन रहे हैं...</span>
            </div>
          )}
        </div>

        {transcript && (
          <div className="p-3 bg-muted/50 rounded-agricultural-sm">
            <h4 className="text-sm font-medium text-foreground mb-2">आपने कहा:</h4>
            <p className="text-sm text-muted-foreground">{transcript}</p>
          </div>
        )}

        <div className="p-3 bg-primary/5 border border-primary/20 rounded-agricultural-sm">
          <h4 className="text-sm font-medium text-primary mb-2">उदाहरण वाक्य:</h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• "मेरी मिट्टी काली है और थोड़ी सूखी है"</li>
            <li>• "यह लाल मिट्टी है, pH 6.5 है"</li>
            <li>• "मिट्टी चिकनी है और अच्छी उपजाऊ है"</li>
            <li>• "बलुई मिट्टी है, कम उपजाऊ लगती है"</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VoiceInputAssistant;