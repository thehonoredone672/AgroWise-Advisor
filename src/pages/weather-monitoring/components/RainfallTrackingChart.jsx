import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RainfallTrackingChart = ({ rainfallData }) => {
  const [viewMode, setViewMode] = useState('monthly'); // 'monthly' or 'seasonal'
  const [chartType, setChartType] = useState('bar'); // 'bar' or 'line'

  const monthlyData = [
    { month: 'Jan', rainfall: 15, average: 25, year: 2024 },
    { month: 'Feb', rainfall: 8, average: 20, year: 2024 },
    { month: 'Mar', rainfall: 12, average: 18, year: 2024 },
    { month: 'Apr', rainfall: 45, average: 35, year: 2024 },
    { month: 'May', rainfall: 78, average: 65, year: 2024 },
    { month: 'Jun', rainfall: 145, average: 120, year: 2024 },
    { month: 'Jul', rainfall: 198, average: 180, year: 2024 },
    { month: 'Aug', rainfall: 165, average: 170, year: 2024 },
    { month: 'Sep', rainfall: 125, average: 140, year: 2024 },
    { month: 'Oct', rainfall: 85, average: 95, year: 2024 },
    { month: 'Nov', rainfall: 35, average: 45, year: 2024 },
    { month: 'Dec', rainfall: 18, average: 30, year: 2024 }
  ];

  const seasonalData = [
    { season: 'Winter\n(Dec-Feb)', rainfall: 41, average: 75, crops: 'Wheat, Mustard' },
    { season: 'Summer\n(Mar-May)', rainfall: 135, average: 118, crops: 'Rice Prep' },
    { season: 'Monsoon\n(Jun-Sep)', rainfall: 633, average: 610, crops: 'Rice, Sugarcane' },
    { season: 'Post-Monsoon\n(Oct-Nov)', rainfall: 120, average: 140, crops: 'Harvest' }
  ];

  const currentData = viewMode === 'monthly' ? monthlyData : seasonalData;

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-popover border border-border rounded-agricultural p-3 shadow-agricultural-lg">
          <p className="font-medium text-foreground mb-2">{label}</p>
          <div className="space-y-1">
            <p className="text-sm text-blue-600">
              <span className="inline-block w-3 h-3 bg-blue-600 rounded-full mr-2"></span>
              Actual: {payload?.[0]?.value}mm
            </p>
            <p className="text-sm text-green-600">
              <span className="inline-block w-3 h-3 bg-green-600 rounded-full mr-2"></span>
              Average: {payload?.[1]?.value || data?.average}mm
            </p>
            {data?.crops && (
              <p className="text-xs text-muted-foreground mt-2">
                Main crops: {data?.crops}
              </p>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  const getTotalRainfall = () => {
    return currentData?.reduce((sum, item) => sum + item?.rainfall, 0);
  };

  const getAverageRainfall = () => {
    return Math.round(currentData?.reduce((sum, item) => sum + item?.average, 0));
  };

  const getRainfallStatus = () => {
    const total = getTotalRainfall();
    const average = getAverageRainfall();
    const percentage = ((total - average) / average * 100);
    
    if (percentage > 20) return { status: 'Excess', color: 'text-blue-600', icon: 'TrendingUp' };
    if (percentage > 0) return { status: 'Above Normal', color: 'text-green-600', icon: 'TrendingUp' };
    if (percentage > -20) return { status: 'Below Normal', color: 'text-yellow-600', icon: 'TrendingDown' };
    return { status: 'Deficit', color: 'text-red-600', icon: 'TrendingDown' };
  };

  const rainfallStatus = getRainfallStatus();

  return (
    <div className="bg-card rounded-agricultural shadow-agricultural-lg p-6 mb-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 space-y-4 sm:space-y-0">
        <div>
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Rainfall Tracking
          </h2>
          <p className="text-sm text-muted-foreground">
            Monitor precipitation patterns for better crop planning
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          {/* View Mode Toggle */}
          <div className="flex bg-muted rounded-agricultural p-1">
            <Button
              variant={viewMode === 'monthly' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('monthly')}
              className="text-xs"
            >
              Monthly
            </Button>
            <Button
              variant={viewMode === 'seasonal' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('seasonal')}
              className="text-xs"
            >
              Seasonal
            </Button>
          </div>
          
          {/* Chart Type Toggle */}
          <div className="flex bg-muted rounded-agricultural p-1">
            <Button
              variant={chartType === 'bar' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setChartType('bar')}
              className="text-xs p-2"
            >
              <Icon name="BarChart3" size={16} />
            </Button>
            <Button
              variant={chartType === 'line' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setChartType('line')}
              className="text-xs p-2"
            >
              <Icon name="TrendingUp" size={16} />
            </Button>
          </div>
        </div>
      </div>
      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-blue-50 rounded-agricultural p-4 text-center">
          <Icon name="CloudRain" size={24} className="text-blue-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-blue-600">{getTotalRainfall()}mm</p>
          <p className="text-sm text-blue-800">Total Rainfall</p>
          <p className="text-xs text-blue-600 mt-1">
            {viewMode === 'monthly' ? 'This Year' : 'Current Cycle'}
          </p>
        </div>
        
        <div className="bg-green-50 rounded-agricultural p-4 text-center">
          <Icon name="Calendar" size={24} className="text-green-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-green-600">{getAverageRainfall()}mm</p>
          <p className="text-sm text-green-800">Historical Average</p>
          <p className="text-xs text-green-600 mt-1">Last 5 Years</p>
        </div>
        
        <div className="bg-gray-50 rounded-agricultural p-4 text-center">
          <Icon name={rainfallStatus?.icon} size={24} className={`${rainfallStatus?.color} mx-auto mb-2`} />
          <p className={`text-2xl font-bold ${rainfallStatus?.color}`}>
            {Math.abs(Math.round((getTotalRainfall() - getAverageRainfall()) / getAverageRainfall() * 100))}%
          </p>
          <p className="text-sm text-gray-800">{rainfallStatus?.status}</p>
          <p className="text-xs text-gray-600 mt-1">vs Average</p>
        </div>
      </div>
      {/* Chart */}
      <div className="bg-background rounded-agricultural p-4 mb-4">
        <div className="w-full h-80">
          <ResponsiveContainer width="100%" height="100%">
            {chartType === 'bar' ? (
              <BarChart data={currentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                <XAxis 
                  dataKey={viewMode === 'monthly' ? 'month' : 'season'} 
                  tick={{ fontSize: 12 }}
                  stroke="#666666"
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  stroke="#666666"
                  label={{ value: 'Rainfall (mm)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="rainfall" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="average" fill="#10B981" radius={[4, 4, 0, 0]} opacity={0.7} />
              </BarChart>
            ) : (
              <LineChart data={currentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E5E5" />
                <XAxis 
                  dataKey={viewMode === 'monthly' ? 'month' : 'season'} 
                  tick={{ fontSize: 12 }}
                  stroke="#666666"
                />
                <YAxis 
                  tick={{ fontSize: 12 }}
                  stroke="#666666"
                  label={{ value: 'Rainfall (mm)', angle: -90, position: 'insideLeft' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="rainfall" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
                />
                <Line 
                  type="monotone" 
                  dataKey="average" 
                  stroke="#10B981" 
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={{ fill: '#10B981', strokeWidth: 2, r: 3 }}
                />
              </LineChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>
      {/* Legend and Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-muted rounded-agricultural p-4">
          <h3 className="font-medium text-foreground mb-3 flex items-center">
            <Icon name="Info" size={16} className="mr-2" />
            Chart Legend
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-600 rounded"></div>
              <span className="text-muted-foreground">Actual Rainfall</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-600 rounded opacity-70"></div>
              <span className="text-muted-foreground">Historical Average</span>
            </div>
          </div>
        </div>
        
        <div className="bg-muted rounded-agricultural p-4">
          <h3 className="font-medium text-foreground mb-3 flex items-center">
            <Icon name="Lightbulb" size={16} className="mr-2" />
            Farming Insights
          </h3>
          <div className="text-sm text-muted-foreground space-y-1">
            {rainfallStatus?.status === 'Excess' && (
              <p>• Consider drainage systems and disease prevention</p>
            )}
            {rainfallStatus?.status === 'Deficit' && (
              <p>• Plan irrigation and drought-resistant crops</p>
            )}
            <p>• Monitor soil moisture levels regularly</p>
            <p>• Adjust planting schedules based on rainfall patterns</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RainfallTrackingChart;