import React from 'react';
import Icon from '../../../components/AppIcon';


const TrustBadges = ({ currentLanguage }) => {
  const getLocalizedText = (key) => {
    const texts = {
      hi: {
        govEndorsed: 'झारखंड सरकार द्वारा समर्थित',
        trustedBy: 'द्वारा भरोसा किया गया',
        farmers: '50,000+ किसान',
        secure: 'सुरक्षित और विश्वसनीय',
        support: '24/7 सहायता उपलब्ध'
      },
      en: {
        govEndorsed: 'Endorsed by Jharkhand Government',
        trustedBy: 'Trusted by',
        farmers: '50,000+ Farmers',
        secure: 'Secure & Reliable',
        support: '24/7 Support Available'
      }
    };
    return texts?.[currentLanguage]?.[key] || texts?.en?.[key];
  };

  const trustIndicators = [
    {
      icon: 'Shield',
      title: getLocalizedText('govEndorsed'),
      color: 'var(--color-success)'
    },
    {
      icon: 'Users',
      title: `${getLocalizedText('trustedBy')} ${getLocalizedText('farmers')}`,
      color: 'var(--color-primary)'
    },
    {
      icon: 'Lock',
      title: getLocalizedText('secure'),
      color: 'var(--color-secondary)'
    },
    {
      icon: 'Headphones',
      title: getLocalizedText('support'),
      color: 'var(--color-accent)'
    }
  ];

  return (
    <div className="w-full max-w-md space-y-4">
      {/* Government Logo Section */}
      <div className="flex items-center justify-center space-x-4 p-4 bg-success/5 border border-success/20 rounded-agricultural">
        <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
          <Icon name="Award" size={24} color="var(--color-success)" />
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold text-success">
            {getLocalizedText('govEndorsed')}
          </p>
          <p className="text-xs text-muted-foreground">
            {currentLanguage === 'hi' ? 'कृषि विभाग, झारखंड' : 'Agriculture Dept, Jharkhand'}
          </p>
        </div>
      </div>
      {/* Trust Indicators Grid */}
      <div className="grid grid-cols-2 gap-3">
        {trustIndicators?.map((indicator, index) => (
          <div
            key={index}
            className="flex items-center space-x-2 p-3 bg-muted/30 rounded-agricultural border border-border/50"
          >
            <Icon 
              name={indicator?.icon} 
              size={18} 
              color={indicator?.color}
            />
            <span className="text-xs font-medium text-foreground leading-tight">
              {indicator?.title}
            </span>
          </div>
        ))}
      </div>
      {/* Partner Logos */}
      <div className="flex items-center justify-center space-x-6 py-4 border-t border-border/30">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="Wheat" size={16} color="var(--color-primary)" />
          </div>
          <span className="text-xs text-muted-foreground">
            {currentLanguage === 'hi' ? 'कृषि विश्वविद्यालय' : 'Agri University'}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-secondary/10 rounded-full flex items-center justify-center">
            <Icon name="Building2" size={16} color="var(--color-secondary)" />
          </div>
          <span className="text-xs text-muted-foreground">
            {currentLanguage === 'hi' ? 'कृषि बैंक' : 'Agri Bank'}
          </span>
        </div>
      </div>
      {/* Security Notice */}
      <div className="text-center p-3 bg-muted/20 rounded-agricultural">
        <div className="flex items-center justify-center space-x-2 mb-1">
          <Icon name="ShieldCheck" size={16} color="var(--color-success)" />
          <span className="text-xs font-medium text-success">
            {currentLanguage === 'hi' ? 'डेटा सुरक्षित है' : 'Data Protected'}
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          {currentLanguage === 'hi' ?'आपकी व्यक्तिगत जानकारी पूर्णतः सुरक्षित है' :'Your personal information is completely secure'
          }
        </p>
      </div>
    </div>
  );
};

export default TrustBadges;