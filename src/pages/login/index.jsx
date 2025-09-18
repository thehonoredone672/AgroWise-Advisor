import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LanguageSelector from './components/LanguageSelector';
import WelcomeHeader from './components/WelcomeHeader';
import LoginForm from './components/LoginForm';
import TrustBadges from './components/TrustBadges';
import VoiceInputHandler from './components/VoiceInputHandler';

const Login = () => {
  const navigate = useNavigate();
  const [currentLanguage, setCurrentLanguage] = useState('hi');
  const [voiceHandler, setVoiceHandler] = useState(null);

  useEffect(() => {
    // Check if user is already logged in
    const userSession = localStorage.getItem('userSession');
    if (userSession) {
      navigate('/dashboard');
      return;
    }

    // Check for saved language preference
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage) {
      setCurrentLanguage(savedLanguage);
    }
  }, [navigate]);

  const handleLanguageChange = (language) => {
    setCurrentLanguage(language);
  };

  const handleVoiceInput = (field, callback) => {
    if (voiceHandler) {
      voiceHandler?.startVoiceInput(field);
    }
  };

  const handleVoiceResult = (field, result) => {
    // This would be called by the voice handler with the recognized text
    console.log(`Voice input for ${field}: ${result}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/20 to-primary/5">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-20 w-24 h-24 bg-secondary rounded-full blur-2xl"></div>
        <div className="absolute bottom-20 left-1/4 w-40 h-40 bg-accent rounded-full blur-3xl"></div>
      </div>
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header with Language Selector */}
        <header className="w-full p-4 sm:p-6">
          <div className="flex justify-between items-start max-w-6xl mx-auto">
            <div className="flex-1"></div>
            <LanguageSelector 
              onLanguageChange={handleLanguageChange}
              currentLanguage={currentLanguage}
            />
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
          <div className="w-full max-w-md space-y-8">
            {/* Welcome Header */}
            <WelcomeHeader currentLanguage={currentLanguage} />

            {/* Login Form Container */}
            <div className="bg-card border border-border rounded-2xl shadow-agricultural-lg p-6 sm:p-8">
              <LoginForm 
                currentLanguage={currentLanguage}
                onVoiceInput={handleVoiceInput}
              />
            </div>

            {/* Trust Badges */}
            <TrustBadges currentLanguage={currentLanguage} />

            {/* Mock Credentials Info */}
            <div className="bg-muted/30 border border-border/50 rounded-agricultural p-4">
              <h4 className="text-sm font-semibold text-foreground mb-2">
                {currentLanguage === 'hi' ? 'परीक्षण के लिए:' : 'For Testing:'}
              </h4>
              <div className="space-y-2 text-xs text-muted-foreground">
                <div>
                  <span className="font-medium">
                    {currentLanguage === 'hi' ? 'किसान:' : 'Farmer:'}
                  </span> 9876543210 / farmer123
                </div>
                <div>
                  <span className="font-medium">
                    {currentLanguage === 'hi' ? 'विशेषज्ञ:' : 'Expert:'}
                  </span> expert@agri.gov.in / expert456
                </div>
                <div>
                  <span className="font-medium">
                    {currentLanguage === 'hi' ? 'प्रशासक:' : 'Admin:'}
                  </span> admin / admin789
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="w-full p-4 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date()?.getFullYear()} AgriCrop Advisor. 
            {currentLanguage === 'hi' ?' झारखंड सरकार के सहयोग से।' :' Powered by Government of Jharkhand.'
            }
          </p>
        </footer>
      </div>
      {/* Voice Input Handler */}
      <VoiceInputHandler
        currentLanguage={currentLanguage}
        onVoiceResult={handleVoiceResult}
      />
    </div>
  );
};

export default Login;