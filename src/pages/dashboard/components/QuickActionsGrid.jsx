import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const QuickActionsGrid = () => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'crop-advisor',
      title: 'AI फसल सलाहकार',
      description: 'स्मार्ट फसल सुझाव',
      icon: 'Brain',
      color: 'from-green-500 to-green-600',
      textColor: 'text-white',
      route: '/crop-recommendations',
      priority: 'high'
    },
    {
      id: 'soil-testing',
      title: 'मिट्टी जांच',
      description: 'मिट्टी की गुणवत्ता जांचें',
      icon: 'TestTube',
      color: 'from-brown-500 to-brown-600',
      textColor: 'text-white',
      route: '/soil-analysis-input',
      priority: 'high'
    },
    {
      id: 'weather-monitoring',
      title: 'मौसम निगरानी',
      description: 'विस्तृत मौसम जानकारी',
      icon: 'CloudSun',
      color: 'from-blue-500 to-blue-600',
      textColor: 'text-white',
      route: '/weather-monitoring',
      priority: 'medium'
    },
    {
      id: 'cultivation-guide',
      title: 'खेती गाइड',
      description: 'फसल उगाने की जानकारी',
      icon: 'BookOpen',
      color: 'from-purple-500 to-purple-600',
      textColor: 'text-white',
      route: '/cultivation-guide',
      priority: 'medium'
    },
    {
      id: 'disease-identification',
      title: 'रोग पहचान',
      description: 'फसल के रोग की जांच',
      icon: 'Camera',
      color: 'from-red-500 to-red-600',
      textColor: 'text-white',
      route: '/cultivation-guide',
      priority: 'medium',
      comingSoon: true
    },
    {
      id: 'market-prices',
      title: 'बाजार भाव',
      description: 'फसल की कीमत जानें',
      icon: 'TrendingUp',
      color: 'from-yellow-500 to-yellow-600',
      textColor: 'text-white',
      route: '/crop-recommendations',
      priority: 'low',
      comingSoon: true
    },
    {
      id: 'expert-consultation',
      title: 'विशेषज्ञ सलाह',
      description: 'कृषि विशेषज्ञ से बात करें',
      icon: 'MessageCircle',
      color: 'from-indigo-500 to-indigo-600',
      textColor: 'text-white',
      route: '/dashboard',
      priority: 'low',
      comingSoon: true
    },
    {
      id: 'government-schemes',
      title: 'सरकारी योजनाएं',
      description: 'किसान योजनाओं की जानकारी',
      icon: 'FileText',
      color: 'from-teal-500 to-teal-600',
      textColor: 'text-white',
      route: '/dashboard',
      priority: 'low',
      comingSoon: true
    }
  ];

  const handleActionClick = (action) => {
    if (action?.comingSoon) {
      // Show coming soon message
      alert(`${action?.title} जल्द ही उपलब्ध होगा!`);
      return;
    }
    navigate(action?.route);
  };

  const priorityActions = quickActions?.filter(action => action?.priority === 'high');
  const otherActions = quickActions?.filter(action => action?.priority !== 'high');

  return (
    <div className="bg-card border border-border rounded-agricultural shadow-agricultural">
      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-semibold text-lg">त्वरित कार्य</h3>
            <p className="text-indigo-100 text-sm">मुख्य सुविधाओं तक पहुंच</p>
          </div>
          <Icon name="Zap" size={20} color="white" />
        </div>
      </div>
      <div className="p-6">
        {/* Priority Actions */}
        <div className="mb-6">
          <h4 className="font-semibold text-foreground mb-3 flex items-center">
            <Icon name="Star" size={16} className="mr-2 text-accent" />
            मुख्य सुविधाएं
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {priorityActions?.map((action) => (
              <button
                key={action?.id}
                onClick={() => handleActionClick(action)}
                className="group relative overflow-hidden rounded-agricultural shadow-agricultural hover:shadow-agricultural-md transition-agricultural"
              >
                <div className={`bg-gradient-to-br ${action?.color} p-6 text-left`}>
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-12 h-12 bg-white/20 rounded-agricultural flex items-center justify-center`}>
                      <Icon name={action?.icon} size={24} color="white" />
                    </div>
                    {action?.comingSoon && (
                      <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">
                        जल्द आएगा
                      </span>
                    )}
                  </div>
                  <h5 className={`font-semibold text-lg ${action?.textColor} mb-1`}>
                    {action?.title}
                  </h5>
                  <p className={`text-sm ${action?.textColor} opacity-90`}>
                    {action?.description}
                  </p>
                  <div className="absolute bottom-2 right-2 opacity-60 group-hover:opacity-100 transition-agricultural">
                    <Icon name="ArrowRight" size={16} color="white" />
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Other Actions */}
        <div>
          <h4 className="font-semibold text-foreground mb-3 flex items-center">
            <Icon name="Grid3x3" size={16} className="mr-2 text-primary" />
            अन्य सुविधाएं
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {otherActions?.map((action) => (
              <button
                key={action?.id}
                onClick={() => handleActionClick(action)}
                className="group relative overflow-hidden rounded-agricultural border border-border hover:shadow-agricultural-md transition-agricultural bg-card"
              >
                <div className="p-4 text-center">
                  <div className={`w-12 h-12 bg-gradient-to-br ${action?.color} rounded-agricultural flex items-center justify-center mx-auto mb-3`}>
                    <Icon name={action?.icon} size={20} color="white" />
                  </div>
                  <h5 className="font-semibold text-sm text-foreground mb-1">
                    {action?.title}
                  </h5>
                  <p className="text-xs text-muted-foreground">
                    {action?.description}
                  </p>
                  {action?.comingSoon && (
                    <span className="inline-block mt-2 bg-muted text-muted-foreground text-xs px-2 py-1 rounded-full">
                      जल्द आएगा
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-6 pt-4 border-t border-border">
          <Button
            variant="outline"
            fullWidth
            onClick={() => window.open('tel:+911234567890')}
            iconName="Phone"
            iconPosition="left"
            className="text-error border-error hover:bg-error/10"
          >
            आपातकालीन सहायता: 1234567890
          </Button>
        </div>
      </div>
    </div>
  );
};

export default QuickActionsGrid;