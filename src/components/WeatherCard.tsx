import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Wind, 
  Droplets, 
  Eye, 
  Sunrise, 
  Sunset, 
  ToggleLeft, 
  ToggleRight,
  MapPin 
} from 'lucide-react';
import { WeatherIcon } from './WeatherIcon';
import { ForecastData, weatherDescriptions, formatTemperature, formatTime, getWeatherType } from '@/lib/weather';

interface WeatherCardProps {
  forecast: ForecastData;
  locationName?: string;
  className?: string;
}

export function WeatherCard({ forecast, locationName, className = "" }: WeatherCardProps) {
  const [tempUnit, setTempUnit] = useState<'C' | 'F'>('C');

  const { current, daily } = forecast;
  const weatherType = getWeatherType(current.weatherCode);
  
  const todayForecast = daily ? {
    sunrise: daily.sunrise[0],
    sunset: daily.sunset[0],
    tempMax: daily.temperatureMax[0],
    tempMin: daily.temperatureMin[0],
  } : null;

  const toggleTempUnit = () => {
    setTempUnit(prev => prev === 'C' ? 'F' : 'C');
  };

  const getWeatherCardStyle = () => {
    switch (weatherType) {
      case 'sunny':
        return 'bg-gradient-to-br from-sunny-light/10 to-sunny/10 border-sunny/20';
      case 'rainy':
        return 'bg-gradient-to-br from-rainy-light/10 to-rainy/10 border-rainy/20';
      case 'snowy':
        return 'bg-gradient-to-br from-snowy-light/10 to-snowy/10 border-snowy/20';
      case 'stormy':
        return 'bg-gradient-to-br from-stormy-light/10 to-stormy/10 border-stormy/20';
      default:
        return 'bg-gradient-to-br from-cloudy-light/10 to-cloudy/10 border-cloudy/20';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={className}
    >
      <Card className={`border-2 shadow-xl ${getWeatherCardStyle()}`}>
        <CardHeader className="pb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <CardTitle className="text-xl font-semibold">
                {locationName || 'Current Location'}
              </CardTitle>
            </div>
            <Badge variant="secondary" className="text-xs">
              {weatherDescriptions[current.weatherCode] || 'Unknown'}
            </Badge>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Current Temperature & Icon */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <WeatherIcon weatherCode={current.weatherCode} size={64} />
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-4xl font-bold">
                    {formatTemperature(current.temperature, tempUnit)}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleTempUnit}
                    className="p-1 h-auto"
                  >
                    {tempUnit === 'C' ? (
                      <ToggleLeft className="h-5 w-5" />
                    ) : (
                      <ToggleRight className="h-5 w-5" />
                    )}
                  </Button>
                </div>
                {todayForecast && (
                  <div className="text-sm text-muted-foreground mt-1">
                    H: {formatTemperature(todayForecast.tempMax, tempUnit)} • 
                    L: {formatTemperature(todayForecast.tempMin, tempUnit)}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 rounded-lg bg-card/50">
              <Wind className="h-5 w-5 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium">{current.windSpeed} km/h</div>
                <div className="text-xs text-muted-foreground">Wind</div>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 rounded-lg bg-card/50">
              <Eye className="h-5 w-5 text-muted-foreground" />
              <div>
                <div className="text-sm font-medium">{current.windDirection}°</div>
                <div className="text-xs text-muted-foreground">Direction</div>
              </div>
            </div>

            {todayForecast && (
              <>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-card/50">
                  <Sunrise className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium">
                      {formatTime(todayForecast.sunrise)}
                    </div>
                    <div className="text-xs text-muted-foreground">Sunrise</div>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-card/50">
                  <Sunset className="h-5 w-5 text-muted-foreground" />
                  <div>
                    <div className="text-sm font-medium">
                      {formatTime(todayForecast.sunset)}
                    </div>
                    <div className="text-xs text-muted-foreground">Sunset</div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Last Updated */}
          <div className="text-xs text-muted-foreground text-center pt-2 border-t border-border/50">
            Last updated: {formatTime(current.time)}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}