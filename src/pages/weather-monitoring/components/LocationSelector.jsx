import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const LocationSelector = ({ currentLocation, onLocationChange }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isDetecting, setIsDetecting] = useState(false);
  const [savedLocations, setSavedLocations] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Mock saved locations for Jharkhand
  const mockSavedLocations = [
    {
      id: 1,
      name: 'Ranchi',
      district: 'Ranchi',
      state: 'Jharkhand',
      coordinates: { lat: 23.3441, lng: 85.3096 },
      type: 'primary'
    },
    {
      id: 2,
      name: 'Jamshedpur',
      district: 'East Singhbhum',
      state: 'Jharkhand',
      coordinates: { lat: 22.8046, lng: 86.2029 },
      type: 'secondary'
    },
    {
      id: 3,
      name: 'Dhanbad',
      district: 'Dhanbad',
      state: 'Jharkhand',
      coordinates: { lat: 23.7957, lng: 86.4304 },
      type: 'secondary'
    },
    {
      id: 4,
      name: 'Bokaro',
      district: 'Bokaro',
      state: 'Jharkhand',
      coordinates: { lat: 23.6693, lng: 86.1511 },
      type: 'secondary'
    }
  ];

  // Mock location suggestions based on search
  const getLocationSuggestions = (query) => {
    const allLocations = [
      ...mockSavedLocations,
      {
        id: 5,
        name: 'Hazaribagh',
        district: 'Hazaribagh',
        state: 'Jharkhand',
        coordinates: { lat: 23.9929, lng: 85.3647 }
      },
      {
        id: 6,
        name: 'Deoghar',
        district: 'Deoghar',
        state: 'Jharkhand',
        coordinates: { lat: 24.4823, lng: 86.6961 }
      },
      {
        id: 7,
        name: 'Giridih',
        district: 'Giridih',
        state: 'Jharkhand',
        coordinates: { lat: 24.1901, lng: 86.3008 }
      }
    ];

    return allLocations?.filter(location =>
      location?.name?.toLowerCase()?.includes(query?.toLowerCase()) ||
      location?.district?.toLowerCase()?.includes(query?.toLowerCase())
    );
  };

  useEffect(() => {
    setSavedLocations(mockSavedLocations);
  }, []);

  const detectCurrentLocation = () => {
    setIsDetecting(true);
    
    if (navigator.geolocation) {
      navigator.geolocation?.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position?.coords;
          
          // Mock reverse geocoding for Jharkhand
          const detectedLocation = {
            name: 'Current Location',
            district: 'Ranchi', // Mock district
            state: 'Jharkhand',
            coordinates: { lat: latitude, lng: longitude },
            type: 'detected'
          };
          
          onLocationChange(detectedLocation);
          setIsDetecting(false);
        },
        (error) => {
          console.error('Geolocation error:', error);
          setIsDetecting(false);
          
          // Fallback to default location
          const fallbackLocation = mockSavedLocations?.[0];
          onLocationChange(fallbackLocation);
        }
      );
    } else {
      setIsDetecting(false);
      const fallbackLocation = mockSavedLocations?.[0];
      onLocationChange(fallbackLocation);
    }
  };

  const handleLocationSelect = (location) => {
    onLocationChange(location);
    setIsEditing(false);
    setSearchQuery('');
    setShowSuggestions(false);
  };

  const handleSearchChange = (e) => {
    const query = e?.target?.value;
    setSearchQuery(query);
    setShowSuggestions(query?.length > 0);
  };

  const suggestions = searchQuery ? getLocationSuggestions(searchQuery) : [];

  return (
    <div className="bg-card rounded-agricultural shadow-agricultural p-4 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-foreground">Location</h3>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
            className="text-xs"
          >
            <Icon name={isEditing ? "X" : "Edit"} size={16} className="mr-1" />
            {isEditing ? 'Cancel' : 'Change'}
          </Button>
        </div>
      </div>
      {!isEditing ? (
        /* Current Location Display */
        (<div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
              <Icon name="MapPin" size={20} className="text-primary" />
            </div>
            <div>
              <h4 className="font-medium text-foreground">{currentLocation?.name}</h4>
              <p className="text-sm text-muted-foreground">
                {currentLocation?.district}, {currentLocation?.state}
              </p>
              {currentLocation?.coordinates && (
                <p className="text-xs text-muted-foreground">
                  {currentLocation?.coordinates?.lat?.toFixed(4)}, {currentLocation?.coordinates?.lng?.toFixed(4)}
                </p>
              )}
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={detectCurrentLocation}
            disabled={isDetecting}
            className="text-xs"
          >
            {isDetecting ? (
              <>
                <Icon name="Loader2" size={16} className="mr-1 animate-spin" />
                Detecting...
              </>
            ) : (
              <>
                <Icon name="Navigation" size={16} className="mr-1" />
                Auto-Detect
              </>
            )}
          </Button>
        </div>)
      ) : (
        /* Location Editor */
        (<div className="space-y-4">
          {/* Search Input */}
          <div className="relative">
            <Input
              type="text"
              placeholder="Search for a location in Jharkhand..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="pr-10"
            />
            <Icon 
              name="Search" 
              size={16} 
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground"
            />
            
            {/* Search Suggestions */}
            {showSuggestions && suggestions?.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-agricultural shadow-agricultural-lg z-50 max-h-60 overflow-y-auto">
                {suggestions?.map((location) => (
                  <button
                    key={location?.id}
                    onClick={() => handleLocationSelect(location)}
                    className="w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-muted transition-agricultural"
                  >
                    <Icon name="MapPin" size={16} className="text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">{location?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {location?.district}, {location?.state}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
          {/* Quick Actions */}
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={detectCurrentLocation}
              disabled={isDetecting}
              className="text-xs"
            >
              {isDetecting ? (
                <>
                  <Icon name="Loader2" size={16} className="mr-1 animate-spin" />
                  Detecting...
                </>
              ) : (
                <>
                  <Icon name="Navigation" size={16} className="mr-1" />
                  Use Current Location
                </>
              )}
            </Button>
          </div>
          {/* Saved Locations */}
          <div>
            <h4 className="text-sm font-medium text-foreground mb-3">Saved Locations</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {savedLocations?.map((location) => (
                <button
                  key={location?.id}
                  onClick={() => handleLocationSelect(location)}
                  className={`flex items-center space-x-3 p-3 rounded-agricultural border transition-agricultural text-left ${
                    currentLocation?.id === location?.id
                      ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    location?.type === 'primary' ? 'bg-primary/10' : 'bg-muted'
                  }`}>
                    <Icon 
                      name={location?.type === 'primary' ? "Home" : "MapPin"} 
                      size={16} 
                      className={location?.type === 'primary' ? 'text-primary' : 'text-muted-foreground'}
                    />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-foreground text-sm">{location?.name}</p>
                    <p className="text-xs text-muted-foreground">{location?.district}</p>
                  </div>
                  {currentLocation?.id === location?.id && (
                    <Icon name="Check" size={16} className="text-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>
          {/* Map Preview */}
          <div className="bg-muted rounded-agricultural p-4">
            <div className="flex items-center justify-between mb-2">
              <h4 className="text-sm font-medium text-foreground">Location Preview</h4>
              <Button variant="ghost" size="sm" className="text-xs">
                <Icon name="ExternalLink" size={14} className="mr-1" />
                Open in Maps
              </Button>
            </div>
            <div className="w-full h-32 bg-background rounded-agricultural-sm overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                loading="lazy"
                title={currentLocation?.name}
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://www.google.com/maps?q=${currentLocation?.coordinates?.lat || 23.3441},${currentLocation?.coordinates?.lng || 85.3096}&z=14&output=embed`}
                className="border-0"
              />
            </div>
          </div>
        </div>)
      )}
    </div>
  );
};

export default LocationSelector;