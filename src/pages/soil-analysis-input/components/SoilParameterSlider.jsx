 import React from 'react';
import Icon from '../../../components/AppIcon';

const SoilParameterSlider = ({ 
  label, 
  value, 
  onChange, 
  min, 
  max, 
  step = 0.1, 
  unit, 
  icon, 
  description,
  colorIndicator = null 
}) => {
  const getSliderColor = () => {
    if (colorIndicator) {
      const percentage = ((value - min) / (max - min)) * 100;
      if (percentage < 33) return 'bg-error';
      if (percentage < 66) return 'bg-warning';
      return 'bg-success';
    }
    return 'bg-primary';
  };

  const getValueStatus = () => {
    if (!colorIndicator) return '';
    const percentage = ((value - min) / (max - min)) * 100;
    if (percentage < 33) return 'कम (Low)';
    if (percentage < 66) return 'मध्यम (Medium)';
    return 'अच्छा (Good)';
  };

  return (
    <div className="bg-card border border-border rounded-agricultural p-4 shadow-agricultural">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name={icon} size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">{label}</h3>
            {description && (
              <p className="text-sm text-muted-foreground">{description}</p>
            )}
          </div>
        </div>
        <div className="text-right">
          <div className="text-lg font-semibold text-foreground">
            {value}{unit}
          </div>
          {colorIndicator && (
            <div className={`text-xs font-medium ${
              getSliderColor() === 'bg-error' ? 'text-error' :
              getSliderColor() === 'bg-warning' ? 'text-warning' : 'text-success'
            }`}>
              {getValueStatus()}
            </div>
          )}
        </div>
      </div>
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e?.target?.value))}
          className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${((value - min) / (max - min)) * 100}%, var(--color-muted) ${((value - min) / (max - min)) * 100}%, var(--color-muted) 100%)`
          }}
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>{min}{unit}</span>
          <span>{max}{unit}</span>
        </div>
      </div>
    </div>
  );
};

export default SoilParameterSlider;