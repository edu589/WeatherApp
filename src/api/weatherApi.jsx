const BASE_URL = "https://api.open-meteo.com/v1/forecast";
const AIR_URL = "https://air-quality-api.open-meteo.com/v1/air-quality";
const GEO_URL = "https://nominatim.openstreetmap.org/reverse";

export async function getLocationName(latitude, longitude) {
  try {
    const res = await fetch(
      `${GEO_URL}?format=jsonv2&lat=${latitude}&lon=${longitude}`
    );

    if (!res.ok) throw new Error("Error en geocoding");

    const data = await res.json();

    if (data.address) {
      return {
        name:
          data.address.city ||
          data.address.town ||
          data.address.village ||
          data.address.suburb ||
          data.address.road ||
          data.name,
        country: data.address.country,
        display: data.display_name,
      };
    }

    return null;
  } catch (error) {
    console.error("Error en getLocationName:", error);
    return null;
  }
}


export async function getWeather(latitude, longitude) {
  try {
    const res = await fetch(
      `${BASE_URL}?latitude=${latitude}&longitude=${longitude}&current_weather=true&hourly=temperature_2m,relative_humidity_2m,uv_index,weathercode&timezone=auto`
    );

    if (!res.ok) throw new Error("Error en la petición");

    const data = await res.json();

    const currentTime = data.current_weather.time;

    let indexNow = data.hourly.time.findIndex((t) => t === currentTime);
    if (indexNow === -1) {
      indexNow = data.hourly.time.findIndex((t) =>
        t.startsWith(currentTime.slice(0, 13))
      );
    }

    const current = {
      temperature: data.current_weather.temperature,
      humidity: data.hourly.relative_humidity_2m[indexNow],
      windspeed: data.current_weather.windspeed,
      winddirection: data.current_weather.winddirection,
      weathercode: data.current_weather.weathercode,
      time: currentTime,
      uv_index: data.hourly.uv_index[indexNow],
      elevation: data.elevation, 
    };

    const forecast = data.hourly.time
      .slice(indexNow, indexNow + 12)
      .map((time, i) => ({
        time: time.split("T")[1],
        temperature: data.hourly.temperature_2m[indexNow + i],
        uv_index: data.hourly.uv_index[indexNow + i],
        weathercode: data.hourly.weathercode[indexNow + i],
      }));

    const location = {
      timezone: data.timezone,
      abbreviation: data.timezone_abbreviation,
    };

    return { current, forecast, location };
  } catch (error) {
    console.error("Error en getWeather:", error);
    throw error;
  }
}

export async function getAirQuality(latitude, longitude) {
  try {
    const res = await fetch(
      `${AIR_URL}?latitude=${latitude}&longitude=${longitude}&hourly=pm10,pm2_5,carbon_monoxide,nitrogen_dioxide,ozone,sulphur_dioxide,us_aqi&timezone=auto`
    );

    if (!res.ok) throw new Error("Error en la petición de calidad de aire");

    const data = await res.json();

    const now = new Date();
    const currentHour = now.toISOString().slice(0, 13) + ":00";

    let i = data.hourly.time.findIndex((t) => t === currentHour);

    if (i === -1) {
      i = data.hourly.time.findIndex((t) => new Date(t) > now);
      if (i === -1) i = 0;
    }

    const airQuality = {
      us_aqi: data.hourly.us_aqi[i],
      pm10: data.hourly.pm10[i],
      pm2_5: data.hourly.pm2_5[i],
      carbon_monoxide: data.hourly.carbon_monoxide[i],
      nitrogen_dioxide: data.hourly.nitrogen_dioxide[i],
      ozone: data.hourly.ozone[i],
      sulphur_dioxide: data.hourly.sulphur_dioxide[i],
    };

    return airQuality;
  } catch (error) {
    console.error("Error en getAirQuality:", error);
    throw error;
  }
}

