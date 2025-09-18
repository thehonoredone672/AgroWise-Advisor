import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';

const CultivationPhaseCard = ({ phase, isActive, isCompleted, onToggleExpand, onMarkComplete }) => {
  const [checkedActivities, setCheckedActivities] = useState({});

  const handleActivityCheck = (activityId) => {
    const newCheckedActivities = {
      ...checkedActivities,
      [activityId]: !checkedActivities?.[activityId]
    };
    setCheckedActivities(newCheckedActivities);

    // Check if all activities are completed
    const allCompleted = phase?.activities?.every(activity => 
      newCheckedActivities?.[activity?.id] || activity?.id === activityId
    );
    
    if (allCompleted && !isCompleted) {
      onMarkComplete(phase?.id);
    }
  };

  const handleVoiceNarration = () => {
    if ('speechSynthesis' in window) {
      const text = `${phase?.title}. ${phase?.description}. Activities: ${phase?.activities?.map(a => a?.title)?.join(', ')}`;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'hi-IN';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const getPhaseIcon = () => {
    const iconMap = {
      'land-preparation': 'Tractor',
      'sowing': 'Sprout',
      'irrigation': 'Droplets',
      'fertilization': 'Beaker',
      'pest-management': 'Shield',
      'harvesting': 'Scissors'
    };
    return iconMap?.[phase?.id] || 'Circle';
  };

  const getStatusColor = () => {
    if (isCompleted) return 'text-success';
    if (isActive) return 'text-accent';
    return 'text-muted-foreground';
  };

  return (
    <div className={`border-agricultural shadow-agricultural-md mb-6 transition-agricultural ${
      isActive ? 'ring-2 ring-accent/20 bg-accent/5' : 'bg-card'
    }`}>
      {/* Phase Header */}
      <div 
        className="p-4 cursor-pointer hover:bg-muted/50 transition-agricultural"
        onClick={() => onToggleExpand(phase?.id)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Phase Icon */}
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
              isCompleted ? 'bg-success text-success-foreground' :
              isActive ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'
            }`}>
              <Icon name={getPhaseIcon()} size={24} />
            </div>
            
            {/* Phase Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-2">
                <h3 className="text-lg font-heading font-semibold text-foreground">
                  {phase?.title}
                </h3>
                {isCompleted && (
                  <Icon name="CheckCircle" size={20} className="text-success" />
                )}
              </div>
              <p className="text-sm text-muted-foreground mt-1">
                {phase?.duration} • {phase?.activities?.length} गतिविधियाँ
              </p>
            </div>
          </div>

          {/* Expand/Collapse & Voice Button */}
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={(e) => {
                e?.stopPropagation();
                handleVoiceNarration();
              }}
              className="p-2"
            >
              <Icon name="Volume2" size={18} />
            </Button>
            <Icon 
              name={phase?.isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={20} 
              className={getStatusColor()}
            />
          </div>
        </div>
      </div>
      {/* Expanded Content */}
      {phase?.isExpanded && (
        <div className="border-t border-border">
          {/* Phase Description */}
          <div className="p-4 bg-muted/30">
            <p className="text-foreground mb-4">{phase?.description}</p>
            
            {/* Phase Image */}
            {phase?.image && (
              <div className="w-full h-48 overflow-hidden rounded-agricultural-sm mb-4">
                <Image 
                  src={phase?.image} 
                  alt={phase?.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Key Points */}
            {phase?.keyPoints && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                {phase?.keyPoints?.map((point, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <Icon name="CheckCircle" size={16} className="text-success mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-foreground">{point}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Activities List */}
          <div className="p-4">
            <h4 className="font-heading font-medium text-foreground mb-4 flex items-center">
              <Icon name="List" size={18} className="mr-2" />
              गतिविधियाँ
            </h4>
            
            <div className="space-y-3">
              {phase?.activities?.map((activity) => (
                <div key={activity?.id} className="border border-border rounded-agricultural-sm p-3 hover:bg-muted/30 transition-agricultural">
                  <div className="flex items-start space-x-3">
                    <Checkbox
                      checked={checkedActivities?.[activity?.id] || false}
                      onChange={() => handleActivityCheck(activity?.id)}
                      className="mt-1"
                    />
                    
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h5 className="font-medium text-foreground">{activity?.title}</h5>
                        {activity?.priority === 'high' && (
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-error/10 text-error">
                            महत्वपूर्ण
                          </span>
                        )}
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-2">
                        {activity?.description}
                      </p>
                      
                      {/* Activity Details */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        {activity?.timing && (
                          <div className="flex items-center space-x-1">
                            <Icon name="Clock" size={14} className="text-muted-foreground" />
                            <span className="text-muted-foreground">समय: {activity?.timing}</span>
                          </div>
                        )}
                        {activity?.quantity && (
                          <div className="flex items-center space-x-1">
                            <Icon name="Package" size={14} className="text-muted-foreground" />
                            <span className="text-muted-foreground">मात्रा: {activity?.quantity}</span>
                          </div>
                        )}
                        {activity?.cost && (
                          <div className="flex items-center space-x-1">
                            <Icon name="IndianRupee" size={14} className="text-muted-foreground" />
                            <span className="text-muted-foreground">लागत: ₹{activity?.cost}</span>
                          </div>
                        )}
                        {activity?.weather && (
                          <div className="flex items-center space-x-1">
                            <Icon name="CloudSun" size={14} className="text-muted-foreground" />
                            <span className="text-muted-foreground">मौसम: {activity?.weather}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CultivationPhaseCard;