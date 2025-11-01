// Weather and Season-based Farming Tips Service
import axios from 'axios';

export class WeatherService {
  constructor() {
    // Using OpenWeatherMap API (free tier available)
    this.apiKey = import.meta.env.VITE_WEATHER_API_KEY || 'demo-key';
    this.baseUrl = 'https://api.openweathermap.org/data/2.5';
  }

  // Get current weather data
  async getCurrentWeather(lat, lon) {
    try {
      if (this.apiKey === 'demo-key') {
        return this.getMockWeatherData(lat, lon);
      }

      const response = await axios.get(`${this.baseUrl}/weather`, {
        params: {
          lat,
          lon,
          appid: this.apiKey,
          units: 'metric'
        }
      });

      return {
        temperature: response.data.main.temp,
        humidity: response.data.main.humidity,
        pressure: response.data.main.pressure,
        windSpeed: response.data.wind.speed,
        description: response.data.weather[0].description,
        main: response.data.weather[0].main,
        location: response.data.name,
        country: response.data.sys.country,
        sunrise: new Date(response.data.sys.sunrise * 1000),
        sunset: new Date(response.data.sys.sunset * 1000)
      };
    } catch (error) {
      console.error('Weather API error:', error);
      return this.getMockWeatherData(lat, lon);
    }
  }

  // Get 5-day weather forecast
  async getWeatherForecast(lat, lon) {
    try {
      if (this.apiKey === 'demo-key') {
        return this.getMockForecastData();
      }

      const response = await axios.get(`${this.baseUrl}/forecast`, {
        params: {
          lat,
          lon,
          appid: this.apiKey,
          units: 'metric'
        }
      });

      return response.data.list.slice(0, 5).map(item => ({
        date: new Date(item.dt * 1000),
        temperature: item.main.temp,
        humidity: item.main.humidity,
        description: item.weather[0].description,
        main: item.weather[0].main,
        windSpeed: item.wind.speed
      }));
    } catch (error) {
      console.error('Forecast API error:', error);
      return this.getMockForecastData();
    }
  }

  // Mock weather data for demo
  getMockWeatherData(lat, lon) {
    const mockData = {
      temperature: 28,
      humidity: 65,
      pressure: 1013,
      windSpeed: 3.5,
      description: 'partly cloudy',
      main: 'Clouds',
      location: 'Demo Location',
      country: 'IN',
      sunrise: new Date(),
      sunset: new Date()
    };

    // Simulate different weather based on coordinates
    if (lat > 25) { // Northern regions
      mockData.temperature = 22;
      mockData.humidity = 70;
      mockData.description = 'light rain';
      mockData.main = 'Rain';
    } else if (lat < 15) { // Southern regions
      mockData.temperature = 32;
      mockData.humidity = 80;
      mockData.description = 'hot and humid';
      mockData.main = 'Clear';
    }

    return mockData;
  }

  getMockForecastData() {
    return Array.from({ length: 5 }, (_, i) => ({
      date: new Date(Date.now() + i * 24 * 60 * 60 * 1000),
      temperature: 25 + Math.random() * 10,
      humidity: 60 + Math.random() * 20,
      description: ['sunny', 'cloudy', 'rainy', 'partly cloudy'][Math.floor(Math.random() * 4)],
      main: ['Clear', 'Clouds', 'Rain', 'Clouds'][Math.floor(Math.random() * 4)],
      windSpeed: 2 + Math.random() * 5
    }));
  }

  // Determine current season based on location and date
  getCurrentSeason(lat, date = new Date()) {
    const month = date.getMonth() + 1; // 1-12
    const isNorthern = lat > 0;

    if (isNorthern) {
      if (month >= 3 && month <= 5) return 'spring';
      if (month >= 6 && month <= 8) return 'summer';
      if (month >= 9 && month <= 11) return 'autumn';
      return 'winter';
    } else {
      if (month >= 3 && month <= 5) return 'autumn';
      if (month >= 6 && month <= 8) return 'winter';
      if (month >= 9 && month <= 11) return 'spring';
      return 'summer';
    }
  }

  // Get Indian agricultural seasons
  getIndianSeason(date = new Date()) {
    const month = date.getMonth() + 1;
    
    if (month >= 6 && month <= 9) return 'kharif'; // Monsoon season
    if (month >= 10 && month <= 3) return 'rabi'; // Winter season
    return 'zaid'; // Summer season (April-May)
  }
}

export class FarmingTipsService {
  constructor() {
    this.weatherService = new WeatherService();
  }

  // Generate dynamic farming tips based on weather, season, and location
  async getDynamicTips(location, language = 'en') {
    try {
      let weather = null;
      let forecast = null;

      if (location && location.coordinates) {
        weather = await this.weatherService.getCurrentWeather(
          location.coordinates.latitude,
          location.coordinates.longitude
        );
        forecast = await this.weatherService.getWeatherForecast(
          location.coordinates.latitude,
          location.coordinates.longitude
        );
      }

      const season = location?.coordinates 
        ? this.weatherService.getCurrentSeason(location.coordinates.latitude)
        : 'spring';
      
      const indianSeason = this.weatherService.getIndianSeason();

      return this.generateTips(weather, forecast, season, indianSeason, location, language);
    } catch (error) {
      console.error('Error generating dynamic tips:', error);
      return this.getDefaultTips(language);
    }
  }

  generateTips(weather, forecast, season, indianSeason, location, language) {
    const tips = [];

    // Weather-based tips
    if (weather) {
      tips.push(...this.getWeatherBasedTips(weather, language));
    }

    // Season-based tips
    tips.push(...this.getSeasonBasedTips(season, indianSeason, language));

    // Forecast-based tips
    if (forecast) {
      tips.push(...this.getForecastBasedTips(forecast, language));
    }

    // Location-specific tips
    if (location) {
      tips.push(...this.getLocationBasedTips(location, language));
    }

    return tips.slice(0, 6); // Return top 6 tips
  }

  getWeatherBasedTips(weather, language) {
    const tips = [];
    
    const translations = {
      en: {
        highTemp: `High temperature (${Math.round(weather.temperature)}°C) detected. Increase irrigation frequency and provide shade for sensitive crops.`,
        lowTemp: `Cool weather (${Math.round(weather.temperature)}°C). Protect crops from frost and reduce watering frequency.`,
        highHumidity: `High humidity (${weather.humidity}%) increases disease risk. Ensure good air circulation and apply preventive fungicides.`,
        lowHumidity: `Low humidity (${weather.humidity}%). Increase irrigation and consider mulching to retain soil moisture.`,
        rainy: `Rainy weather detected. Ensure proper drainage and watch for fungal diseases. Avoid fertilizer application.`,
        windy: `High wind speed (${Math.round(weather.windSpeed)} m/s). Provide support to tall crops and check for physical damage.`
      },
      hi: {
        highTemp: `उच्च तापमान (${Math.round(weather.temperature)}°C) का पता चला। सिंचाई की आवृत्ति बढ़ाएं और संवेदनशील फसलों को छाया प्रदान करें।`,
        lowTemp: `ठंडा मौसम (${Math.round(weather.temperature)}°C)। फसलों को पाले से बचाएं और पानी देना कम करें।`,
        highHumidity: `उच्च आर्द्रता (${weather.humidity}%) से बीमारी का खतरा बढ़ता है। अच्छी हवा का संचार सुनिश्चित करें और रोगनिरोधी कवकनाशी का प्रयोग करें।`,
        lowHumidity: `कम आर्द्रता (${weather.humidity}%)। सिंचाई बढ़ाएं और मिट्टी की नमी बनाए रखने के लिए मल्चिंग करें।`,
        rainy: `बारिश का मौसम। उचित जल निकासी सुनिश्चित करें और फंगल रोगों पर नजर रखें। उर्वरक का प्रयोग न करें।`,
        windy: `तेज हवा (${Math.round(weather.windSpeed)} मी/से)। लंबी फसलों को सहारा दें और शारीरिक नुकसान की जांच करें।`
      },
      ta: {
        highTemp: `அதிக வெப்பநிலை (${Math.round(weather.temperature)}°C) கண்டறியப்பட்டது. நீர்ப்பாசன அதிர்வெண்ணை அதிகரித்து உணர்திறன் பயிர்களுக்கு நிழல் வழங்கவும்.`,
        lowTemp: `குளிர்ந்த காலநிலை (${Math.round(weather.temperature)}°C). பயிர்களை உறைபனியிலிருந்து பாதுகாத்து நீர்ப்பாசன அதிர்வெண்ணை குறைக்கவும்.`,
        highHumidity: `அதிக ஈரப்பதம் (${weather.humidity}%) நோய் அபாயத்தை அதிகரிக்கிறது. நல்ல காற்று சுழற்சியை உறுதிசெய்து தடுப்பு பூஞ்சைக் கொல்லிகளைப் பயன்படுத்தவும்.`,
        lowHumidity: `குறைந்த ஈரப்பதம் (${weather.humidity}%). நீர்ப்பாசனத்தை அதிகரித்து மண்ணின் ஈரப்பதத்தை தக்கவைக்க மல்ச்சிங் செய்யவும்.`,
        rainy: `மழை காலநிலை கண்டறியப்பட்டது. சரியான வடிகால் உறுதிசெய்து பூஞ்சை நோய்களைக் கவனிக்கவும். உரப் பயன்பாட்டைத் தவிர்க்கவும்.`,
        windy: `அதிக காற்றின் வேகம் (${Math.round(weather.windSpeed)} மீ/வி). உயரமான பயிர்களுக்கு ஆதரவு வழங்கி உடல் சேதத்தைச் சரிபார்க்கவும்.`
      }
    };

    const t = translations[language] || translations.en;

    // Temperature-based tips
    if (weather.temperature > 35) {
      tips.push({ type: 'temperature', icon: '🌡️', tip: t.highTemp, priority: 'high' });
    } else if (weather.temperature < 10) {
      tips.push({ type: 'temperature', icon: '❄️', tip: t.lowTemp, priority: 'high' });
    }

    // Humidity-based tips
    if (weather.humidity > 80) {
      tips.push({ type: 'humidity', icon: '💧', tip: t.highHumidity, priority: 'medium' });
    } else if (weather.humidity < 40) {
      tips.push({ type: 'humidity', icon: '🏜️', tip: t.lowHumidity, priority: 'medium' });
    }

    // Weather condition tips
    if (weather.main === 'Rain') {
      tips.push({ type: 'rain', icon: '🌧️', tip: t.rainy, priority: 'high' });
    }

    // Wind-based tips
    if (weather.windSpeed > 5) {
      tips.push({ type: 'wind', icon: '💨', tip: t.windy, priority: 'medium' });
    }

    return tips;
  }

  getSeasonBasedTips(season, indianSeason, language) {
    const translations = {
      en: {
        kharif: 'Kharif season: Plant rice, cotton, sugarcane. Ensure proper drainage for monsoon rains.',
        rabi: 'Rabi season: Sow wheat, barley, peas. Take advantage of cool weather for better yields.',
        zaid: 'Zaid season: Focus on irrigation. Plant watermelon, cucumber, fodder crops.',
        spring: 'Spring season: Prepare fields for summer crops. Check irrigation systems.',
        summer: 'Summer season: Conserve water. Use mulching and drip irrigation.',
        monsoon: 'Monsoon season: Ensure drainage. Watch for pest and disease outbreaks.',
        winter: 'Winter season: Protect crops from frost. Reduce irrigation frequency.'
      },
      hi: {
        kharif: 'खरीफ सीजन: धान, कपास, गन्ना बोएं। मानसूनी बारिश के लिए उचित जल निकासी सुनिश्चित करें।',
        rabi: 'रबी सीजन: गेहूं, जौ, मटर बोएं। बेहतर उपज के लिए ठंडे मौसम का फायदा उठाएं।',
        zaid: 'जायद सीजन: सिंचाई पर ध्यान दें। तरबूज, खीरा, चारा फसलें लगाएं।',
        spring: 'वसंत ऋतु: गर्मी की फसलों के लिए खेत तैयार करें। सिंचाई प्रणाली की जांच करें।',
        summer: 'गर्मी का मौसम: पानी का संरक्षण करें। मल्चिंग और ड्रिप सिंचाई का उपयोग करें।',
        monsoon: 'मानसून सीजन: जल निकासी सुनिश्चित करें। कीट और रोग के प्रकोप पर नजर रखें।',
        winter: 'सर्दी का मौसम: फसलों को पाले से बचाएं। सिंचाई की आवृत्ति कम करें।'
      },
      ta: {
        kharif: 'கரீப் பருவம்: நெல், பருத்தி, கரும்பு நடவு செய்யுங்கள். பருவமழைக்கு சரியான வடிகால் உறுதிசெய்யுங்கள்.',
        rabi: 'ரபி பருவம்: கோதுமை, பார்லி, பட்டாணி விதைக்கவும். சிறந்த மகசூலுக்கு குளிர்ந்த காலநிலையைப் பயன்படுத்துங்கள்.',
        zaid: 'ஜாயித் பருவம்: நீர்ப்பாசனத்தில் கவனம் செலுத்துங்கள். தர்பூசணி, வெள்ளரி, தீவன பயிர்கள் நடுங்கள்.',
        spring: 'வசந்த காலம்: கோடை பயிர்களுக்கு வயல்களைத் தயார் செய்யுங்கள். நீர்ப்பாசன அமைப்புகளைச் சரிபார்க்கவும்.',
        summer: 'கோடை காலம்: நீரைப் பாதுகாக்கவும். மல்ச்சிங் மற்றும் சொட்டு நீர்ப்பாசனத்தைப் பயன்படுத்துங்கள்.',
        monsoon: 'பருவமழை காலம்: வடிகால் உறுதிசெய்யுங்கள். பூச்சி மற்றும் நோய் வெடிப்புகளைக் கவனிக்கவும்.',
        winter: 'குளிர்காலம்: பயிர்களை உறைபனியிலிருந்து பாதுகாக்கவும். நீர்ப்பாசன அதிர்வெண்ணைக் குறைக்கவும்.'
      }
    };

    const t = translations[language] || translations.en;
    const tips = [];

    // Indian agricultural season tips
    tips.push({
      type: 'season',
      icon: '🌾',
      tip: t[indianSeason],
      priority: 'medium'
    });

    // General season tips
    tips.push({
      type: 'season',
      icon: '📅',
      tip: t[season],
      priority: 'low'
    });

    return tips;
  }

  getForecastBasedTips(forecast, language) {
    const tips = [];
    const rainDays = forecast.filter(day => day.main === 'Rain').length;
    const avgTemp = forecast.reduce((sum, day) => sum + day.temperature, 0) / forecast.length;

    const translations = {
      en: {
        rainForecast: `${rainDays} rainy days expected in next 5 days. Prepare drainage and postpone fertilizer application.`,
        hotForecast: `High temperatures (avg ${Math.round(avgTemp)}°C) expected. Increase irrigation and provide crop protection.`,
        coolForecast: `Cool weather (avg ${Math.round(avgTemp)}°C) ahead. Good time for transplanting and field preparation.`
      },
      hi: {
        rainForecast: `अगले 5 दिनों में ${rainDays} बारिश के दिन अपेक्षित हैं। जल निकासी तैयार करें और उर्वरक का प्रयोग स्थगित करें।`,
        hotForecast: `उच्च तापमान (औसत ${Math.round(avgTemp)}°C) की उम्मीद है। सिंचाई बढ़ाएं और फसल सुरक्षा प्रदान करें।`,
        coolForecast: `ठंडा मौसम (औसत ${Math.round(avgTemp)}°C) आगे है। रोपाई और खेत की तैयारी के लिए अच्छा समय है।`
      },
      ta: {
        rainForecast: `அடுத்த 5 நாட்களில் ${rainDays} மழை நாட்கள் எதிர்பார்க்கப்படுகின்றன. வடிகால் தயார் செய்து உர பயன்பாட்டை ஒத்திவைக்கவும்.`,
        hotForecast: `அதிக வெப்பநிலை (சராசரி ${Math.round(avgTemp)}°C) எதிர்பார்க்கப்படுகிறது. நீர்ப்பாசனத்தை அதிகரித்து பயிர் பாதுகாப்பு வழங்கவும்.`,
        coolForecast: `குளிர்ந்த காலநிலை (சராசரி ${Math.round(avgTemp)}°C) முன்னால் உள்ளது. நடவு மற்றும் வயல் தயாரிப்புக்கு நல்ல நேரம்.`
      }
    };

    const t = translations[language] || translations.en;

    if (rainDays >= 3) {
      tips.push({
        type: 'forecast',
        icon: '🌦️',
        tip: t.rainForecast,
        priority: 'high'
      });
    }

    if (avgTemp > 30) {
      tips.push({
        type: 'forecast',
        icon: '🔥',
        tip: t.hotForecast,
        priority: 'medium'
      });
    } else if (avgTemp < 20) {
      tips.push({
        type: 'forecast',
        icon: '🌡️',
        tip: t.coolForecast,
        priority: 'low'
      });
    }

    return tips;
  }

  getLocationBasedTips(location, language) {
    const tips = [];
    
    const translations = {
      en: {
        coastal: 'Coastal area detected. Watch for salt spray damage and high humidity diseases.',
        mountain: 'Mountainous region. Be aware of temperature variations and frost risk.',
        plain: 'Plains region. Ideal for most crops. Focus on soil health and water management.',
        north: 'Northern region. Suitable for wheat, rice, and cool-season crops.',
        south: 'Southern region. Good for rice, cotton, and tropical crops.'
      },
      hi: {
        coastal: 'तटीय क्षेत्र का पता चला। नमक के छिड़काव से होने वाले नुकसान और उच्च आर्द्रता की बीमारियों पर नजर रखें।',
        mountain: 'पहाड़ी क्षेत्र। तापमान में बदलाव और पाले के जोखिम से सावधान रहें।',
        plain: 'मैदानी क्षेत्र। अधिकांश फसलों के लिए आदर्श। मिट्टी के स्वास्थ्य और जल प्रबंधन पर ध्यान दें।',
        north: 'उत्तरी क्षेत्र। गेहूं, चावल और ठंडे मौसम की फसलों के लिए उपयुक्त।',
        south: 'दक्षिणी क्षेत्र। चावल, कपास और उष्णकटिबंधीय फसलों के लिए अच्छा।'
      },
      ta: {
        coastal: 'கடலோர பகுதி கண்டறியப்பட்டது. உப்பு தெளிப்பு சேதம் மற்றும் அதிக ஈரப்பதம் நோய்களைக் கவனிக்கவும்.',
        mountain: 'மலைப்பகுதி. வெப்பநிலை மாறுபாடுகள் மற்றும் உறைபனி அபாயத்தை அறிந்திருங்கள்.',
        plain: 'சமவெளி பகுதி. பெரும்பாலான பயிர்களுக்கு ஏற்றது. மண் ஆரோக்கியம் மற்றும் நீர் மேலாண்மையில் கவனம் செலுத்துங்கள்.',
        north: 'வடக்கு பகுதி. கோதுமை, அரிசி மற்றும் குளிர்கால பயிர்களுக்கு ஏற்றது.',
        south: 'தெற்கு பகுதி. அரிசி, பருத்தி மற்றும் வெப்பமண்டல பயிர்களுக்கு நல்லது.'
      }
    };

    const t = translations[language] || translations.en;

    // Location-based tips (simplified logic)
    if (location.formatted) {
      const locationText = location.formatted.toLowerCase();
      
      if (locationText.includes('coast') || locationText.includes('sea')) {
        tips.push({
          type: 'location',
          icon: '🌊',
          tip: t.coastal,
          priority: 'medium'
        });
      } else if (locationText.includes('hill') || locationText.includes('mountain')) {
        tips.push({
          type: 'location',
          icon: '⛰️',
          tip: t.mountain,
          priority: 'medium'
        });
      } else {
        tips.push({
          type: 'location',
          icon: '🌾',
          tip: t.plain,
          priority: 'low'
        });
      }
    }

    return tips;
  }

  getDefaultTips(language) {
    const translations = {
      en: [
        { type: 'general', icon: '🌱', tip: 'Test soil pH regularly and maintain it between 6.0-7.0 for optimal nutrient uptake.', priority: 'medium' },
        { type: 'general', icon: '💧', tip: 'Use drip irrigation to conserve water and reduce disease pressure.', priority: 'medium' },
        { type: 'general', icon: '🐛', tip: 'Monitor crops weekly for early pest detection and implement IPM practices.', priority: 'high' }
      ],
      hi: [
        { type: 'general', icon: '🌱', tip: 'नियमित रूप से मिट्टी का pH परीक्षण करें और इष्टतम पोषक तत्व अवशोषण के लिए इसे 6.0-7.0 के बीच बनाए रखें।', priority: 'medium' },
        { type: 'general', icon: '💧', tip: 'पानी का संरक्षण करने और बीमारी के दबाव को कम करने के लिए ड्रिप सिंचाई का उपयोग करें।', priority: 'medium' },
        { type: 'general', icon: '🐛', tip: 'जल्दी कीट का पता लगाने के लिए साप्ताहिक फसलों की निगरानी करें और IPM प्रथाओं को लागू करें।', priority: 'high' }
      ],
      ta: [
        { type: 'general', icon: '🌱', tip: 'மண்ணின் pH ஐ தொடர்ந்து சோதித்து, சிறந்த ஊட்டச்சத்து உறிஞ்சுதலுக்காக 6.0-7.0 க்கு இடையில் பராமரிக்கவும்.', priority: 'medium' },
        { type: 'general', icon: '💧', tip: 'நீரைப் பாதுகாக்கவும் நோய் அழுத்தத்தைக் குறைக்கவும் சொட்டு நீர்ப்பாசனத்தைப் பயன்படுத்துங்கள்.', priority: 'medium' },
        { type: 'general', icon: '🐛', tip: 'ஆரம்பகால பூச்சி கண்டறிதலுக்காக வாராந்திர பயிர்களைக் கண்காணித்து IPM நடைமுறைகளை செயல்படுத்துங்கள்.', priority: 'high' }
      ]
    };

    return translations[language] || translations.en;
  }
}

export const weatherService = new WeatherService();
export const farmingTipsService = new FarmingTipsService();