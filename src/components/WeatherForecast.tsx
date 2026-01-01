'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun, Cloudy, CloudRain, Thermometer } from 'lucide-react';

const fahrenheitToCelsius = (fahrenheit: number) => {
    return Math.round((fahrenheit - 32) * 5 / 9);
};

const weatherData = {
  current: {
    location: 'Sunnyvale Farms, CA',
    temp: fahrenheitToCelsius(72),
    condition: 'Sunny',
    icon: <Sun className="h-12 w-12 text-yellow-500" />,
  },
  forecast: [
    { day: 'Mon', temp: fahrenheitToCelsius(75), condition: 'Sunny', icon: <Sun className="h-6 w-6 text-yellow-500" /> },
    { day: 'Tue', temp: fahrenheitToCelsius(73), condition: 'Cloudy', icon: <Cloudy className="h-6 w-6 text-gray-500" /> },
    { day: 'Wed', temp: fahrenheitToCelsius(68), condition: 'Rainy', icon: <CloudRain className="h-6 w-6 text-blue-500" /> },
    { day: 'Thu', temp: fahrenheitToCelsius(70), condition: 'Cloudy', icon: <Cloudy className="h-6 w-6 text-gray-500" /> },
    { day: 'Fri', temp: fahrenheitToCelsius(76), condition: 'Sunny', icon: <Sun className="h-6 w-6 text-yellow-500" /> },
  ],
};

export default function WeatherForecast() {
  return (
    <Card className="w-full max-w-lg mx-auto bg-card/80 backdrop-blur-sm">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Thermometer className="text-primary" />
            Weather Forecast
        </CardTitle>
        <CardDescription>
            5-day forecast for {weatherData.current.location}. (Example data)
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row items-center justify-around text-center sm:text-left">
          <div className="flex flex-col items-center sm:items-start mb-6 sm:mb-0">
            <div className="flex items-center gap-4">
              {weatherData.current.icon}
              <div>
                <p className="text-5xl font-bold">{weatherData.current.temp}°C</p>
                <p className="text-muted-foreground">{weatherData.current.condition}</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-4 sm:gap-6">
            {weatherData.forecast.map((day) => (
              <div key={day.day} className="flex flex-col items-center gap-2">
                <p className="font-semibold">{day.day}</p>
                {day.icon}
                <p className="text-sm">{day.temp}°C</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
