interface WeatherCondition {
  main: string;
  description: string;
}

interface MainWeather {
  temp: number;
  feels_like: number;
  humidity: number;
}

export interface WeatherData {
  name: string;
  main: MainWeather;
  weather: WeatherCondition[];
}