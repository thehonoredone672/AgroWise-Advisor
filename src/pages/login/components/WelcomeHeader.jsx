import React from 'react';
import Icon from '../../../components/AppIcon';


const WelcomeHeader = ({ currentLanguage }) => {
  const getLocalizedText = (key) => {
    const texts = {
      hi: {
        welcome: 'स्वागत है',
        appName: 'एग्रीक्रॉप सलाहकार',
        tagline: 'स्मार्ट खेती के लिए आपका साथी',
        subtitle: 'अपने खेत के लिए सबसे अच्छी सलाह पाएं',
        loginPrompt: 'अपने खाते में लॉगिन करें'
      },
      en: {
        welcome: 'Welcome to',
        appName: 'AgriCrop Advisor',
        tagline: 'Your Smart Farming Companion',
        subtitle: 'Get the best advice for your farm',
        loginPrompt: 'Login to your account'
      }
    };
    return texts?.[currentLanguage]?.[key] || texts?.en?.[key];
  };

  const getCurrentGreeting = () => {
    const hour = new Date()?.getHours();
    if (currentLanguage === 'hi') {
      if (hour < 12) return 'सुप्रभात';
      if (hour < 17) return 'नमस्कार';
      return 'शुभ संध्या';
    } else {
      if (hour < 12) return 'Good Morning';
      if (hour < 17) return 'Good Afternoon';
      return 'Good Evening';
    }
  };

  return (
    <div className="text-center space-y-6 mb-8">
      {/* App Logo and Branding */}
      <div className="flex flex-col items-center space-y-4">
        <div className="relative">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center shadow-agricultural-lg">
            <Icon name="Wheat" size={40} color="white" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center border-2 border-background">
            <Icon name="Sparkles" size={16} color="white" />
          </div>
        </div>
        
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
            {getLocalizedText('appName')}
          </h1>
          <p className="text-sm text-muted-foreground font-medium">
            {getLocalizedText('tagline')}
          </p>
        </div>
      </div>

      {/* Greeting and Welcome Message */}
      <div className="space-y-3">
        <div className="flex items-center justify-center space-x-2">
          <Icon name="Sun" size={20} color="var(--color-accent)" />
          <span className="text-lg font-semibold text-accent">
            {getCurrentGreeting()}
          </span>
        </div>
        
        <div className="space-y-1">
          <p className="text-base font-medium text-foreground">
            {getLocalizedText('welcome')}
          </p>
          <p className="text-sm text-muted-foreground">
            {getLocalizedText('subtitle')}
          </p>
        </div>
      </div>

      {/* Visual Farming Elements */}
      <div className="flex items-center justify-center space-x-6 py-4">
        <div className="flex items-center space-x-2 text-success">
          <Icon name="Sprout" size={18} />
          <span className="text-xs font-medium">
            {currentLanguage === 'hi' ? 'फसल सलाह' : 'Crop Advice'}
          </span>
        </div>
        <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
        <div className="flex items-center space-x-2 text-primary">
          <Icon name="CloudSun" size={18} />
          <span className="text-xs font-medium">
            {currentLanguage === 'hi' ? 'मौसम जानकारी' : 'Weather Info'}
          </span>
        </div>
        <div className="w-1 h-1 bg-muted-foreground rounded-full"></div>
        <div className="flex items-center space-x-2 text-secondary">
          <Icon name="TrendingUp" size={18} />
          <span className="text-xs font-medium">
            {currentLanguage === 'hi' ? 'बेहतर उत्पादन' : 'Better Yield'}
          </span>
        </div>
      </div>

      {/* Login Prompt */}
      <div className="p-4 bg-muted/30 rounded-agricultural border border-border/50">
        <p className="text-sm font-medium text-foreground">
          {getLocalizedText('loginPrompt')}
        </p>
      </div>
    </div>
  );
};

export default WelcomeHeader;