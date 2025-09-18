import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Select from '../../../components/ui/Select';

const LanguageSelector = ({ onLanguageChange, currentLanguage }) => {
  const [selectedLanguage, setSelectedLanguage] = useState(currentLanguage || 'hi');

  const languageOptions = [
    { 
      value: 'hi', 
      label: 'हिंदी', 
      description: 'Hindi - मुख्य भाषा'
    },
    { 
      value: 'en', 
      label: 'English', 
      description: 'English - Secondary'
    },
    { 
      value: 'nagpuri', 
      label: 'नागपुरी', 
      description: 'Nagpuri - स्थानीय भाषा'
    },
    { 
      value: 'khortha', 
      label: 'खोरठा', 
      description: 'Khortha - स्थानीय भाषा'
    },
    { 
      value: 'kurmali', 
      label: 'कुड़माली', 
      description: 'Kurmali - स्थानीय भाषा'
    }
  ];

  useEffect(() => {
    // Check localStorage for saved language preference
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage) {
      setSelectedLanguage(savedLanguage);
      onLanguageChange(savedLanguage);
    }
  }, [onLanguageChange]);

  const handleLanguageChange = (value) => {
    setSelectedLanguage(value);
    localStorage.setItem('selectedLanguage', value);
    onLanguageChange(value);
  };

  return (
    <div className="w-full max-w-xs">
      <div className="flex items-center space-x-2 mb-2">
        <Icon name="Languages" size={20} color="var(--color-primary)" />
        <span className="text-sm font-medium text-foreground">
          {selectedLanguage === 'hi' ? 'भाषा चुनें' : 'Select Language'}
        </span>
      </div>
      <Select
        options={languageOptions}
        value={selectedLanguage}
        onChange={handleLanguageChange}
        placeholder={selectedLanguage === 'hi' ? 'भाषा चुनें' : 'Choose Language'}
        className="w-full"
      />
    </div>
  );
};

export default LanguageSelector;