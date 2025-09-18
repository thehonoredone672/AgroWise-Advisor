import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CropSelector = ({ selectedCrop, onCropSelect, availableCrops }) => {
  return (
    <div className="bg-card border-agricultural shadow-agricultural p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-heading font-semibold text-foreground flex items-center">
          <Icon name="Sprout" size={24} className="mr-3 text-primary" />
          फसल चुनें
        </h2>
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.history?.back()}
        >
          <Icon name="ArrowLeft" size={16} className="mr-2" />
          वापस जाएं
        </Button>
      </div>
      <p className="text-muted-foreground mb-6">
        खेती की गाइड देखने के लिए अपनी फसल का चयन करें
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {availableCrops?.map((crop) => (
          <button
            key={crop?.id}
            onClick={() => onCropSelect(crop)}
            className={`p-4 rounded-agricultural border-2 transition-agricultural hover:shadow-agricultural-md ${
              selectedCrop?.id === crop?.id
                ? 'border-primary bg-primary/5 shadow-agricultural'
                : 'border-border hover:border-primary/50'
            }`}
          >
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-3 overflow-hidden rounded-full">
                <Image
                  src={crop?.image}
                  alt={crop?.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="font-medium text-foreground text-sm mb-1">
                {crop?.name}
              </h3>
              <p className="text-xs text-muted-foreground">
                {crop?.season}
              </p>
              {selectedCrop?.id === crop?.id && (
                <div className="mt-2">
                  <Icon name="CheckCircle" size={16} className="text-primary mx-auto" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
      {selectedCrop && (
        <div className="mt-6 p-4 bg-primary/5 border border-primary/20 rounded-agricultural">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 overflow-hidden rounded-full">
              <Image
                src={selectedCrop?.image}
                alt={selectedCrop?.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <h4 className="font-medium text-foreground">{selectedCrop?.name}</h4>
              <p className="text-sm text-muted-foreground">
                {selectedCrop?.duration} • {selectedCrop?.difficulty}
              </p>
            </div>
            <Icon name="ArrowRight" size={20} className="text-primary" />
          </div>
        </div>
      )}
    </div>
  );
};

export default CropSelector;