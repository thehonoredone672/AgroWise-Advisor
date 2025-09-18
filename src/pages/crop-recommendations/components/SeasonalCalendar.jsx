import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const SeasonalCalendar = ({ selectedCrops, currentMonth = new Date()?.getMonth() }) => {
  const [activeMonth, setActiveMonth] = useState(currentMonth);

  const months = [
    { name: 'जनवरी', short: 'जन', index: 0 },
    { name: 'फरवरी', short: 'फर', index: 1 },
    { name: 'मार्च', short: 'मार', index: 2 },
    { name: 'अप्रैल', short: 'अप्र', index: 3 },
    { name: 'मई', short: 'मई', index: 4 },
    { name: 'जून', short: 'जून', index: 5 },
    { name: 'जुलाई', short: 'जुल', index: 6 },
    { name: 'अगस्त', short: 'अग', index: 7 },
    { name: 'सितंबर', short: 'सित', index: 8 },
    { name: 'अक्टूबर', short: 'अक्ट', index: 9 },
    { name: 'नवंबर', short: 'नव', index: 10 },
    { name: 'दिसंबर', short: 'दिस', index: 11 }
  ];

  const seasons = {
    kharif: { name: 'खरीफ', color: 'bg-success', months: [5, 6, 7, 8, 9] },
    rabi: { name: 'रबी', color: 'bg-warning', months: [10, 11, 0, 1, 2] },
    zaid: { name: 'जायद', color: 'bg-accent', months: [2, 3, 4, 5] }
  };

  // Mock crop calendar data
  const cropCalendar = {
    0: [ // January
      { crop: 'गेहूं', activity: 'सिंचाई', icon: 'Droplets', priority: 'high' },
      { crop: 'मटर', activity: 'कटाई', icon: 'Scissors', priority: 'medium' },
      { crop: 'सरसों', activity: 'देखभाल', icon: 'Eye', priority: 'low' }
    ],
    1: [ // February
      { crop: 'गेहूं', activity: 'उर्वरक', icon: 'Sprout', priority: 'high' },
      { crop: 'चना', activity: 'कटाई', icon: 'Scissors', priority: 'medium' },
      { crop: 'आलू', activity: 'खुदाई', icon: 'Shovel', priority: 'high' }
    ],
    2: [ // March
      { crop: 'गेहूं', activity: 'कटाई', icon: 'Scissors', priority: 'high' },
      { crop: 'जौ', activity: 'कटाई', icon: 'Scissors', priority: 'medium' },
      { crop: 'तरबूज', activity: 'बुआई', icon: 'Seed', priority: 'medium' }
    ],
    3: [ // April
      { crop: 'धान', activity: 'नर्सरी', icon: 'Seedling', priority: 'high' },
      { crop: 'मक्का', activity: 'बुआई', icon: 'Seed', priority: 'medium' },
      { crop: 'खीरा', activity: 'बुआई', icon: 'Seed', priority: 'low' }
    ],
    4: [ // May
      { crop: 'धान', activity: 'रोपाई', icon: 'TreePine', priority: 'high' },
      { crop: 'कपास', activity: 'बुआई', icon: 'Seed', priority: 'medium' },
      { crop: 'भिंडी', activity: 'बुआई', icon: 'Seed', priority: 'low' }
    ],
    5: [ // June
      { crop: 'धान', activity: 'रोपाई', icon: 'TreePine', priority: 'high' },
      { crop: 'मक्का', activity: 'देखभाल', icon: 'Eye', priority: 'medium' },
      { crop: 'अरहर', activity: 'बुआई', icon: 'Seed', priority: 'medium' }
    ],
    6: [ // July
      { crop: 'धान', activity: 'निराई', icon: 'Scissors', priority: 'high' },
      { crop: 'सोयाबीन', activity: 'बुआई', icon: 'Seed', priority: 'high' },
      { crop: 'तिल', activity: 'बुआई', icon: 'Seed', priority: 'low' }
    ],
    7: [ // August
      { crop: 'धान', activity: 'सिंचाई', icon: 'Droplets', priority: 'high' },
      { crop: 'मक्का', activity: 'कटाई', icon: 'Scissors', priority: 'medium' },
      { crop: 'कपास', activity: 'देखभाल', icon: 'Eye', priority: 'medium' }
    ],
    8: [ // September
      { crop: 'धान', activity: 'फूल आना', icon: 'Flower', priority: 'high' },
      { crop: 'गन्ना', activity: 'देखभाल', icon: 'Eye', priority: 'medium' },
      { crop: 'प्याज', activity: 'बुआई', icon: 'Seed', priority: 'low' }
    ],
    9: [ // October
      { crop: 'धान', activity: 'कटाई', icon: 'Scissors', priority: 'high' },
      { crop: 'गेहूं', activity: 'बुआई', icon: 'Seed', priority: 'high' },
      { crop: 'चना', activity: 'बुआई', icon: 'Seed', priority: 'medium' }
    ],
    10: [ // November
      { crop: 'गेहूं', activity: 'सिंचाई', icon: 'Droplets', priority: 'high' },
      { crop: 'सरसों', activity: 'बुआई', icon: 'Seed', priority: 'medium' },
      { crop: 'आलू', activity: 'बुआई', icon: 'Seed', priority: 'medium' }
    ],
    11: [ // December
      { crop: 'गेहूं', activity: 'निराई', icon: 'Scissors', priority: 'high' },
      { crop: 'मटर', activity: 'बुआई', icon: 'Seed', priority: 'medium' },
      { crop: 'टमाटर', activity: 'रोपाई', icon: 'TreePine', priority: 'low' }
    ]
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-muted-foreground';
    }
  };

  const getPriorityBg = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-error/10';
      case 'medium':
        return 'bg-warning/10';
      case 'low':
        return 'bg-success/10';
      default:
        return 'bg-muted/10';
    }
  };

  const getCurrentSeason = (monthIndex) => {
    for (const [key, season] of Object.entries(seasons)) {
      if (season?.months?.includes(monthIndex)) {
        return season;
      }
    }
    return null;
  };

  const currentSeason = getCurrentSeason(activeMonth);

  return (
    <div className="bg-card border rounded-agricultural shadow-agricultural">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-accent/10 rounded-full flex items-center justify-center">
              <Icon name="Calendar" size={20} className="text-accent" />
            </div>
            <div>
              <h2 className="font-heading font-semibold text-xl text-foreground">
                फसली कैलेंडर
              </h2>
              <p className="text-sm text-muted-foreground">
                मासिक कृषि गतिविधियां
              </p>
            </div>
          </div>
          {currentSeason && (
            <div className={`px-3 py-1 ${currentSeason?.color} text-white rounded-full text-sm font-medium`}>
              {currentSeason?.name} सीजन
            </div>
          )}
        </div>
      </div>
      {/* Month Navigation */}
      <div className="p-4 border-b border-border">
        <div className="flex overflow-x-auto scrollbar-hide space-x-2">
          {months?.map((month) => (
            <button
              key={month?.index}
              onClick={() => setActiveMonth(month?.index)}
              className={`flex-shrink-0 px-4 py-2 rounded-agricultural text-sm font-medium transition-agricultural ${
                activeMonth === month?.index
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted'
              } ${month?.index === currentMonth ? 'ring-2 ring-accent ring-offset-2' : ''}`}
            >
              {month?.short}
            </button>
          ))}
        </div>
      </div>
      {/* Activities for Selected Month */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-heading font-semibold text-lg text-foreground">
            {months?.[activeMonth]?.name} की गतिविधियां
          </h3>
          <div className="text-sm text-muted-foreground">
            {cropCalendar?.[activeMonth]?.length || 0} कार्य
          </div>
        </div>

        {cropCalendar?.[activeMonth] && cropCalendar?.[activeMonth]?.length > 0 ? (
          <div className="space-y-3">
            {cropCalendar?.[activeMonth]?.map((activity, index) => (
              <div
                key={index}
                className={`p-4 rounded-agricultural border-l-4 ${getPriorityBg(activity?.priority)} ${
                  activity?.priority === 'high' ? 'border-l-error' :
                  activity?.priority === 'medium' ? 'border-l-warning' : 'border-l-success'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Icon
                      name={activity?.icon}
                      size={20}
                      className={getPriorityColor(activity?.priority)}
                    />
                    <div>
                      <h4 className="font-medium text-foreground">{activity?.crop}</h4>
                      <p className="text-sm text-muted-foreground">{activity?.activity}</p>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    activity?.priority === 'high' ? 'bg-error/20 text-error' :
                    activity?.priority === 'medium'? 'bg-warning/20 text-warning' : 'bg-success/20 text-success'
                  }`}>
                    {activity?.priority === 'high' ? 'जरूरी' :
                     activity?.priority === 'medium' ? 'मध्यम' : 'सामान्य'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Icon name="Calendar" size={48} className="mx-auto mb-4 text-muted-foreground/50" />
            <p className="text-muted-foreground">इस महीने कोई विशेष गतिविधि नहीं</p>
          </div>
        )}

        {/* Season Information */}
        {currentSeason && (
          <div className="mt-6 p-4 bg-muted/30 rounded-agricultural">
            <div className="flex items-center space-x-2 mb-2">
              <Icon name="Info" size={16} className="text-primary" />
              <span className="font-medium text-foreground">{currentSeason?.name} सीजन की जानकारी</span>
            </div>
            <p className="text-sm text-muted-foreground">
              {currentSeason?.name === 'खरीफ' && 'मानसून के साथ बोई जाने वाली फसलें। धान, मक्का, कपास, सोयाबीन मुख्य फसलें हैं।'}
              {currentSeason?.name === 'रबी' && 'सर्दी में बोई जाने वाली फसलें। गेहूं, चना, सरसों, जौ मुख्य फसलें हैं।'}
              {currentSeason?.name === 'जायद' && 'गर्मी में सिंचाई से बोई जाने वाली फसलें। तरबूज, खीरा, भिंडी मुख्य फसलें हैं।'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeasonalCalendar;