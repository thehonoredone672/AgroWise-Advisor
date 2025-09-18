import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CostCalculator = ({ soilData, farmSize = 1 }) => {
  const [calculations, setCalculations] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  // Mock fertilizer and amendment prices (INR per kg/unit)
  const prices = {
    lime: 8, // चूना
    urea: 6, // यूरिया
    dap: 25, // DAP
    mop: 18, // MOP (Potash)
    organicManure: 5, // जैविक खाद
    gypsum: 12, // जिप्सम
    sulphur: 15, // सल्फर
    micronutrients: 120, // सूक्ष्म पोषक तत्व (per kg)
    soilConditioner: 35 // मिट्टी सुधारक
  };

  // Calculate requirements based on soil parameters
  useEffect(() => {
    if (soilData && Object.keys(soilData)?.length > 0) {
      calculateRequirements();
    }
  }, [soilData, farmSize]);

  const calculateRequirements = () => {
    const requirements = [];
    let totalCost = 0;

    // pH correction
    if (soilData?.ph < 6.0) {
      const limeNeeded = Math.round((6.5 - soilData?.ph) * 200 * farmSize); // kg
      const limeCost = limeNeeded * prices?.lime;
      requirements?.push({
        item: 'चूना (Lime)',
        quantity: limeNeeded,
        unit: 'kg',
        pricePerUnit: prices?.lime,
        totalCost: limeCost,
        purpose: 'pH बढ़ाने के लिए',
        icon: 'Beaker'
      });
      totalCost += limeCost;
    } else if (soilData?.ph > 8.0) {
      const gypsumNeeded = Math.round((soilData?.ph - 7.5) * 150 * farmSize); // kg
      const gypsumCost = gypsumNeeded * prices?.gypsum;
      requirements?.push({
        item: 'जिप्सम (Gypsum)',
        quantity: gypsumNeeded,
        unit: 'kg',
        pricePerUnit: prices?.gypsum,
        totalCost: gypsumCost,
        purpose: 'pH कम करने के लिए',
        icon: 'Beaker'
      });
      totalCost += gypsumCost;
    }

    // Nitrogen requirement
    if (soilData?.nitrogen < 280) {
      const nitrogenDeficit = 280 - soilData?.nitrogen;
      const ureaNeeded = Math.round((nitrogenDeficit * 2.17 * farmSize) / 100); // kg
      const ureaCost = ureaNeeded * prices?.urea;
      requirements?.push({
        item: 'यूरिया (Urea)',
        quantity: ureaNeeded,
        unit: 'kg',
        pricePerUnit: prices?.urea,
        totalCost: ureaCost,
        purpose: 'नाइट्रोजन की कमी के लिए',
        icon: 'Leaf'
      });
      totalCost += ureaCost;
    }

    // Phosphorus requirement
    if (soilData?.phosphorus < 50) {
      const phosphorusDeficit = 50 - soilData?.phosphorus;
      const dapNeeded = Math.round((phosphorusDeficit * 2.17 * farmSize) / 100); // kg
      const dapCost = dapNeeded * prices?.dap;
      requirements?.push({
        item: 'DAP',
        quantity: dapNeeded,
        unit: 'kg',
        pricePerUnit: prices?.dap,
        totalCost: dapCost,
        purpose: 'फास्फोरस की कमी के लिए',
        icon: 'Zap'
      });
      totalCost += dapCost;
    }

    // Potassium requirement
    if (soilData?.potassium < 300) {
      const potassiumDeficit = 300 - soilData?.potassium;
      const mopNeeded = Math.round((potassiumDeficit * 1.67 * farmSize) / 100); // kg
      const mopCost = mopNeeded * prices?.mop;
      requirements?.push({
        item: 'MOP (पोटाश)',
        quantity: mopNeeded,
        unit: 'kg',
        pricePerUnit: prices?.mop,
        totalCost: mopCost,
        purpose: 'पोटेशियम की कमी के लिए',
        icon: 'Zap'
      });
      totalCost += mopCost;
    }

    // Organic matter
    if (soilData?.organicMatter < 3.0) {
      const organicNeeded = Math.round((3.0 - soilData?.organicMatter) * 1000 * farmSize); // kg
      const organicCost = organicNeeded * prices?.organicManure;
      requirements?.push({
        item: 'जैविक खाद (Organic Manure)',
        quantity: organicNeeded,
        unit: 'kg',
        pricePerUnit: prices?.organicManure,
        totalCost: organicCost,
        purpose: 'जैविक पदार्थ बढ़ाने के लिए',
        icon: 'Recycle'
      });
      totalCost += organicCost;
    }

    // Micronutrients (general recommendation)
    const micronutrientNeeded = Math.round(5 * farmSize); // kg
    const micronutrientCost = micronutrientNeeded * prices?.micronutrients;
    requirements?.push({
      item: 'सूक्ष्म पोषक तत्व (Micronutrients)',
      quantity: micronutrientNeeded,
      unit: 'kg',
      pricePerUnit: prices?.micronutrients,
      totalCost: micronutrientCost,
      purpose: 'संपूर्ण पोषण के लिए',
      icon: 'Sparkles'
    });
    totalCost += micronutrientCost;

    setCalculations({
      requirements,
      totalCost,
      farmSize,
      costPerAcre: Math.round(totalCost / farmSize)
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('hi-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    })?.format(amount);
  };

  if (!calculations) {
    return (
      <div className="bg-card border border-border rounded-agricultural p-4 shadow-agricultural">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Calculator" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">
              लागत कैलकुलेटर (Cost Calculator)
            </h3>
            <p className="text-sm text-muted-foreground">
              पहले मिट्टी की जानकारी भरें
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-agricultural p-4 shadow-agricultural">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-accent/10 rounded-lg flex items-center justify-center">
            <Icon name="Calculator" size={20} color="var(--color-accent)" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">
              लागत कैलकुलेटर (Cost Calculator)
            </h3>
            <p className="text-sm text-muted-foreground">
              मिट्टी सुधार की अनुमानित लागत
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowDetails(!showDetails)}
          iconName={showDetails ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
        >
          {showDetails ? 'छुपाएं' : 'विवरण'}
        </Button>
      </div>
      {/* Cost Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div className="p-4 bg-primary/5 border border-primary/20 rounded-agricultural text-center">
          <div className="text-2xl font-bold text-primary">
            {formatCurrency(calculations?.totalCost)}
          </div>
          <div className="text-sm text-muted-foreground">कुल लागत</div>
        </div>
        <div className="p-4 bg-secondary/5 border border-secondary/20 rounded-agricultural text-center">
          <div className="text-2xl font-bold text-secondary">
            {formatCurrency(calculations?.costPerAcre)}
          </div>
          <div className="text-sm text-muted-foreground">प्रति एकड़</div>
        </div>
        <div className="p-4 bg-success/5 border border-success/20 rounded-agricultural text-center">
          <div className="text-2xl font-bold text-success">
            {calculations?.farmSize}
          </div>
          <div className="text-sm text-muted-foreground">एकड़ खेत</div>
        </div>
      </div>
      {showDetails && (
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">आवश्यक सामग्री:</h4>
          {calculations?.requirements?.map((req, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-muted/30 rounded-agricultural-sm">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                  <Icon name={req?.icon} size={16} color="var(--color-primary)" />
                </div>
                <div>
                  <h5 className="font-medium text-foreground">{req?.item}</h5>
                  <p className="text-xs text-muted-foreground">{req?.purpose}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-medium text-foreground">
                  {formatCurrency(req?.totalCost)}
                </div>
                <div className="text-xs text-muted-foreground">
                  {req?.quantity} {req?.unit} × ₹{req?.pricePerUnit}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* Application Schedule */}
      <div className="mt-4 p-3 bg-warning/5 border border-warning/20 rounded-agricultural-sm">
        <h4 className="text-sm font-medium text-warning mb-2 flex items-center">
          <Icon name="Calendar" size={16} className="mr-2" />
          प्रयोग का समय
        </h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li>• चूना/जिप्सम: बुवाई से 2-3 सप्ताह पहले</li>
          <li>• जैविक खाद: बुवाई के समय</li>
          <li>• DAP: बुवाई के समय</li>
          <li>• यूरिया: 2-3 बार में बांटकर</li>
          <li>• सूक्ष्म पोषक तत्व: फसल की शुरुआती अवस्था में</li>
        </ul>
      </div>
      {/* Expert Consultation */}
      <div className="mt-4 flex items-center justify-between p-3 bg-accent/5 border border-accent/20 rounded-agricultural-sm">
        <div className="flex items-center space-x-2">
          <Icon name="Phone" size={16} color="var(--color-accent)" />
          <span className="text-sm font-medium text-accent">
            विशेषज्ञ सलाह के लिए संपर्क करें
          </span>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.open('tel:+911234567890')}
          iconName="Phone"
          iconPosition="left"
        >
          कॉल करें
        </Button>
      </div>
    </div>
  );
};

export default CostCalculator;