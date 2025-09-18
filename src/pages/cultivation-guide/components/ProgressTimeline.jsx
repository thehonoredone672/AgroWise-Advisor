import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressTimeline = ({ phases, currentPhase, completedPhases }) => {
  const getPhaseStatus = (phaseId) => {
    if (completedPhases?.includes(phaseId)) return 'completed';
    if (phaseId === currentPhase) return 'active';
    return 'pending';
  };

  const getStatusStyles = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-success text-success-foreground border-success';
      case 'active':
        return 'bg-accent text-accent-foreground border-accent';
      default:
        return 'bg-muted text-muted-foreground border-border';
    }
  };

  const getConnectorStyles = (status) => {
    return status === 'completed' ? 'bg-success' : 'bg-border';
  };

  return (
    <div className="bg-card border-agricultural shadow-agricultural p-6 mb-6">
      <h2 className="text-xl font-heading font-semibold text-foreground mb-6 flex items-center">
        <Icon name="Timeline" size={24} className="mr-3 text-primary" />
        खेती की प्रगति
      </h2>
      <div className="relative">
        {phases?.map((phase, index) => {
          const status = getPhaseStatus(phase?.id);
          const isLast = index === phases?.length - 1;

          return (
            <div key={phase?.id} className="relative flex items-center mb-8 last:mb-0">
              {/* Timeline Connector */}
              {!isLast && (
                <div className="absolute left-6 top-12 w-0.5 h-16 -ml-px">
                  <div className={`w-full h-full ${getConnectorStyles(status)}`} />
                </div>
              )}
              {/* Phase Icon */}
              <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center z-10 ${getStatusStyles(status)}`}>
                {status === 'completed' ? (
                  <Icon name="Check" size={20} />
                ) : (
                  <Icon name={phase?.icon} size={20} />
                )}
              </div>
              {/* Phase Info */}
              <div className="ml-4 flex-1">
                <div className="flex items-center justify-between">
                  <h3 className={`font-medium ${
                    status === 'active' ? 'text-accent' : 
                    status === 'completed' ? 'text-success' : 'text-foreground'
                  }`}>
                    {phase?.title}
                  </h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    status === 'completed' ? 'bg-success/10 text-success' :
                    status === 'active' ? 'bg-accent/10 text-accent' : 'bg-muted text-muted-foreground'
                  }`}>
                    {status === 'completed' ? 'पूर्ण' : 
                     status === 'active' ? 'चालू' : 'बाकी'}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                  {phase?.duration}
                </p>
                {status === 'active' && (
                  <div className="mt-2">
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-accent h-2 rounded-full transition-agricultural"
                        style={{ width: `${phase?.progress || 0}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      {phase?.progress || 0}% पूर्ण
                    </p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {/* Overall Progress */}
      <div className="mt-6 pt-6 border-t border-border">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">कुल प्रगति</span>
          <span className="text-sm text-muted-foreground">
            {completedPhases?.length}/{phases?.length} चरण पूर्ण
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-3">
          <div 
            className="bg-primary h-3 rounded-full transition-agricultural"
            style={{ width: `${(completedPhases?.length / phases?.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default ProgressTimeline;