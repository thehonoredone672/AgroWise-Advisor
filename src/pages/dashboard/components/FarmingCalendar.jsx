import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FarmingCalendar = ({ onViewCalendar }) => {
  const [activities, setActivities] = useState([]);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [isLoading, setIsLoading] = useState(true);

  // Mock farming activities for current period
  const mockActivities = [
    {
      id: 1,
      title: "धान की रोपाई",
      description: "मुख्य खेत में धान के पौधे लगाना",
      date: new Date(2025, 8, 18), // September 18, 2025
      type: "planting",
      priority: "high",
      status: "upcoming",
      duration: "2-3 दिन",
      weather_dependent: true,
      icon: "Sprout"
    },
    {
      id: 2,
      title: "खाद डालना",
      description: "धान की फसल में यूरिया खाद का छिड़काव",
      date: new Date(2025, 8, 20), // September 20, 2025
      type: "fertilizing",
      priority: "medium",
      status: "upcoming",
      duration: "1 दिन",
      weather_dependent: false,
      icon: "Zap"
    },
    {
      id: 3,
      title: "सिंचाई",
      description: "खेत में पानी देना - सुबह या शाम",
      date: new Date(2025, 8, 19), // September 19, 2025
      type: "irrigation",
      priority: "high",
      status: "today",
      duration: "2-3 घंटे",
      weather_dependent: true,
      icon: "Droplets"
    },
    {
      id: 4,
      title: "खरपतवार निकालना",
      description: "फसल के बीच से अनावश्यक पौधे हटाना",
      date: new Date(2025, 8, 22), // September 22, 2025
      type: "maintenance",
      priority: "medium",
      status: "upcoming",
      duration: "1 दिन",
      weather_dependent: false,
      icon: "Scissors"
    },
    {
      id: 5,
      title: "कीट नियंत्रण",
      description: "फसल पर कीटनाशक का छिड़काव",
      date: new Date(2025, 8, 25), // September 25, 2025
      type: "pest_control",
      priority: "high",
      status: "upcoming",
      duration: "आधा दिन",
      weather_dependent: true,
      icon: "Shield"
    }
  ];

  useEffect(() => {
    // Simulate API call
    const timer = setTimeout(() => {
      setActivities(mockActivities);
      setIsLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-error bg-error/10 border-error/20';
      case 'medium':
        return 'text-warning bg-warning/10 border-warning/20';
      case 'low':
        return 'text-success bg-success/10 border-success/20';
      default:
        return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'high':
        return 'जरूरी';
      case 'medium':
        return 'सामान्य';
      case 'low':
        return 'वैकल्पिक';
      default:
        return 'सामान्य';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'today':
        return 'bg-accent text-accent-foreground';
      case 'upcoming':
        return 'bg-primary/10 text-primary';
      case 'overdue':
        return 'bg-error/10 text-error';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const formatDate = (date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow?.setDate(tomorrow?.getDate() + 1);
    
    if (date?.toDateString() === today?.toDateString()) {
      return 'आज';
    } else if (date?.toDateString() === tomorrow?.toDateString()) {
      return 'कल';
    } else {
      return date?.toLocaleDateString('hi-IN', { 
        day: 'numeric', 
        month: 'short' 
      });
    }
  };

  const getDaysUntil = (date) => {
    const today = new Date();
    const diffTime = date - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'आज';
    if (diffDays === 1) return 'कल';
    if (diffDays > 1) return `${diffDays} दिन बाद`;
    return 'बीत गया';
  };

  if (isLoading) {
    return (
      <div className="bg-card border border-border rounded-agricultural shadow-agricultural p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-muted rounded w-1/2 mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3]?.map((i) => (
              <div key={i} className="flex space-x-3">
                <div className="w-10 h-10 bg-muted rounded-full"></div>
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

  const todayActivities = activities?.filter(activity => activity?.status === 'today');
  const upcomingActivities = activities?.filter(activity => activity?.status === 'upcoming')?.slice(0, 4);

  return (
    <div className="bg-card border border-border rounded-agricultural shadow-agricultural">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-heading font-semibold text-lg">खेती कैलेंडर</h3>
            <p className="text-purple-100 text-sm">आज और आने वाले कार्य</p>
          </div>
          <Icon name="Calendar" size={20} color="white" />
        </div>
      </div>
      <div className="p-6">
        {/* Today's Activities */}
        {todayActivities?.length > 0 && (
          <div className="mb-6">
            <h4 className="font-semibold text-foreground mb-3 flex items-center">
              <Icon name="Clock" size={16} className="mr-2 text-accent" />
              आज के कार्य
            </h4>
            <div className="space-y-3">
              {todayActivities?.map((activity) => (
                <div key={activity?.id} className="bg-accent/10 border border-accent/20 rounded-agricultural p-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <Icon name={activity?.icon} size={18} color="var(--color-accent)" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <h5 className="font-semibold text-foreground">{activity?.title}</h5>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(activity?.priority)}`}>
                          {getPriorityText(activity?.priority)}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{activity?.description}</p>
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={12} />
                          <span>{activity?.duration}</span>
                        </div>
                        {activity?.weather_dependent && (
                          <div className="flex items-center space-x-1">
                            <Icon name="CloudSun" size={12} />
                            <span>मौसम पर निर्भर</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Upcoming Activities */}
        <div className="mb-6">
          <h4 className="font-semibold text-foreground mb-3 flex items-center">
            <Icon name="CalendarDays" size={16} className="mr-2 text-primary" />
            आने वाले कार्य
          </h4>
          <div className="space-y-3">
            {upcomingActivities?.map((activity) => (
              <div key={activity?.id} className="border border-border rounded-agricultural p-3 hover:shadow-agricultural-md transition-agricultural">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 bg-muted/50 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon name={activity?.icon} size={18} color="var(--color-primary)" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h5 className="font-semibold text-foreground">{activity?.title}</h5>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(activity?.status)}`}>
                          {formatDate(activity?.date)}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{activity?.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <Icon name="Clock" size={12} />
                          <span>{activity?.duration}</span>
                        </div>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(activity?.priority)}`}>
                          {getPriorityText(activity?.priority)}
                        </span>
                      </div>
                      <span className="text-xs text-primary font-medium">
                        {getDaysUntil(activity?.date)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* View Full Calendar Button */}
        <Button
          variant="outline"
          fullWidth
          onClick={onViewCalendar}
          iconName="Calendar"
          iconPosition="right"
        >
          पूरा कैलेंडर देखें
        </Button>
      </div>
    </div>
  );
};

export default FarmingCalendar;