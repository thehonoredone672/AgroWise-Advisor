import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WeatherAlertsPanel = ({ alerts }) => {
  const [expandedAlert, setExpandedAlert] = useState(null);

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'bg-red-50 border-red-200 text-red-800';
      case 'high': return 'bg-orange-50 border-orange-200 text-orange-800';
      case 'medium': return 'bg-yellow-50 border-yellow-200 text-yellow-800';
      case 'low': return 'bg-blue-50 border-blue-200 text-blue-800';
      default: return 'bg-gray-50 border-gray-200 text-gray-800';
    }
  };

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'critical': return 'AlertTriangle';
      case 'high': return 'AlertCircle';
      case 'medium': return 'Info';
      case 'low': return 'Bell';
      default: return 'Bell';
    }
  };

  const getAlertIcon = (type) => {
    const iconMap = {
      'rain': 'CloudRain',
      'storm': 'CloudLightning',
      'heat': 'Thermometer',
      'cold': 'Snowflake',
      'wind': 'Wind',
      'hail': 'CloudHail',
      'fog': 'CloudFog',
      'drought': 'Sun'
    };
    return iconMap?.[type] || 'AlertCircle';
  };

  const playVoiceAlert = (alert) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(
        `Weather Alert: ${alert.title}. ${alert.description}. ${alert.action}`
      );
      utterance.lang = 'en-IN';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const alertTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now - alertTime) / 60000);
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  if (!alerts || alerts?.length === 0) {
    return (
      <div className="bg-card rounded-agricultural shadow-agricultural p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Weather Alerts
          </h2>
          <div className="flex items-center space-x-2 text-success">
            <Icon name="CheckCircle" size={20} />
            <span className="text-sm font-medium">All Clear</span>
          </div>
        </div>
        <div className="text-center py-8">
          <Icon name="Sun" size={48} className="text-success mx-auto mb-4" />
          <p className="text-muted-foreground">No active weather alerts</p>
          <p className="text-sm text-muted-foreground mt-2">
            Perfect conditions for farming activities
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-agricultural shadow-agricultural-lg p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Weather Alerts
        </h2>
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <Icon name="Bell" size={16} />
            <span>{alerts?.length} Active</span>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => alerts?.forEach(alert => playVoiceAlert(alert))}
            className="text-xs"
          >
            <Icon name="Volume2" size={16} className="mr-1" />
            Play All
          </Button>
        </div>
      </div>
      <div className="space-y-4">
        {alerts?.map((alert, index) => (
          <div 
            key={alert?.id}
            className={`border rounded-agricultural p-4 transition-agricultural ${getSeverityColor(alert?.severity)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-3 flex-1">
                {/* Alert Icons */}
                <div className="flex flex-col items-center space-y-1">
                  <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-agricultural-sm">
                    <Icon 
                      name={getAlertIcon(alert?.type)} 
                      size={20} 
                      className="text-accent"
                    />
                  </div>
                  <Icon 
                    name={getSeverityIcon(alert?.severity)} 
                    size={16} 
                    className="opacity-60"
                  />
                </div>

                {/* Alert Content */}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-heading font-semibold text-lg">
                      {alert?.title}
                    </h3>
                    <span className="px-2 py-1 bg-white rounded-full text-xs font-medium capitalize">
                      {alert?.severity}
                    </span>
                  </div>
                  
                  <p className="text-sm mb-3 leading-relaxed">
                    {alert?.description}
                  </p>

                  {/* Action Recommendation */}
                  <div className="bg-white rounded-agricultural-sm p-3 mb-3">
                    <div className="flex items-start space-x-2">
                      <Icon name="Lightbulb" size={16} className="text-accent mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-foreground">Recommended Action:</p>
                        <p className="text-sm text-muted-foreground">{alert?.action}</p>
                      </div>
                    </div>
                  </div>

                  {/* Timing Information */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <div className="flex items-center space-x-4">
                      <span>Valid until: {new Date(alert.validUntil)?.toLocaleString('en-IN')}</span>
                      <span>•</span>
                      <span>Issued: {formatTimeAgo(alert?.timestamp)}</span>
                    </div>
                  </div>

                  {/* Expandable Details */}
                  {alert?.details && (
                    <div className="mt-3">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setExpandedAlert(expandedAlert === alert?.id ? null : alert?.id)}
                        className="text-xs p-1"
                      >
                        <Icon 
                          name={expandedAlert === alert?.id ? "ChevronUp" : "ChevronDown"} 
                          size={14} 
                          className="mr-1"
                        />
                        {expandedAlert === alert?.id ? 'Less Details' : 'More Details'}
                      </Button>
                      
                      {expandedAlert === alert?.id && (
                        <div className="mt-2 p-3 bg-white rounded-agricultural-sm">
                          <p className="text-sm text-muted-foreground">
                            {alert?.details}
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col space-y-2 ml-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => playVoiceAlert(alert)}
                  className="text-xs"
                >
                  <Icon name="Volume2" size={14} />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs"
                >
                  <Icon name="Share" size={14} />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Emergency Contact */}
      <div className="mt-6 p-4 bg-red-50 border border-red-200 rounded-agricultural">
        <div className="flex items-center space-x-3">
          <Icon name="Phone" size={20} className="text-red-600" />
          <div className="flex-1">
            <p className="text-sm font-medium text-red-800">Emergency Weather Helpline</p>
            <p className="text-xs text-red-600">For severe weather emergencies, call: 1800-123-4567</p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.open('tel:+918001234567')}
            className="text-red-600 border-red-300 hover:bg-red-100"
          >
            Call Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WeatherAlertsPanel;