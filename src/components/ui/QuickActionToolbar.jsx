import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const QuickActionToolbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const [currentActions, setCurrentActions] = useState([]);

  // Define contextual actions based on current page and farming context
  const actionsByPage = {
    '/dashboard': [
      {
        id: 'weather-check',
        label: 'Weather',
        icon: 'CloudSun',
        action: () => navigate('/weather-monitoring'),
        description: 'Check today\'s weather'
      },
      {
        id: 'crop-advice',
        label: 'Crop Tips',
        icon: 'Lightbulb',
        action: () => navigate('/crop-recommendations'),
        description: 'Get farming advice'
      },
      {
        id: 'emergency-help',
        label: 'Help',
        icon: 'Phone',
        action: () => window.open('tel:+911234567890'),
        description: 'Emergency support'
      }
    ],
    '/crop-recommendations': [
      {
        id: 'soil-test',
        label: 'Soil Test',
        icon: 'TestTube',
        action: () => navigate('/soil-analysis-input'),
        description: 'Test your soil'
      },
      {
        id: 'cultivation-guide',
        label: 'Guide',
        icon: 'BookOpen',
        action: () => navigate('/cultivation-guide'),
        description: 'Growing instructions'
      },
      {
        id: 'weather-impact',
        label: 'Weather',
        icon: 'CloudRain',
        action: () => navigate('/weather-monitoring'),
        description: 'Weather for crops'
      }
    ],
    '/cultivation-guide': [
      {
        id: 'disease-scan',
        label: 'Disease ID',
        icon: 'Camera',
        action: () => alert('Camera feature coming soon!'),
        description: 'Identify plant diseases'
      },
      {
        id: 'fertilizer-calc',
        label: 'Fertilizer',
        icon: 'Calculator',
        action: () => alert('Fertilizer calculator coming soon!'),
        description: 'Calculate fertilizer needs'
      },
      {
        id: 'expert-chat',
        label: 'Expert',
        icon: 'MessageCircle',
        action: () => alert('Expert chat coming soon!'),
        description: 'Chat with agricultural expert'
      }
    ],
    '/weather-monitoring': [
      {
        id: 'crop-protection',
        label: 'Protect Crops',
        icon: 'Shield',
        action: () => navigate('/cultivation-guide'),
        description: 'Weather protection tips'
      },
      {
        id: 'irrigation-plan',
        label: 'Irrigation',
        icon: 'Droplets',
        action: () => alert('Irrigation planner coming soon!'),
        description: 'Plan watering schedule'
      },
      {
        id: 'harvest-timing',
        label: 'Harvest',
        icon: 'Calendar',
        action: () => navigate('/crop-recommendations'),
        description: 'Optimal harvest time'
      }
    ],
    '/soil-analysis-input': [
      {
        id: 'test-history',
        label: 'History',
        icon: 'History',
        action: () => alert('Test history coming soon!'),
        description: 'Previous soil tests'
      },
      {
        id: 'lab-locator',
        label: 'Find Lab',
        icon: 'MapPin',
        action: () => alert('Lab locator coming soon!'),
        description: 'Nearby testing labs'
      },
      {
        id: 'improvement-tips',
        label: 'Improve Soil',
        icon: 'TrendingUp',
        action: () => navigate('/cultivation-guide'),
        description: 'Soil improvement guide'
      }
    ]
  };

  // Universal quick actions available on all pages
  const universalActions = [
    {
      id: 'voice-assistant',
      label: 'Voice',
      icon: 'Mic',
      action: () => {
        // Trigger voice assistant (would integrate with VoiceNavigationAssistant)
        const event = new CustomEvent('triggerVoiceAssistant');
        window.dispatchEvent(event);
      },
      description: 'Voice commands'
    },
    {
      id: 'emergency-contact',
      label: 'Emergency',
      icon: 'AlertTriangle',
      action: () => window.open('tel:+911234567890'),
      description: 'Emergency helpline',
      priority: true
    }
  ];

  useEffect(() => {
    // Show toolbar after a short delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Update actions based on current page
    const pageActions = actionsByPage?.[location?.pathname] || [];
    const combinedActions = [...pageActions, ...universalActions];
    setCurrentActions(combinedActions);
  }, [location?.pathname]);

  const handleAction = (actionFn, actionId) => {
    actionFn();
    
    // Analytics or tracking could be added here
    console.log(`Quick action triggered: ${actionId}`);
  };

  if (!isVisible || currentActions?.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-navigation">
      <div className="bg-popover border border-border rounded-full shadow-agricultural-lg px-2 py-2 animate-slide-up">
        <div className="flex items-center space-x-1 overflow-x-auto scrollbar-hide">
          {currentActions?.slice(0, 5)?.map((action) => (
            <div key={action?.id} className="relative group">
              <Button
                variant={action?.priority ? "default" : "ghost"}
                size="sm"
                onClick={() => handleAction(action?.action, action?.id)}
                className={`rounded-full w-12 h-12 p-0 transition-agricultural hover:scale-105 ${
                  action?.priority ? 'bg-accent hover:bg-accent/90' : ''
                }`}
              >
                <Icon 
                  name={action?.icon} 
                  size={18} 
                  color={action?.priority ? 'white' : 'currentColor'}
                />
              </Button>
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-agricultural pointer-events-none">
                <div className="bg-popover border border-border rounded-agricultural px-2 py-1 shadow-agricultural whitespace-nowrap">
                  <p className="text-xs font-medium text-foreground">{action?.label}</p>
                  <p className="text-xs text-muted-foreground">{action?.description}</p>
                </div>
              </div>
            </div>
          ))}
          
          {/* More actions indicator */}
          {currentActions?.length > 5 && (
            <div className="relative group">
              <Button
                variant="ghost"
                size="sm"
                className="rounded-full w-12 h-12 p-0"
              >
                <Icon name="MoreHorizontal" size={18} />
              </Button>
              
              {/* Overflow menu */}
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-agricultural pointer-events-none">
                <div className="bg-popover border border-border rounded-agricultural p-2 shadow-agricultural-lg min-w-48">
                  {currentActions?.slice(5)?.map((action) => (
                    <button
                      key={action?.id}
                      onClick={() => handleAction(action?.action, action?.id)}
                      className="w-full flex items-center space-x-3 px-3 py-2 text-left hover:bg-muted rounded-agricultural-sm transition-agricultural pointer-events-auto"
                    >
                      <Icon name={action?.icon} size={16} />
                      <div>
                        <p className="text-sm font-medium text-foreground">{action?.label}</p>
                        <p className="text-xs text-muted-foreground">{action?.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuickActionToolbar;