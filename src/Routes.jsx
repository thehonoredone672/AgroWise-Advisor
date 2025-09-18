import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import LanguageSelection from './pages/language-selection';
import SoilAnalysisInput from './pages/soil-analysis-input';
import Login from './pages/login';
import Dashboard from './pages/dashboard';
import WeatherMonitoring from './pages/weather-monitoring';
import CultivationGuide from './pages/cultivation-guide';
import CropRecommendations from './pages/crop-recommendations';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<LanguageSelection />} />
        <Route path="/language-selection" element={<LanguageSelection />} />
        <Route path="/soil-analysis-input" element={<SoilAnalysisInput />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/weather-monitoring" element={<WeatherMonitoring />} />
        <Route path="/cultivation-guide" element={<CultivationGuide />} />
        <Route path="/crop-recommendations" element={<CropRecommendations />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;