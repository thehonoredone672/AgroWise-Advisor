import React from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const EnvironmentalFactors = ({ factors, onFactorChange, onAnalyze }) => {
  const soilTypeOptions = [
    { value: 'clay', label: 'चिकनी मिट्टी (Clay)' },
    { value: 'sandy', label: 'रेतीली मिट्टी (Sandy)' },
    { value: 'loamy', label: 'दोमट मिट्टी (Loamy)' },
    { value: 'black', label: 'काली मिट्टी (Black Cotton)' },
    { value: 'red', label: 'लाल मिट्टी (Red Soil)' }
  ];

  const farmSizeOptions = [
    { value: 'small', label: '1 एकड़ से कम (< 1 Acre)' },
    { value: 'medium', label: '1-5 एकड़ (1-5 Acres)' },
    { value: 'large', label: '5-10 एकड़ (5-10 Acres)' },
    { value: 'very-large', label: '10+ एकड़ (10+ Acres)' }
  ];

  const irrigationOptions = [
    { value: 'rain-fed', label: 'बारिश पर निर्भर (Rain-fed)' },
    { value: 'well', label: 'कुआं (Well)' },
    { value: 'borewell', label: 'बोरवेल (Borewell)' },
    { value: 'canal', label: 'नहर (Canal)' },
    { value: 'drip', label: 'ड्रिप सिंचाई (Drip)' }
  ];

  const handleSliderChange = (field, value) => {
    onFactorChange(field, value);
  };

  return (
    <div className="bg-card border rounded-agricultural shadow-agricultural p-6">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
          <Icon name="Settings" size={20} className="text-primary" />
        </div>
        <div>
          <h2 className="font-heading font-semibold text-xl text-foreground">
            पर्यावरणीय कारक
          </h2>
          <p className="text-sm text-muted-foreground">
            अपने खेत की जानकारी दें
          </p>
        </div>
      </div>
      <div className="space-y-6">
        {/* Soil pH */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-foreground flex items-center space-x-2">
              <Icon name="TestTube" size={16} className="text-muted-foreground" />
              <span>मिट्टी का pH स्तर</span>
            </label>
            <span className="text-sm font-semibold text-primary">
              {factors?.soilPH}
            </span>
          </div>
          <div className="relative">
            <input
              type="range"
              min="4"
              max="9"
              step="0.1"
              value={factors?.soilPH}
              onChange={(e) => handleSliderChange('soilPH', parseFloat(e?.target?.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>अम्लीय (4)</span>
              <span>तटस्थ (7)</span>
              <span>क्षारीय (9)</span>
            </div>
          </div>
        </div>

        {/* Temperature Range */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-foreground flex items-center space-x-2">
              <Icon name="Thermometer" size={16} className="text-muted-foreground" />
              <span>औसत तापमान (°C)</span>
            </label>
            <span className="text-sm font-semibold text-primary">
              {factors?.temperature}°C
            </span>
          </div>
          <div className="relative">
            <input
              type="range"
              min="10"
              max="45"
              step="1"
              value={factors?.temperature}
              onChange={(e) => handleSliderChange('temperature', parseInt(e?.target?.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>ठंडा (10°C)</span>
              <span>मध्यम (25°C)</span>
              <span>गर्म (45°C)</span>
            </div>
          </div>
        </div>

        {/* Rainfall */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-foreground flex items-center space-x-2">
              <Icon name="CloudRain" size={16} className="text-muted-foreground" />
              <span>वार्षिक बारिश (mm)</span>
            </label>
            <span className="text-sm font-semibold text-primary">
              {factors?.rainfall}mm
            </span>
          </div>
          <div className="relative">
            <input
              type="range"
              min="200"
              max="2000"
              step="50"
              value={factors?.rainfall}
              onChange={(e) => handleSliderChange('rainfall', parseInt(e?.target?.value))}
              className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>कम (200mm)</span>
              <span>मध्यम (1000mm)</span>
              <span>अधिक (2000mm)</span>
            </div>
          </div>
        </div>

        {/* Soil Type */}
        <Select
          label="मिट्टी का प्रकार"
          options={soilTypeOptions}
          value={factors?.soilType}
          onChange={(value) => onFactorChange('soilType', value)}
          placeholder="मिट्टी का प्रकार चुनें"
          className="mb-4"
        />

        {/* Farm Size */}
        <Select
          label="खेत का आकार"
          options={farmSizeOptions}
          value={factors?.farmSize}
          onChange={(value) => onFactorChange('farmSize', value)}
          placeholder="खेत का आकार चुनें"
          className="mb-4"
        />

        {/* Irrigation */}
        <Select
          label="सिंचाई की व्यवस्था"
          options={irrigationOptions}
          value={factors?.irrigation}
          onChange={(value) => onFactorChange('irrigation', value)}
          placeholder="सिंचाई का तरीका चुनें"
          className="mb-4"
        />

        {/* Budget */}
        <Input
          label="बजट (₹)"
          type="number"
          placeholder="कुल निवेश राशि"
          value={factors?.budget}
          onChange={(e) => onFactorChange('budget', e?.target?.value)}
          description="प्रति एकड़ निवेश की राशि"
          className="mb-4"
        />

        {/* Location */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="जिला"
            type="text"
            placeholder="आपका जिला"
            value={factors?.district}
            onChange={(e) => onFactorChange('district', e?.target?.value)}
          />
          <Input
            label="ब्लॉक/तहसील"
            type="text"
            placeholder="ब्लॉक का नाम"
            value={factors?.block}
            onChange={(e) => onFactorChange('block', e?.target?.value)}
          />
        </div>
      </div>
      {/* Analyze Button */}
      <div className="mt-8 pt-6 border-t border-border">
        <button
          onClick={onAnalyze}
          className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-agricultural font-medium hover:bg-primary/90 transition-agricultural flex items-center justify-center space-x-2"
        >
          <Icon name="Zap" size={20} />
          <span>AI विश्लेषण करें</span>
        </button>
        <p className="text-xs text-muted-foreground text-center mt-2">
          आपकी जानकारी के आधार पर सबसे अच्छी फसल सुझाएंगे
        </p>
      </div>
    </div>
  );
};

export default EnvironmentalFactors;