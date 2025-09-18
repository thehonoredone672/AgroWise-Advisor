import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';


const SoilColorChart = ({ selectedColor, onColorSelect }) => {
  const [showChart, setShowChart] = useState(false);

  const soilColors = [
    {
      id: 'black',
      name: 'काली मिट्टी (Black Soil)',
      color: '#2D2D2D',
      description: 'Cotton, sugarcane के लिए उत्तम',
      fertility: 'उच्च (High)',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 'red',
      name: 'लाल मिट्टी (Red Soil)',
      color: '#8B4513',
      description: 'Rice, wheat के लिए अच्छी',
      fertility: 'मध्यम (Medium)',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 'alluvial',
      name: 'जलोढ़ मिट्टी (Alluvial Soil)',
      color: '#D2B48C',
      description: 'सभी फसलों के लिए उत्तम',
      fertility: 'उच्च (High)',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 'laterite',
      name: 'लैटेराइट मिट्टी (Laterite Soil)',
      color: '#CD853F',
      description: 'Cashew, coconut के लिए अच्छी',
      fertility: 'कम (Low)',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 'sandy',
      name: 'बलुई मिट्टी (Sandy Soil)',
      color: '#F4E4BC',
      description: 'Groundnut, millet के लिए उपयुक्त',
      fertility: 'कम (Low)',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=300'
    },
    {
      id: 'clay',
      name: 'चिकनी मिट्टी (Clay Soil)',
      color: '#696969',
      description: 'Rice के लिए उत्तम',
      fertility: 'मध्यम (Medium)',
      image: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=300'
    }
  ];

  const selectedSoil = soilColors?.find(soil => soil?.id === selectedColor);

  return (
    <div className="bg-card border border-border rounded-agricultural p-4 shadow-agricultural">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
            <Icon name="Palette" size={20} color="var(--color-secondary)" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-foreground">
              मिट्टी का रंग (Soil Color)
            </h3>
            <p className="text-sm text-muted-foreground">
              अपनी मिट्टी का रंग चुनें
            </p>
          </div>
        </div>
        <button
          onClick={() => setShowChart(!showChart)}
          className="flex items-center space-x-2 px-3 py-2 bg-muted hover:bg-muted/80 rounded-agricultural-sm transition-agricultural"
        >
          <Icon name="Eye" size={16} />
          <span className="text-sm font-medium">
            {showChart ? 'छुपाएं' : 'चार्ट देखें'}
          </span>
        </button>
      </div>
      {selectedSoil && (
        <div className="mb-4 p-3 bg-muted/50 rounded-agricultural-sm">
          <div className="flex items-center space-x-3">
            <div 
              className="w-8 h-8 rounded-full border-2 border-border"
              style={{ backgroundColor: selectedSoil?.color }}
            />
            <div className="flex-1">
              <h4 className="font-medium text-foreground">{selectedSoil?.name}</h4>
              <p className="text-sm text-muted-foreground">{selectedSoil?.description}</p>
              <p className="text-xs text-success font-medium">उर्वरता: {selectedSoil?.fertility}</p>
            </div>
          </div>
        </div>
      )}
      {showChart && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {soilColors?.map((soil) => (
            <button
              key={soil?.id}
              onClick={() => onColorSelect(soil?.id)}
              className={`p-3 rounded-agricultural border-2 transition-agricultural hover:shadow-agricultural-md ${
                selectedColor === soil?.id 
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
              }`}
            >
              <div className="flex flex-col items-center space-y-2">
                <div 
                  className="w-12 h-12 rounded-full border-2 border-border"
                  style={{ backgroundColor: soil?.color }}
                />
                <div className="text-center">
                  <h5 className="text-sm font-medium text-foreground">{soil?.name}</h5>
                  <p className="text-xs text-muted-foreground">{soil?.fertility}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SoilColorChart;