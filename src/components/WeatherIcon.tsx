import { motion } from 'framer-motion';
import { 
  Sun, 
  Cloud, 
  CloudRain, 
  CloudSnow, 
  CloudLightning,
  Snowflake,
  CloudDrizzle 
} from 'lucide-react';
import { getWeatherType } from '@/lib/weather';

interface WeatherIconProps {
  weatherCode: number;
  size?: number;
  animated?: boolean;
  className?: string;
}

export function WeatherIcon({ 
  weatherCode, 
  size = 32, 
  animated = true, 
  className = '' 
}: WeatherIconProps) {
  const weatherType = getWeatherType(weatherCode);

  const iconProps = {
    size,
    className: `${className}`,
  };

  const animationProps = animated ? {
    animate: {
      rotate: weatherType === 'sunny' ? [0, 360] : 0,
      scale: weatherType === 'stormy' ? [1, 1.1, 1] : 1,
      y: weatherType === 'snowy' ? [0, -2, 0] : 0,
    },
    transition: {
      duration: weatherType === 'sunny' ? 8 : weatherType === 'stormy' ? 2 : 3,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    },
  } : {};

  const getIcon = () => {
    switch (weatherType) {
      case 'sunny':
        return <Sun {...iconProps} className={`${iconProps.className} text-sunny`} />;
      case 'rainy':
        if (weatherCode >= 51 && weatherCode <= 57) {
          return <CloudDrizzle {...iconProps} className={`${iconProps.className} text-rainy`} />;
        }
        return <CloudRain {...iconProps} className={`${iconProps.className} text-rainy`} />;
      case 'snowy':
        if (weatherCode === 77) {
          return <Snowflake {...iconProps} className={`${iconProps.className} text-snowy`} />;
        }
        return <CloudSnow {...iconProps} className={`${iconProps.className} text-snowy`} />;
      case 'stormy':
        return <CloudLightning {...iconProps} className={`${iconProps.className} text-stormy`} />;
      case 'cloudy':
      default:
        return <Cloud {...iconProps} className={`${iconProps.className} text-cloudy`} />;
    }
  };

  if (!animated) {
    return getIcon();
  }

  return (
    <motion.div {...animationProps}>
      {getIcon()}
    </motion.div>
  );
}