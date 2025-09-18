import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencyContacts = () => {
  const [activeCategory, setActiveCategory] = useState('experts');

  const emergencyContacts = {
    experts: [
      {
        id: 1,
        name: 'डॉ. राम प्रसाद शर्मा',
        designation: 'कृषि विशेषज्ञ',
        specialization: 'फसल रोग विशेषज्ञ',
        phone: '+91-9876543210',
        email: 'rpsharma@agri.jharkhand.gov.in',
        location: 'रांची, झारखंड',
        availability: 'सुबह 9 बजे से शाम 6 बजे तक',
        languages: ['हिंदी', 'अंग्रेजी', 'नागपुरी'],
        rating: 4.8,
        experience: '15 साल का अनुभव'
      },
      {
        id: 2,
        name: 'डॉ. सुनीता देवी',
        designation: 'मृदा विशेषज्ञ',
        specialization: 'मिट्टी परीक्षण और सुधार',
        phone: '+91-9876543211',
        email: 'sunita.devi@agri.jharkhand.gov.in',
        location: 'धनबाद, झारखंड',
        availability: 'सुबह 10 बजे से शाम 5 बजे तक',
        languages: ['हिंदी', 'बंगाली', 'कुरमाली'],
        rating: 4.9,
        experience: '12 साल का अनुभव'
      },
      {
        id: 3,
        name: 'प्रो. अजय कुमार सिंह',
        designation: 'कृषि इंजीनियर',
        specialization: 'सिंचाई और मशीनरी',
        phone: '+91-9876543212',
        email: 'ajay.singh@agri.jharkhand.gov.in',
        location: 'जमशेदपुर, झारखंड',
        availability: '24/7 आपातकाल के लिए',
        languages: ['हिंदी', 'अंग्रेजी'],
        rating: 4.7,
        experience: '18 साल का अनुभव'
      }
    ],
    helplines: [
      {
        id: 1,
        name: 'किसान कॉल सेंटर',
        phone: '1800-180-1551',
        description: '24x7 निःशुल्क कृषि सलाह',
        type: 'toll-free',
        languages: ['हिंदी', 'अंग्रेजी', 'स्थानीय भाषाएं']
      },
      {
        id: 2,
        name: 'झारखंड कृषि विभाग',
        phone: '0651-2446066',
        description: 'राज्य कृषि विभाग हेल्पलाइन',
        type: 'government',
        languages: ['हिंदी', 'नागपुरी', 'खोरठा']
      },
      {
        id: 3,
        name: 'मौसम आपातकाल',
        phone: '1077',
        description: 'मौसम संबंधी आपातकाल के लिए',
        type: 'emergency',
        languages: ['हिंदी', 'अंग्रेजी']
      },
      {
        id: 4,
        name: 'फसल बीमा हेल्पलाइन',
        phone: '1800-200-7710',
        description: 'प्रधानमंत्री फसल बीमा योजना',
        type: 'insurance',
        languages: ['हिंदी', 'अंग्रेजी']
      }
    ],
    veterinary: [
      {
        id: 1,
        name: 'डॉ. मनोज कुमार',
        designation: 'पशु चिकित्सक',
        specialization: 'पशु रोग विशेषज्ञ',
        phone: '+91-9876543213',
        location: 'रांची, झारखंड',
        availability: 'सुबह 8 बजे से रात 8 बजे तक',
        emergency: true
      },
      {
        id: 2,
        name: 'पशु चिकित्सा हेल्पलाइन',
        phone: '1962',
        description: 'राष्ट्रीय पशु रोग नियंत्रण कार्यक्रम',
        type: 'helpline',
        availability: '24x7'
      }
    ]
  };

  const categories = [
    { id: 'experts', label: 'कृषि विशेषज्ञ', icon: 'UserCheck' },
    { id: 'helplines', label: 'हेल्पलाइन', icon: 'Phone' },
    { id: 'veterinary', label: 'पशु चिकित्सा', icon: 'Heart' }
  ];

  const handleCall = (phone) => {
    window.open(`tel:${phone}`);
  };

  const handleEmail = (email) => {
    window.open(`mailto:${email}`);
  };

  const getContactTypeIcon = (type) => {
    const iconMap = {
      'toll-free': 'PhoneCall',
      'government': 'Building',
      'emergency': 'AlertTriangle',
      'insurance': 'Shield',
      'helpline': 'Headphones'
    };
    return iconMap?.[type] || 'Phone';
  };

  const getContactTypeColor = (type) => {
    const colorMap = {
      'toll-free': 'text-success',
      'government': 'text-primary',
      'emergency': 'text-error',
      'insurance': 'text-warning',
      'helpline': 'text-blue-500'
    };
    return colorMap?.[type] || 'text-muted-foreground';
  };

  return (
    <div className="bg-card border-agricultural shadow-agricultural p-6">
      <h2 className="text-xl font-heading font-semibold text-foreground mb-6 flex items-center">
        <Icon name="Phone" size={24} className="mr-3 text-error" />
        आपातकालीन संपर्क
      </h2>
      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories?.map((category) => (
          <Button
            key={category?.id}
            variant={activeCategory === category?.id ? "default" : "outline"}
            size="sm"
            onClick={() => setActiveCategory(category?.id)}
            className="flex items-center space-x-2"
          >
            <Icon name={category?.icon} size={16} />
            <span>{category?.label}</span>
          </Button>
        ))}
      </div>
      {/* Experts */}
      {activeCategory === 'experts' && (
        <div className="space-y-4">
          {emergencyContacts?.experts?.map((expert) => (
            <div key={expert?.id} className="p-4 border border-border rounded-agricultural hover:shadow-agricultural-md transition-agricultural">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-foreground mb-1">
                    {expert?.name}
                  </h3>
                  <p className="text-sm text-primary font-medium mb-1">
                    {expert?.designation}
                  </p>
                  <p className="text-sm text-muted-foreground mb-2">
                    {expert?.specialization}
                  </p>
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <span className="flex items-center">
                      <Icon name="MapPin" size={12} className="mr-1" />
                      {expert?.location}
                    </span>
                    <span className="flex items-center">
                      <Icon name="Star" size={12} className="mr-1 text-yellow-500" />
                      {expert?.rating}
                    </span>
                  </div>
                </div>
                <div className="flex flex-col space-y-2">
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => handleCall(expert?.phone)}
                  >
                    <Icon name="Phone" size={14} className="mr-1" />
                    कॉल करें
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleEmail(expert?.email)}
                  >
                    <Icon name="Mail" size={14} className="mr-1" />
                    ईमेल
                  </Button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">
                    <Icon name="Clock" size={14} className="inline mr-1" />
                    {expert?.availability}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">
                    <Icon name="Languages" size={14} className="inline mr-1" />
                    {expert?.languages?.join(', ')}
                  </p>
                </div>
                <div className="md:col-span-2">
                  <p className="text-muted-foreground">
                    <Icon name="Award" size={14} className="inline mr-1" />
                    {expert?.experience}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Helplines */}
      {activeCategory === 'helplines' && (
        <div className="space-y-4">
          {emergencyContacts?.helplines?.map((helpline) => (
            <div key={helpline?.id} className="p-4 border border-border rounded-agricultural hover:shadow-agricultural-md transition-agricultural">
              <div className="flex items-center justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <Icon 
                    name={getContactTypeIcon(helpline?.type)} 
                    size={24} 
                    className={getContactTypeColor(helpline?.type)}
                  />
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-foreground mb-1">
                      {helpline?.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-2">
                      {helpline?.description}
                    </p>
                    <p className="text-lg font-mono font-bold text-primary">
                      {helpline?.phone}
                    </p>
                    {helpline?.languages && (
                      <p className="text-xs text-muted-foreground mt-1">
                        भाषाएं: {helpline?.languages?.join(', ')}
                      </p>
                    )}
                  </div>
                </div>
                <Button
                  variant="default"
                  onClick={() => handleCall(helpline?.phone)}
                >
                  <Icon name="Phone" size={16} className="mr-2" />
                  कॉल करें
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Veterinary */}
      {activeCategory === 'veterinary' && (
        <div className="space-y-4">
          {emergencyContacts?.veterinary?.map((vet) => (
            <div key={vet?.id} className="p-4 border border-border rounded-agricultural hover:shadow-agricultural-md transition-agricultural">
              <div className="flex items-center justify-between">
                <div className="flex items-start space-x-3 flex-1">
                  <Icon name="Heart" size={24} className="text-error" />
                  <div className="flex-1">
                    <h3 className="font-heading font-semibold text-foreground mb-1">
                      {vet?.name}
                    </h3>
                    {vet?.designation && (
                      <p className="text-sm text-primary font-medium mb-1">
                        {vet?.designation}
                      </p>
                    )}
                    {vet?.specialization && (
                      <p className="text-sm text-muted-foreground mb-2">
                        {vet?.specialization}
                      </p>
                    )}
                    {vet?.description && (
                      <p className="text-sm text-muted-foreground mb-2">
                        {vet?.description}
                      </p>
                    )}
                    <p className="text-lg font-mono font-bold text-primary">
                      {vet?.phone}
                    </p>
                    {vet?.availability && (
                      <p className="text-xs text-muted-foreground mt-1">
                        <Icon name="Clock" size={12} className="inline mr-1" />
                        {vet?.availability}
                      </p>
                    )}
                    {vet?.emergency && (
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-error/10 text-error mt-2">
                        <Icon name="AlertTriangle" size={12} className="mr-1" />
                        आपातकालीन सेवा
                      </span>
                    )}
                  </div>
                </div>
                <Button
                  variant="default"
                  onClick={() => handleCall(vet?.phone)}
                >
                  <Icon name="Phone" size={16} className="mr-2" />
                  कॉल करें
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Emergency Note */}
      <div className="mt-6 p-4 bg-error/5 border border-error/20 rounded-agricultural">
        <div className="flex items-start space-x-3">
          <Icon name="AlertTriangle" size={20} className="text-error flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-error mb-1">आपातकालीन नोट</h4>
            <p className="text-sm text-foreground">
              गंभीर आपातकाल की स्थिति में तुरंत संबंधित विशेषज्ञ या हेल्पलाइन से संपर्क करें। 
              सभी सेवाएं निःशुल्क हैं और किसानों की सहायता के लिए उपलब्ध हैं।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmergencyContacts;