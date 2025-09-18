import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceGuidance = ({ content, isActive, onToggle }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [currentUtterance, setCurrentUtterance] = useState(null);
  const [playbackRate, setPlaybackRate] = useState(1);

  useEffect(() => {
    // Check if speech synthesis is supported
    if ('speechSynthesis' in window) {
      setIsSupported(true);
    }
  }, []);

  useEffect(() => {
    // Stop any ongoing speech when component unmounts or content changes
    return () => {
      if (currentUtterance) {
        speechSynthesis.cancel();
      }
    };
  }, [currentUtterance]);

  const speakText = (text) => {
    if (!isSupported || !text) return;

    // Cancel any ongoing speech
    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Configure voice settings for Hindi/English mix
    utterance.lang = 'hi-IN'; // Hindi (India)
    utterance.rate = playbackRate;
    utterance.pitch = 1;
    utterance.volume = 1;

    // Try to find a Hindi voice
    const voices = speechSynthesis.getVoices();
    const hindiVoice = voices?.find(voice => 
      voice?.lang?.includes('hi') || voice?.lang?.includes('IN')
    );
    
    if (hindiVoice) {
      utterance.voice = hindiVoice;
    }

    utterance.onstart = () => {
      setIsPlaying(true);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setCurrentUtterance(null);
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setCurrentUtterance(null);
    };

    setCurrentUtterance(utterance);
    speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    speechSynthesis.cancel();
    setIsPlaying(false);
    setCurrentUtterance(null);
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      stopSpeaking();
    } else {
      speakText(content);
    }
  };

  const changePlaybackRate = (rate) => {
    setPlaybackRate(rate);
    if (isPlaying && currentUtterance) {
      // Restart with new rate
      const currentText = currentUtterance?.text;
      stopSpeaking();
      setTimeout(() => speakText(currentText), 100);
    }
  };

  // Predefined helpful phrases for crop recommendations
  const quickPhrases = [
    {
      text: "आपके खेत के लिए सबसे अच्छी फसल धान है। इसमें अच्छा मुनाफा है।",
      label: "मुख्य सुझाव"
    },
    {
      text: "मिट्टी की जांच कराना जरूरी है। pH स्तर 6 से 7 के बीच होना चाहिए।",
      label: "मिट्टी की सलाह"
    },
    {
      text: "इस महीने धान की रोपाई का सही समय है। मानसून आने से पहले तैयारी करें।",
      label: "समय की जानकारी"
    },
    {
      text: "सिंचाई की व्यवस्था जरूरी है। ड्रिप सिंचाई से पानी की बचत होगी।",
      label: "सिंचाई सलाह"
    }
  ];

  if (!isSupported) {
    return (
      <div className="bg-card border rounded-agricultural shadow-agricultural p-4">
        <div className="flex items-center space-x-2 text-muted-foreground">
          <Icon name="VolumeX" size={20} />
          <span className="text-sm">आवाज सुविधा उपलब्ध नहीं है</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`bg-card border rounded-agricultural shadow-agricultural transition-agricultural ${
      isActive ? 'ring-2 ring-primary' : ''
    }`}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon 
                name={isPlaying ? "Volume2" : "VolumeX"} 
                size={20} 
                className="text-accent" 
              />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground">
                आवाज गाइड
              </h3>
              <p className="text-sm text-muted-foreground">
                सुनकर समझें
              </p>
            </div>
          </div>
          <Button
            variant={isActive ? "default" : "outline"}
            onClick={onToggle}
            iconName={isActive ? "VolumeX" : "Volume2"}
            iconSize={16}
          >
            {isActive ? 'बंद करें' : 'चालू करें'}
          </Button>
        </div>
      </div>
      {isActive && (
        <div className="p-4">
          {/* Main Controls */}
          <div className="flex items-center justify-center space-x-4 mb-6">
            <Button
              variant={isPlaying ? "destructive" : "default"}
              onClick={handlePlayPause}
              iconName={isPlaying ? "Pause" : "Play"}
              iconPosition="left"
              iconSize={20}
              className="px-6 py-3"
            >
              {isPlaying ? 'रोकें' : 'सुनाएं'}
            </Button>
            
            {isPlaying && (
              <Button
                variant="outline"
                onClick={stopSpeaking}
                iconName="Square"
                iconSize={16}
              >
                बंद करें
              </Button>
            )}
          </div>

          {/* Playback Speed */}
          <div className="mb-6">
            <label className="text-sm font-medium text-foreground mb-2 block">
              बोलने की गति
            </label>
            <div className="flex space-x-2">
              {[0.5, 0.75, 1, 1.25, 1.5]?.map((rate) => (
                <button
                  key={rate}
                  onClick={() => changePlaybackRate(rate)}
                  className={`px-3 py-1 rounded-agricultural text-sm transition-agricultural ${
                    playbackRate === rate
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>
          </div>

          {/* Quick Phrases */}
          <div>
            <label className="text-sm font-medium text-foreground mb-3 block">
              तुरंत सुनें
            </label>
            <div className="space-y-2">
              {quickPhrases?.map((phrase, index) => (
                <button
                  key={index}
                  onClick={() => speakText(phrase?.text)}
                  className="w-full flex items-center justify-between p-3 bg-muted/30 hover:bg-muted/50 rounded-agricultural transition-agricultural text-left"
                >
                  <div>
                    <p className="font-medium text-foreground text-sm">{phrase?.label}</p>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {phrase?.text}
                    </p>
                  </div>
                  <Icon name="Play" size={16} className="text-primary flex-shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-6 p-3 bg-primary/10 rounded-agricultural">
            <div className="flex items-start space-x-2">
              <Icon name="Info" size={16} className="text-primary mt-0.5" />
              <div>
                <p className="text-sm text-foreground font-medium mb-1">
                  कैसे इस्तेमाल करें
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• मुख्य बटन दबाकर पूरी जानकारी सुनें</li>
                  <li>• गति बदलकर अपने अनुसार सुनें</li>
                  <li>• छोटे वाक्य तुरंत सुनने के लिए नीचे के बटन दबाएं</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceGuidance;