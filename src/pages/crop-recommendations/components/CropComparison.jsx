import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CropCard = ({ crop, onSelect, onCompare, isSelected, isComparing }) => {
  const getProfitabilityColor = (level) => {
    switch (level) {
      case 'high':
        return 'text-success';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-error';
      default:
        return 'text-muted-foreground';
    }
  };

  const getProfitabilityIcon = (level) => {
    switch (level) {
      case 'high':
        return 'TrendingUp';
      case 'medium':
        return 'Minus';
      case 'low':
        return 'TrendingDown';
      default:
        return 'Help';
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(amount);
  };

  return (
    <div className={`bg-card border rounded-agricultural shadow-agricultural transition-agricultural hover:shadow-agricultural-md ${
      isSelected ? 'ring-2 ring-primary' : ''
    } ${isComparing ? 'ring-2 ring-accent' : ''}`}>
      {/* Crop Image */}
      <div className="relative h-48 overflow-hidden rounded-t-agricultural">
        <Image
          src={crop?.image}
          alt={crop?.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm rounded-full px-2 py-1">
          <div className="flex items-center space-x-1">
            {[...Array(5)]?.map((_, i) => (
              <Icon
                key={i}
                name="Star"
                size={12}
                color={i < crop?.confidenceScore ? 'var(--color-warning)' : 'var(--color-muted)'}
                className={i < crop?.confidenceScore ? 'fill-current' : ''}
              />
            ))}
          </div>
        </div>
        {crop?.isRecommended && (
          <div className="absolute top-3 left-3 bg-success text-success-foreground px-2 py-1 rounded-full text-xs font-medium">
            AI सुझाव
          </div>
        )}
      </div>
      {/* Crop Details */}
      <div className="p-4">
        {/* Name and Local Name */}
        <div className="mb-3">
          <h3 className="font-heading font-semibold text-lg text-foreground">{crop?.name}</h3>
          <p className="text-sm text-muted-foreground">{crop?.localName}</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="text-center p-2 bg-muted/50 rounded-agricultural-sm">
            <Icon name="TrendingUp" size={16} className="mx-auto mb-1 text-success" />
            <p className="text-xs text-muted-foreground">उत्पादन</p>
            <p className="font-semibold text-sm">{crop?.expectedYield}</p>
          </div>
          <div className="text-center p-2 bg-muted/50 rounded-agricultural-sm">
            <Icon name="IndianRupee" size={16} className="mx-auto mb-1 text-primary" />
            <p className="text-xs text-muted-foreground">निवेश</p>
            <p className="font-semibold text-sm">{formatCurrency(crop?.investment)}</p>
          </div>
        </div>

        {/* Market Price Trend */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">बाजार भाव</span>
            <div className={`flex items-center space-x-1 ${getProfitabilityColor(crop?.profitability)}`}>
              <Icon name={getProfitabilityIcon(crop?.profitability)} size={14} />
              <span className="text-xs font-medium capitalize">{crop?.profitability}</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-semibold">{formatCurrency(crop?.currentPrice)}/क्विंटल</span>
            <span className={`text-xs ${crop?.priceChange >= 0 ? 'text-success' : 'text-error'}`}>
              {crop?.priceChange >= 0 ? '+' : ''}{crop?.priceChange}%
            </span>
          </div>
        </div>

        {/* Planting Season */}
        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={14} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">बुआई का समय</span>
          </div>
          <div className="flex flex-wrap gap-1">
            {crop?.plantingSeasons?.map((season, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full"
              >
                {season}
              </span>
            ))}
          </div>
        </div>

        {/* Environmental Suitability */}
        <div className="mb-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Thermometer" size={14} className="text-muted-foreground" />
            <span className="text-sm text-muted-foreground">उपयुक्तता</span>
          </div>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-center">
              <div className={`w-2 h-2 rounded-full mx-auto mb-1 ${
                crop?.suitability?.temperature >= 80 ? 'bg-success' : 
                crop?.suitability?.temperature >= 60 ? 'bg-warning' : 'bg-error'
              }`}></div>
              <span className="text-muted-foreground">तापमान</span>
            </div>
            <div className="text-center">
              <div className={`w-2 h-2 rounded-full mx-auto mb-1 ${
                crop?.suitability?.rainfall >= 80 ? 'bg-success' : 
                crop?.suitability?.rainfall >= 60 ? 'bg-warning' : 'bg-error'
              }`}></div>
              <span className="text-muted-foreground">बारिश</span>
            </div>
            <div className="text-center">
              <div className={`w-2 h-2 rounded-full mx-auto mb-1 ${
                crop?.suitability?.soil >= 80 ? 'bg-success' : 
                crop?.suitability?.soil >= 60 ? 'bg-warning' : 'bg-error'
              }`}></div>
              <span className="text-muted-foreground">मिट्टी</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant={isSelected ? "default" : "outline"}
            onClick={() => onSelect(crop)}
            className="flex-1"
            iconName="CheckCircle"
            iconPosition="left"
            iconSize={16}
          >
            {isSelected ? 'चुना गया' : 'चुनें'}
          </Button>
          <Button
            variant={isComparing ? "accent" : "ghost"}
            onClick={() => onCompare(crop)}
            iconName="BarChart3"
            iconSize={16}
          >
            तुलना
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CropCard;