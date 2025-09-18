import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const LanguageCard = ({ 
  language, 
  isSelected, 
  onSelect, 
  onVoicePreview, 
  isVoiceEnabled 
}) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleVoicePreview = async (e) => {
    e?.stopPropagation();
    if (isPlaying) return;
    
    setIsPlaying(true);
    onVoicePreview(language?.sampleText, language?.code);
    
    // Reset playing state after a delay
    setTimeout(() => {
      setIsPlaying(false);
    }, 3000);
  };

  const handleCardClick = () => {
    onSelect(language?.code);
  };

  return (
    <div
      onClick={handleCardClick}
      className={`
        relative bg-white rounded-xl border-2 p-6 cursor-pointer transition-all duration-300 hover:shadow-lg transform hover:scale-105
        ${isSelected 
          ? 'border-green-500 shadow-lg ring-4 ring-green-100' 
          : 'border-gray-200 hover:border-green-300'
        }
      `}
    >
      {/* Selection Indicator */}
      {isSelected && (
        <div className="absolute top-3 right-3 bg-green-500 rounded-full p-1">
          <Icon name="Check" size={16} color="white" />
        </div>
      )}
      {/* Language Symbol and Flag */}
      <div className="flex justify-between items-start mb-4">
        <div className="text-3xl">{language?.symbol}</div>
        <div className="text-2xl">{language?.flag}</div>
      </div>
      {/* Language Name */}
      <div className="mb-3">
        <h3 className="text-xl font-bold text-gray-800 mb-1">
          {language?.name}
        </h3>
        <p className="text-sm text-gray-600 font-medium">
          {language?.englishName}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          {language?.region}
        </p>
      </div>
      {/* Sample Text */}
      <div className="mb-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-700 text-center">
          "{language?.sampleText}"
        </p>
      </div>
      {/* Voice Preview Button */}
      {isVoiceEnabled && (
        <div className="flex justify-center">
          <button
            onClick={handleVoicePreview}
            disabled={isPlaying}
            className={`
              flex items-center space-x-2 px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200
              ${isPlaying
                ? 'bg-green-200 text-green-800 cursor-wait' :'bg-green-100 hover:bg-green-200 text-green-700 hover:text-green-800'
              }
            `}
          >
            <Icon 
              name={isPlaying ? "Volume2" : "VolumeX"} 
              size={16} 
              className={isPlaying ? "animate-pulse" : ""} 
            />
            <span>
              {isPlaying ? 'Playing...' : 'Listen'}
            </span>
          </button>
        </div>
      )}
      {/* Agricultural Pattern Border */}
      <div className="absolute inset-0 rounded-xl border-2 border-transparent bg-gradient-to-r from-green-400 to-emerald-400 opacity-0 transition-opacity duration-300 hover:opacity-20 pointer-events-none" />
    </div>
  );
};

export default LanguageCard;