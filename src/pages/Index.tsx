import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { MapPin, Navigation, Loader2, RefreshCw } from 'lucide-react';

import { WeatherBackground } from '@/components/WeatherBackground';
import { SearchBar } from '@/components/SearchBar';
import { WeatherCard } from '@/components/WeatherCard';
import { LocalSidebar } from '@/components/LocalSidebar';
import { 
  LocationData, 
  ForecastData, 
  getWeatherData, 
  getCurrentLocation 
} from '@/lib/weather';

// Default location - Quezon City
const DEFAULT_LOCATION: LocationData = {
  latitude: 14.6760,
  longitude: 121.0437,
  name: 'Quezon City',
  country: 'Philippines',
};

const Index = () => {
  const [forecast, setForecast] = useState<ForecastData | null>(null);
  const [currentLocation, setCurrentLocation] = useState<LocationData>(DEFAULT_LOCATION);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchWeatherData = async (location: LocationData, showRefreshToast = false) => {
    try {
      if (showRefreshToast) {
        setIsRefreshing(true);
      } else {
        setIsLoading(true);
      }

      const data = await getWeatherData(location.latitude, location.longitude);
      setForecast(data);
      setCurrentLocation(location);
      
      if (showRefreshToast) {
        toast.success('Weather data updated successfully!');
      }
    } catch (error) {
      console.error('Error fetching weather:', error);
      toast.error('Failed to fetch weather data. Please try again.');
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  const handleLocationSelect = (location: LocationData) => {
    fetchWeatherData(location);
  };

  const handleUseCurrentLocation = async () => {
    try {
      setIsLoading(true);
      toast.loading('Getting your location...');
      
      const position = await getCurrentLocation();
      const location: LocationData = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        name: 'Your Location',
        country: '',
      };
      
      await fetchWeatherData(location);
      toast.success('Location updated successfully!');
    } catch (error) {
      console.error('Error getting location:', error);
      toast.error('Could not get your location. Using Quezon City as default.');
      fetchWeatherData(DEFAULT_LOCATION);
    }
  };

  const handleRefresh = () => {
    fetchWeatherData(currentLocation, true);
  };

  useEffect(() => {
    // Initialize with default location
    fetchWeatherData(DEFAULT_LOCATION);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center space-y-4"
        >
          <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary" />
          <div className="text-xl font-semibold">Loading Weather Data...</div>
          <div className="text-muted-foreground">Getting the latest forecast for you</div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated Background */}
      {forecast && (
        <WeatherBackground weatherCode={forecast.current.weatherCode} />
      )}

      {/* Main Content */}
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="container mx-auto px-6 py-8"
        >
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <h1 className="text-4xl lg:text-5xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Weather Hub
              </h1>
              <p className="text-muted-foreground mt-2 text-lg">
                Your local weather center for Quezon City
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={handleUseCurrentLocation}
                className="flex items-center gap-2"
              >
                <Navigation className="h-4 w-4" />
                Use My Location
              </Button>
              
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                disabled={isRefreshing}
                className="flex items-center gap-2"
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                Refresh
              </Button>
            </div>
          </div>
        </motion.header>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="container mx-auto px-6 mb-8"
        >
          <SearchBar 
            onLocationSelect={handleLocationSelect}
            placeholder="Search for any city worldwide..."
            className="mx-auto"
          />
        </motion.div>

        {/* Main Content Grid */}
        <div className="container mx-auto px-6 pb-12">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <motion.aside
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="lg:w-80 shrink-0"
            >
              <LocalSidebar />
            </motion.aside>

            {/* Weather Content */}
            <motion.main
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="flex-1 space-y-8"
            >
              {forecast && (
                <WeatherCard
                  forecast={forecast}
                  locationName={currentLocation.name}
                  className="max-w-2xl mx-auto"
                />
              )}

              {/* Additional Info Card */}
              <Card className="max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    About This Location
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 text-sm text-muted-foreground">
                    <p>
                      Coordinates: {currentLocation.latitude.toFixed(4)}°N, {currentLocation.longitude.toFixed(4)}°E
                    </p>
                    {currentLocation.country && (
                      <p>Country: {currentLocation.country}</p>
                    )}
                    <Separator />
                    <p className="text-xs">
                      Weather data provided by Open-Meteo API. Data is updated hourly and may not reflect real-time conditions.
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* About Developer Card */}
              <Card className="max-w-2xl mx-auto">
                <CardHeader>
                  <CardTitle className="text-center">About the Developer</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center space-y-3">
                    <p className="text-lg font-medium">Louisse Dominique Bertillo</p>
                    <p className="text-sm text-muted-foreground">
                      Weather Hub for Quezon City
                    </p>
                    <a 
                      href="https://hesucrypt.github.io/Portfolio/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-medium"
                    >
                      View Portfolio
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  </div>
                </CardContent>
              </Card>
            </motion.main>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;