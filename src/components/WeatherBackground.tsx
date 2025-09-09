import { motion } from 'framer-motion';
import { getWeatherType } from '@/lib/weather';

interface WeatherBackgroundProps {
  weatherCode: number;
  className?: string;
}

export function WeatherBackground({ weatherCode, className = '' }: WeatherBackgroundProps) {
  const weatherType = getWeatherType(weatherCode);

  const renderRainDrops = () => {
    return Array.from({ length: 50 }, (_, i) => (
      <motion.div
        key={i}
        className="absolute w-0.5 h-8 bg-rainy rounded-full opacity-60"
        style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 2}s`,
        }}
        animate={{
          y: ['0vh', '100vh'],
          rotate: [10, 10],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'linear',
          delay: Math.random() * 2,
        }}
      />
    ));
  };

  const renderSnowFlakes = () => {
    return Array.from({ length: 30 }, (_, i) => (
      <motion.div
        key={i}
        className="absolute w-2 h-2 bg-snowy rounded-full opacity-70"
        style={{
          left: `${Math.random() * 100}%`,
          animationDelay: `${Math.random() * 3}s`,
        }}
        animate={{
          y: ['0vh', '100vh'],
          rotate: [0, 360],
          x: [0, Math.random() * 50 - 25],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'linear',
          delay: Math.random() * 3,
        }}
      />
    ));
  };

  const renderClouds = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <motion.div
        key={i}
        className="absolute w-32 h-16 bg-cloudy/30 rounded-full opacity-40"
        style={{
          top: `${20 + Math.random() * 30}%`,
          left: '-100px',
        }}
        animate={{
          x: ['0px', 'calc(100vw + 100px)'],
        }}
        transition={{
          duration: 20 + Math.random() * 10,
          repeat: Infinity,
          ease: 'linear',
          delay: Math.random() * 20,
        }}
      />
    ));
  };

  const renderSunRays = () => {
    return (
      <motion.div
        className="absolute top-16 right-16 w-32 h-32 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
        }}
        animate={{
          rotate: [0, 360],
          scale: [1, 1.1, 1],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
    );
  };

  const renderLightning = () => {
    return Array.from({ length: 3 }, (_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 bg-white/70 origin-top"
        style={{
          left: `${20 + Math.random() * 60}%`,
          top: '10%',
          height: `${20 + Math.random() * 30}%`,
          transform: `rotate(${Math.random() * 20 - 10}deg)`,
        }}
        animate={{
          opacity: [0, 1, 0],
          scaleY: [0, 1, 0],
        }}
        transition={{
          duration: 0.2,
          repeat: Infinity,
          repeatDelay: 3 + Math.random() * 5,
          ease: 'easeInOut',
        }}
      />
    ));
  };

  const getBackgroundClass = () => {
    switch (weatherType) {
      case 'sunny':
        return 'bg-gradient-to-br from-sunny-light/20 to-sunny/20';
      case 'rainy':
        return 'bg-gradient-to-br from-rainy-light/20 to-rainy/20';
      case 'snowy':
        return 'bg-gradient-to-br from-snowy-light/20 to-snowy/20';
      case 'stormy':
        return 'bg-gradient-to-br from-stormy-light/20 to-stormy/20';
      default:
        return 'bg-gradient-to-br from-cloudy-light/20 to-cloudy/20';
    }
  };

  return (
    <div className={`fixed inset-0 pointer-events-none overflow-hidden z-0 ${getBackgroundClass()} ${className}`}>
      {weatherType === 'rainy' && renderRainDrops()}
      {weatherType === 'snowy' && renderSnowFlakes()}
      {weatherType === 'cloudy' && renderClouds()}
      {weatherType === 'sunny' && renderSunRays()}
      {weatherType === 'stormy' && (
        <>
          {renderLightning()}
          {renderClouds()}
        </>
      )}
    </div>
  );
}