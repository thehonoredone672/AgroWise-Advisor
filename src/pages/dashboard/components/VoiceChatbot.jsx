import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const VoiceChatbot = () => {
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSupported, setIsSupported] = useState(false);
  const [lastQuery, setLastQuery] = useState('');
  const [showChat, setShowChat] = useState(false);
  const [messages, setMessages] = useState([]);

  // Mock responses for common farming queries
  const mockResponses = {
    'weather': 'आज का मौसम अच्छा है। तापमान 28 डिग्री है और हल्की बारिश की संभावना है।',
    'crop': 'इस समय धान, मक्का और अरहर की बुआई के लिए अच्छा समय है।',
    'soil': 'मिट्टी की जांच के लिए नजदीकी कृषि केंद्र से संपर्क करें।',
    'fertilizer': 'धान की फसल के लिए यूरिया खाद का उपयोग करें।',
    'disease': 'पत्तियों पर धब्बे दिखाई दे रहे हैं तो कवकनाशी का छिड़काव करें।',
    'irrigation': 'सुबह या शाम के समय सिंचाई करना बेहतर होता है।',
    'default': 'मैं आपकी मदद करने की कोशिश कर रहा हूं। कृपया अपना सवाल दोबारा पूछें।'
  };

  useEffect(() => {
    // Check for speech recognition support
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      setIsSupported(true);
    }

    // Add initial welcome message
    setMessages([
      {
        id: 1,
        type: 'bot',
        text: 'नमस्ते! मैं आपका कृषि सहायक हूं। आप मुझसे खेती के बारे में कुछ भी पूछ सकते हैं।',
        timestamp: new Date()
      }
    ]);
  }, []);

  const startListening = () => {
    if (!isSupported) return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    
    recognition.lang = 'hi-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onresult = (event) => {
      const transcript = event?.results?.[0]?.[0]?.transcript;
      setLastQuery(transcript);
      handleQuery(transcript);
    };

    recognition.onerror = (event) => {
      console.error('Speech recognition error:', event?.error);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition?.start();
  };

  const handleQuery = (query) => {
    // Add user message
    const userMessage = {
      id: Date.now(),
      type: 'user',
      text: query,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);

    // Generate response based on query
    setTimeout(() => {
      const response = generateResponse(query);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        text: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      
      // Speak the response
      speakResponse(response);
    }, 1000);
  };

  const generateResponse = (query) => {
    const lowerQuery = query?.toLowerCase();
    
    if (lowerQuery?.includes('मौसम') || lowerQuery?.includes('weather')) {
      return mockResponses?.weather;
    } else if (lowerQuery?.includes('फसल') || lowerQuery?.includes('crop')) {
      return mockResponses?.crop;
    } else if (lowerQuery?.includes('मिट्टी') || lowerQuery?.includes('soil')) {
      return mockResponses?.soil;
    } else if (lowerQuery?.includes('खाद') || lowerQuery?.includes('fertilizer')) {
      return mockResponses?.fertilizer;
    } else if (lowerQuery?.includes('बीमारी') || lowerQuery?.includes('disease')) {
      return mockResponses?.disease;
    } else if (lowerQuery?.includes('सिंचाई') || lowerQuery?.includes('irrigation')) {
      return mockResponses?.irrigation;
    } else {
      return mockResponses?.default;
    }
  };

  const speakResponse = (text) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'hi-IN';
      utterance.rate = 0.8;
      utterance.pitch = 1;
      
      utterance.onend = () => {
        setIsSpeaking(false);
      };
      
      speechSynthesis.speak(utterance);
    }
  };

  const stopSpeaking = () => {
    if ('speechSynthesis' in window) {
      speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  const toggleChat = () => {
    setShowChat(!showChat);
  };

  if (!isSupported) {
    return null;
  }

  return (
    <>
      {/* Floating Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <div className="relative">
          {/* Voice Status Indicator */}
          {(isListening || isSpeaking) && (
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center animate-pulse">
              <Icon 
                name={isListening ? "Mic" : "Volume2"} 
                size={12} 
                color="white" 
              />
            </div>
          )}
          
          {/* Main Chat Button */}
          <Button
            variant={showChat ? "default" : "secondary"}
            size="lg"
            onClick={toggleChat}
            className="rounded-full w-16 h-16 shadow-agricultural-lg"
          >
            <Icon 
              name={showChat ? "X" : "MessageCircle"} 
              size={24} 
            />
          </Button>
        </div>
      </div>
      {/* Chat Interface */}
      {showChat && (
        <div className="fixed bottom-24 right-6 w-80 max-w-[calc(100vw-3rem)] z-40 bg-popover border border-border rounded-agricultural shadow-agricultural-lg animate-slide-up">
          {/* Chat Header */}
          <div className="bg-primary text-primary-foreground p-4 rounded-t-agricultural">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-foreground/20 rounded-full flex items-center justify-center">
                  <Icon name="Bot" size={16} color="white" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">कृषि सहायक</h4>
                  <p className="text-xs opacity-80">आपका स्मार्ट खेती सलाहकार</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleChat}
                className="text-primary-foreground hover:bg-primary-foreground/20 p-1"
              >
                <Icon name="X" size={16} />
              </Button>
            </div>
          </div>

          {/* Chat Messages */}
          <div className="h-64 overflow-y-auto p-4 space-y-3">
            {messages?.map((message) => (
              <div
                key={message?.id}
                className={`flex ${message?.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-agricultural text-sm ${
                    message?.type === 'user' ?'bg-primary text-primary-foreground' :'bg-muted text-foreground'
                  }`}
                >
                  <p>{message?.text}</p>
                  <p className={`text-xs mt-1 opacity-70`}>
                    {message?.timestamp?.toLocaleTimeString('hi-IN', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Voice Controls */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center space-x-2">
              <Button
                variant={isListening ? "default" : "outline"}
                size="sm"
                onClick={startListening}
                disabled={isListening || isSpeaking}
                iconName="Mic"
                iconPosition="left"
                className="flex-1"
              >
                {isListening ? 'सुन रहा हूं...' : 'बोलें'}
              </Button>
              
              {isSpeaking && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={stopSpeaking}
                  iconName="VolumeX"
                  className="px-3"
                >
                  रोकें
                </Button>
              )}
            </div>
            
            {lastQuery && (
              <p className="text-xs text-muted-foreground mt-2">
                अंतिम प्रश्न: {lastQuery}
              </p>
            )}
          </div>

          {/* Quick Suggestions */}
          <div className="p-4 pt-0">
            <p className="text-xs text-muted-foreground mb-2">त्वरित प्रश्न:</p>
            <div className="flex flex-wrap gap-2">
              {['मौसम कैसा है?', 'कौन सी फसल बोएं?', 'मिट्टी की जांच']?.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => handleQuery(suggestion)}
                  className="text-xs bg-muted hover:bg-muted/80 text-muted-foreground px-2 py-1 rounded-full transition-agricultural"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default VoiceChatbot;