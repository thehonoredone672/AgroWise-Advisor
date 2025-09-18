import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CropRecommendationCard = ({ onViewAll }) => {
  const [recommendations, setRecommendations] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Mock crop recommendations based on current season and Jharkhand conditions
  const mockRecommendations = [
    {
      id: 1,
      name: "धान (Rice)",
      englishName: "Rice",
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop",
      season: "खरीफ",
      expectedYield: "40-45",
      marketPrice: "2,200",
      profitability: "high",
      sowingTime: "जून-जुलाई",
      harvestTime: "नवंबर-दिसंबर",
      waterRequirement: "अधिक",
      soilType: "दोमट मिट्टी",
      confidence: 92,
      reasons: [
        "मौसम अनुकूल है",
        "मिट्टी की नमी उपयुक्त",
        "बाजार में अच्छी कीमत"
      ]
    },
    {
      id: 2,
      name: "मक्का (Maize)",
      englishName: "Maize",
      image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400&h=300&fit=crop",
      season: "खरीफ",
      expectedYield: "50-60",
      marketPrice: "1,800",
      profitability: "medium",
      sowingTime: "जून-जुलाई",
      harvestTime: "सितंबर-अक्टूबर",
      waterRequirement: "मध्यम",
      soilType: "सभी प्रकार की मिट्टी",
      confidence: 88,
      reasons: [
        "कम पानी की आवश्यकता",
        "तेजी से बढ़ने वाली फसल",
        "पशुओं के लिए चारा"
      ]
    },
    {
      id: 3,
      name: "अरहर (Pigeon Pea)",
      englishName: "Pigeon Pea",
      image: "https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=400&h=300&fit=crop",
      season: "खरीफ",
      expectedYield: "15-20",
      marketPrice: "6,500",
      profitability: "high",
      sowingTime: "जून-जुलाई",
      harvestTime: "दिसंबर-जनवरी",
      waterRequirement: "कम",
      soilType: "दोमट से बलुई मिट्टी",
      confidence: 85,
      reasons: [
        "उच्च बाजार मूल्य",
        "सूखा प्रतिरोधी",
        "मिट्टी में नाइट्रोजन बढ़ाती है"
      ]
    }
  ];

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setRecommendations(mockRecommendations);
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  const getProfitabilityColor = (profitability) => {
    switch (profitability) {
      case 'high':
        return 'text-success bg-success/10';
      case 'medium':
        return 'text-warning bg-warning/10';
      case 'low':
        return 'text-error bg-error/10';
      default:
        return 'text-muted-foreground bg-muted/10';
    }
  };

  const getProfitabilityText = (profitability) => {
    switch (profitability) {
      case 'high':
        return 'उच्च लाभ';
      case 'medium':
        return 'मध्यम लाभ';
      case 'low':
        return 'कम लाभ';
      default:
        return 'सामान्य';
    }
  };

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-agricultural shadow-agricultural p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
          <div className="space-y-4">
            {[1, 2, 3]?.map((i) => (
              <div key={i} className="flex space-x-4">
                <div className="w-16 h-16 bg-muted rounded-agricultural"></div>
                <div className="flex-1 space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-agricultural shadow-agricultural">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-500 to-green-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-semibold text-lg">AI फसल सुझाव</h3>
            <p className="text-green-100 text-sm">आपके खेत के लिए बेहतरीन फसलें</p>
          </div>
          <Icon name="Sprout" size={20} color="white" />
        </div>
      </div>
      {/* Recommendations List */}
      <div className="p-6">
        <div className="space-y-4 mb-6">
          {recommendations?.slice(0, 3)?.map((crop) => (
            <div key={crop?.id} className="border border-border rounded-agricultural p-4 hover:shadow-agricultural-md transition-agricultural">
              <div className="flex items-start space-x-4">
                {/* Crop Image */}
                <div className="w-16 h-16 rounded-agricultural overflow-hidden flex-shrink-0">
                  <Image
                    src={crop?.image}
                    alt={crop?.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Crop Details */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-semibold text-foreground">{crop?.name}</h4>
                      <p className="text-sm text-muted-foreground">{crop?.englishName}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getProfitabilityColor(crop?.profitability)}`}>
                        {getProfitabilityText(crop?.profitability)}
                      </span>
                      <div className="flex items-center space-x-1">
                        <Icon name="TrendingUp" size={14} color="var(--color-success)" />
                        <span className="text-sm font-medium text-success">{crop?.confidence}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Key Metrics */}
                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground">अपेक्षित उत्पादन</p>
                      <p className="font-semibold text-sm">{crop?.expectedYield} क्विंटल/एकड़</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">बाजार भाव</p>
                      <p className="font-semibold text-sm text-success">₹{crop?.marketPrice}/क्विंटल</p>
                    </div>
                  </div>

                  {/* Quick Info */}
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="Calendar" size={12} />
                      <span>{crop?.sowingTime}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="Droplets" size={12} />
                      <span>{crop?.waterRequirement}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Reasons */}
              <div className="mt-3 pt-3 border-t border-border">
                <p className="text-xs text-muted-foreground mb-2">सुझाव के कारण:</p>
                <div className="flex flex-wrap gap-1">
                  {crop?.reasons?.slice(0, 2)?.map((reason, index) => (
                    <span key={index} className="inline-flex items-center px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      <Icon name="Check" size={10} className="mr-1" />
                      {reason}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <Button
          variant="outline"
          fullWidth
          onClick={onViewAll}
          iconName="ArrowRight"
          iconPosition="right"
        >
          सभी सुझाव देखें
        </Button>
      </div>
    </div>
  );
};

export default CropRecommendationCard;