import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HistoricalDataTracker = ({ historicalData = [], onDataUpdate }) => {
  const [showHistory, setShowHistory] = useState(false);

  // Mock historical soil data
  const mockHistoricalData = [
    {
      id: 1,
      date: '2024-08-15',
      season: 'खरीफ 2024',
      ph: 6.8,
      nitrogen: 280,
      phosphorus: 45,
      potassium: 320,
      organicMatter: 2.8,
      soilType: 'alluvial',
      recommendations: ['चूना डालें', 'जैविक खाद बढ़ाएं'],
      cropGrown: 'धान (Rice)',
      yield: '45 क्विंटल/एकड़'
    },
    {
      id: 2,
      date: '2024-03-20',
      season: 'रबी 2024',
      ph: 6.5,
      nitrogen: 260,
      phosphorus: 40,
      potassium: 300,
      organicMatter: 2.5,
      soilType: 'alluvial',
      recommendations: ['नाइट्रोजन बढ़ाएं', 'फास्फोरस की कमी'],
      cropGrown: 'गेहूं (Wheat)',
      yield: '38 क्विंटल/एकड़'
    },
    {
      id: 3,
      date: '2023-11-10',
      season: 'खरीफ 2023',
      ph: 6.2,
      nitrogen: 240,
      phosphorus: 35,
      potassium: 280,
      organicMatter: 2.2,
      soilType: 'alluvial',
      recommendations: ['pH बढ़ाएं', 'सभी पोषक तत्व कम'],
      cropGrown: 'मक्का (Maize)',
      yield: '42 क्विंटल/एकड़'
    }
  ];

  const getParameterTrend = (parameter) => {
    if (mockHistoricalData?.length < 2) return 'stable';
    
    const latest = mockHistoricalData?.[0]?.[parameter];
    const previous = mockHistoricalData?.[1]?.[parameter];
    
    if (latest > previous) return 'up';
    if (latest < previous) return 'down';
    return 'stable';
  };

  const getTrendIcon = (trend) => {
    switch (trend) {
      case 'up': return 'TrendingUp';
      case 'down': return 'TrendingDown';
      default: return 'Minus';
    }
  };

  const getTrendColor = (trend) => {
    switch (trend) {
      case 'up': return 'text-success';
      case 'down': return 'text-error';
      default: return 'text-muted-foreground';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('hi-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-card border border-border rounded-agricultural p-4 shadow-agricultural">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="History" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">
              पिछला डेटा (Historical Data)
            </h3>
            <p className="text-sm text-muted-foreground">
              मिट्टी परीक्षण का इतिहास देखें
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowHistory(!showHistory)}
          iconName={showHistory ? "ChevronUp" : "ChevronDown"}
          iconPosition="right"
        >
          {showHistory ? 'छुपाएं' : 'देखें'}
        </Button>
      </div>
      {mockHistoricalData?.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-medium text-foreground mb-3">मुख्य पैरामीटर ट्रेंड</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { key: 'ph', label: 'pH', unit: '' },
              { key: 'nitrogen', label: 'नाइट्रोजन', unit: 'kg/ha' },
              { key: 'phosphorus', label: 'फास्फोरस', unit: 'kg/ha' },
              { key: 'potassium', label: 'पोटाश', unit: 'kg/ha' }
            ]?.map((param) => {
              const trend = getParameterTrend(param?.key);
              const latest = mockHistoricalData?.[0]?.[param?.key];
              
              return (
                <div key={param?.key} className="p-3 bg-muted/30 rounded-agricultural-sm">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-muted-foreground">{param?.label}</span>
                    <Icon 
                      name={getTrendIcon(trend)} 
                      size={14} 
                      className={getTrendColor(trend)}
                    />
                  </div>
                  <div className="text-sm font-semibold text-foreground">
                    {latest}{param?.unit}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {showHistory && (
        <div className="space-y-4">
          {mockHistoricalData?.length === 0 ? (
            <div className="text-center py-8">
              <Icon name="FileX" size={48} className="mx-auto text-muted-foreground mb-3" />
              <h4 className="font-medium text-foreground mb-2">कोई पिछला डेटा नहीं</h4>
              <p className="text-sm text-muted-foreground">
                यह आपका पहला मिट्टी परीक्षण है
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {mockHistoricalData?.map((record, index) => (
                <div key={record?.id} className="border border-border rounded-agricultural p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="font-medium text-foreground">{record?.season}</h4>
                      <p className="text-sm text-muted-foreground">{formatDate(record?.date)}</p>
                    </div>
                    {index === 0 && (
                      <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-agricultural-sm">
                        नवीनतम
                      </span>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">pH</div>
                      <div className="text-sm font-medium">{record?.ph}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">N</div>
                      <div className="text-sm font-medium">{record?.nitrogen}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">P</div>
                      <div className="text-sm font-medium">{record?.phosphorus}</div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-muted-foreground">K</div>
                      <div className="text-sm font-medium">{record?.potassium}</div>
                    </div>
                  </div>
                  
                  {record?.cropGrown && (
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">फसल: {record?.cropGrown}</span>
                      <span className="text-success font-medium">उत्पादन: {record?.yield}</span>
                    </div>
                  )}
                  
                  {record?.recommendations?.length > 0 && (
                    <div className="mt-2 pt-2 border-t border-border">
                      <div className="text-xs text-muted-foreground mb-1">सुझाव:</div>
                      <div className="flex flex-wrap gap-1">
                        {record?.recommendations?.map((rec, i) => (
                          <span key={i} className="px-2 py-1 bg-warning/10 text-warning text-xs rounded-agricultural-sm">
                            {rec}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default HistoricalDataTracker;