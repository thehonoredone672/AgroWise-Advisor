import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';

const ResourceCalculator = ({ selectedCrop, farmSize, onResourceUpdate }) => {
  const [calculations, setCalculations] = useState({
    seeds: { quantity: 0, cost: 0 },
    fertilizer: { quantity: 0, cost: 0 },
    water: { quantity: 0, cost: 0 },
    pesticides: { quantity: 0, cost: 0 },
    labor: { days: 0, cost: 0 },
    total: 0
  });

  const [customFarmSize, setCustomFarmSize] = useState(farmSize || 1);

  // Resource requirements per acre for different crops
  const resourceData = {
    wheat: {
      seeds: { rate: 40, pricePerKg: 25 },
      fertilizer: { rate: 120, pricePerKg: 15 },
      water: { rate: 4500, pricePerLiter: 0.02 },
      pesticides: { rate: 2, pricePerKg: 450 },
      labor: { days: 25, pricePerDay: 300 }
    },
    rice: {
      seeds: { rate: 25, pricePerKg: 35 },
      fertilizer: { rate: 150, pricePerKg: 18 },
      water: { rate: 7000, pricePerLiter: 0.02 },
      pesticides: { rate: 1.5, pricePerKg: 520 },
      labor: { days: 35, pricePerDay: 300 }
    },
    maize: {
      seeds: { rate: 20, pricePerKg: 180 },
      fertilizer: { rate: 100, pricePerKg: 16 },
      water: { rate: 3500, pricePerLiter: 0.02 },
      pesticides: { rate: 1, pricePerKg: 380 },
      labor: { days: 20, pricePerDay: 300 }
    },
    sugarcane: {
      seeds: { rate: 3500, pricePerKg: 2 },
      fertilizer: { rate: 200, pricePerKg: 20 },
      water: { rate: 15000, pricePerLiter: 0.02 },
      pesticides: { rate: 3, pricePerKg: 600 },
      labor: { days: 45, pricePerDay: 300 }
    }
  };

  useEffect(() => {
    if (selectedCrop && resourceData?.[selectedCrop?.id]) {
      calculateResources();
    }
  }, [selectedCrop, customFarmSize]);

  const calculateResources = () => {
    const cropData = resourceData?.[selectedCrop?.id];
    if (!cropData) return;

    const newCalculations = {
      seeds: {
        quantity: Math.round(cropData?.seeds?.rate * customFarmSize),
        cost: Math.round(cropData?.seeds?.rate * customFarmSize * cropData?.seeds?.pricePerKg)
      },
      fertilizer: {
        quantity: Math.round(cropData?.fertilizer?.rate * customFarmSize),
        cost: Math.round(cropData?.fertilizer?.rate * customFarmSize * cropData?.fertilizer?.pricePerKg)
      },
      water: {
        quantity: Math.round(cropData?.water?.rate * customFarmSize),
        cost: Math.round(cropData?.water?.rate * customFarmSize * cropData?.water?.pricePerLiter)
      },
      pesticides: {
        quantity: Math.round(cropData?.pesticides?.rate * customFarmSize * 10) / 10,
        cost: Math.round(cropData?.pesticides?.rate * customFarmSize * cropData?.pesticides?.pricePerKg)
      },
      labor: {
        days: Math.round(cropData?.labor?.days * customFarmSize),
        cost: Math.round(cropData?.labor?.days * customFarmSize * cropData?.labor?.pricePerDay)
      }
    };

    newCalculations.total = newCalculations?.seeds?.cost + 
                           newCalculations?.fertilizer?.cost + 
                           newCalculations?.water?.cost + 
                           newCalculations?.pesticides?.cost + 
                           newCalculations?.labor?.cost;

    setCalculations(newCalculations);
    onResourceUpdate && onResourceUpdate(newCalculations);
  };

  const formatNumber = (num) => {
    return new Intl.NumberFormat('hi-IN')?.format(num);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('hi-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(amount);
  };

  if (!selectedCrop) {
    return (
      <div className="bg-card border-agricultural shadow-agricultural p-6 text-center">
        <Icon name="Calculator" size={48} className="mx-auto text-muted-foreground mb-4" />
        <p className="text-muted-foreground">
          संसाधन कैलकुलेटर का उपयोग करने के लिए पहले फसल चुनें
        </p>
      </div>
    );
  }

  return (
    <div className="bg-card border-agricultural shadow-agricultural p-6">
      <h2 className="text-xl font-heading font-semibold text-foreground mb-6 flex items-center">
        <Icon name="Calculator" size={24} className="mr-3 text-primary" />
        संसाधन कैलकुलेटर
      </h2>
      {/* Farm Size Input */}
      <div className="mb-6">
        <Input
          label="खेत का आकार (एकड़ में)"
          type="number"
          value={customFarmSize}
          onChange={(e) => setCustomFarmSize(parseFloat(e?.target?.value) || 1)}
          min="0.1"
          step="0.1"
          className="max-w-xs"
        />
      </div>
      {/* Resource Calculations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Seeds */}
        <div className="p-4 border border-border rounded-agricultural">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Icon name="Sprout" size={20} className="text-success" />
              <span className="font-medium text-foreground">बीज</span>
            </div>
            <span className="text-sm text-success font-medium">
              {formatCurrency(calculations?.seeds?.cost)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {formatNumber(calculations?.seeds?.quantity)} किलो आवश्यक
          </p>
        </div>

        {/* Fertilizer */}
        <div className="p-4 border border-border rounded-agricultural">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Icon name="Beaker" size={20} className="text-warning" />
              <span className="font-medium text-foreground">उर्वरक</span>
            </div>
            <span className="text-sm text-warning font-medium">
              {formatCurrency(calculations?.fertilizer?.cost)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {formatNumber(calculations?.fertilizer?.quantity)} किलो आवश्यक
          </p>
        </div>

        {/* Water */}
        <div className="p-4 border border-border rounded-agricultural">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Icon name="Droplets" size={20} className="text-blue-500" />
              <span className="font-medium text-foreground">पानी</span>
            </div>
            <span className="text-sm text-blue-500 font-medium">
              {formatCurrency(calculations?.water?.cost)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {formatNumber(calculations?.water?.quantity)} लीटर आवश्यक
          </p>
        </div>

        {/* Pesticides */}
        <div className="p-4 border border-border rounded-agricultural">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={20} className="text-error" />
              <span className="font-medium text-foreground">कीटनाशक</span>
            </div>
            <span className="text-sm text-error font-medium">
              {formatCurrency(calculations?.pesticides?.cost)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {calculations?.pesticides?.quantity} किलो आवश्यक
          </p>
        </div>

        {/* Labor */}
        <div className="p-4 border border-border rounded-agricultural md:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center space-x-2">
              <Icon name="Users" size={20} className="text-secondary" />
              <span className="font-medium text-foreground">श्रम</span>
            </div>
            <span className="text-sm text-secondary font-medium">
              {formatCurrency(calculations?.labor?.cost)}
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            {calculations?.labor?.days} दिन का काम आवश्यक
          </p>
        </div>
      </div>
      {/* Total Cost */}
      <div className="p-4 bg-primary/5 border border-primary/20 rounded-agricultural">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Icon name="IndianRupee" size={24} className="text-primary" />
            <span className="text-lg font-heading font-semibold text-foreground">
              कुल लागत
            </span>
          </div>
          <span className="text-2xl font-heading font-bold text-primary">
            {formatCurrency(calculations?.total)}
          </span>
        </div>
        <p className="text-sm text-muted-foreground mt-2">
          {customFarmSize} एकड़ खेत के लिए अनुमानित लागत
        </p>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-6">
        <Button
          variant="outline"
          onClick={() => window.print()}
          className="flex-1"
        >
          <Icon name="Printer" size={16} className="mr-2" />
          प्रिंट करें
        </Button>
        <Button
          variant="default"
          onClick={() => {
            const text = `${selectedCrop?.name} की खेती के लिए ${customFarmSize} एकड़ में कुल लागत: ${formatCurrency(calculations?.total)}`;
            if (navigator.share) {
              navigator.share({ text });
            } else {
              navigator.clipboard?.writeText(text);
              alert('लागत की जानकारी कॉपी हो गई');
            }
          }}
          className="flex-1"
        >
          <Icon name="Share" size={16} className="mr-2" />
          साझा करें
        </Button>
      </div>
    </div>
  );
};

export default ResourceCalculator;