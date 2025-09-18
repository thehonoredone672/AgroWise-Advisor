import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustBadge = ({ icon, text }) => {
  return (
    <div className="flex items-center space-x-2 bg-white rounded-lg px-4 py-2 shadow-sm border border-gray-200">
      <div className="flex-shrink-0">
        <Icon 
          name={icon} 
          size={16} 
          color="var(--color-primary)" 
        />
      </div>
      <span className="text-xs font-medium text-gray-700 whitespace-nowrap">
        {text}
      </span>
    </div>
  );
};

export default TrustBadge;