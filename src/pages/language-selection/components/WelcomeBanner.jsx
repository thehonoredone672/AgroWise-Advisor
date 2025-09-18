import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeBanner = () => {
  return (
    <div className="flex items-center justify-between">
      {/* Logo and App Name */}
      <div className="flex items-center space-x-3">
        <div className="bg-green-600 rounded-lg p-2">
          <Icon name="Sprout" size={24} color="white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-800">
            AgriCrop Advisor
          </h1>
          <p className="text-sm text-gray-600">
            कृषि सलाहकार
          </p>
        </div>
      </div>

      {/* Government Badge */}
      <div className="hidden sm:flex items-center space-x-2 bg-gradient-to-r from-orange-500 to-green-500 text-white rounded-lg px-3 py-1">
        <Icon name="Award" size={16} />
        <span className="text-xs font-medium">
          Government of India
        </span>
      </div>
    </div>
  );
};

export default WelcomeBanner;