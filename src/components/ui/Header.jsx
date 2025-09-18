import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const primaryNavItems = [
    {
      label: 'Dashboard',
      path: '/dashboard',
      icon: 'Home',
      description: 'Farming hub'
    },
    {
      label: 'Crop Guide',
      path: '/crop-recommendations',
      icon: 'Sprout',
      description: 'AI recommendations'
    },
    {
      label: 'Cultivation',
      path: '/cultivation-guide',
      icon: 'BookOpen',
      description: 'Growing guide'
    },
    {
      label: 'Weather',
      path: '/weather-monitoring',
      icon: 'CloudSun',
      description: 'Weather data'
    }
  ];

  const secondaryNavItems = [
    {
      label: 'Soil Analysis',
      path: '/soil-analysis-input',
      icon: 'TestTube',
      description: 'Soil testing'
    }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  return (
    <header className="sticky top-0 z-navigation bg-background border-b border-border shadow-agricultural">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <div 
              className="flex items-center cursor-pointer transition-agricultural hover:opacity-80"
              onClick={() => handleNavigation('/dashboard')}
            >
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-3">
                <Icon name="Wheat" size={24} color="white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-heading font-semibold text-foreground">
                  AgriCrop Advisor
                </h1>
                <p className="text-xs font-caption text-muted-foreground">
                  Smart Farming Solutions
                </p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {primaryNavItems?.map((item) => (
              <Button
                key={item?.path}
                variant={isActivePath(item?.path) ? "default" : "ghost"}
                onClick={() => handleNavigation(item?.path)}
                className="flex items-center space-x-2 px-4 py-2"
              >
                <Icon name={item?.icon} size={18} />
                <span className="font-medium">{item?.label}</span>
              </Button>
            ))}
            
            {/* More Menu */}
            <div className="relative">
              <Button
                variant="ghost"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="flex items-center space-x-2 px-4 py-2"
              >
                <Icon name="MoreHorizontal" size={18} />
                <span className="font-medium">More</span>
              </Button>
              
              {isMenuOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-popover border border-border rounded-agricultural shadow-agricultural-lg z-50">
                  <div className="py-2">
                    {secondaryNavItems?.map((item) => (
                      <button
                        key={item?.path}
                        onClick={() => handleNavigation(item?.path)}
                        className={`w-full flex items-center px-4 py-2 text-sm transition-agricultural hover:bg-muted ${
                          isActivePath(item?.path) ? 'bg-muted text-primary' : 'text-foreground'
                        }`}
                      >
                        <Icon name={item?.icon} size={16} className="mr-3" />
                        <div className="text-left">
                          <div className="font-medium">{item?.label}</div>
                          <div className="text-xs text-muted-foreground">{item?.description}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2"
            >
              <Icon name={isMenuOpen ? "X" : "Menu"} size={24} />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background">
            <div className="py-4 space-y-2">
              {[...primaryNavItems, ...secondaryNavItems]?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center px-4 py-3 text-left transition-agricultural rounded-agricultural-sm ${
                    isActivePath(item?.path) 
                      ? 'bg-primary text-primary-foreground' 
                      : 'text-foreground hover:bg-muted'
                  }`}
                >
                  <Icon 
                    name={item?.icon} 
                    size={20} 
                    className="mr-4"
                    color={isActivePath(item?.path) ? 'currentColor' : undefined}
                  />
                  <div>
                    <div className="font-medium">{item?.label}</div>
                    <div className={`text-sm ${
                      isActivePath(item?.path) 
                        ? 'text-primary-foreground/80' 
                        : 'text-muted-foreground'
                    }`}>
                      {item?.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
      {/* Click outside to close menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-40 lg:hidden" 
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;