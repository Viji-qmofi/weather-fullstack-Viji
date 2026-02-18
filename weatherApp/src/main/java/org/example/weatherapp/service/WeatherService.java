package org.example.weatherapp.service;

import org.example.weatherapp.dto.WeatherResponse;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class WeatherService {

    private final RestTemplate restTemplate = new RestTemplate();

    public WeatherResponse getWeather(String city) {
        String apiKey = "";
        String url = "https://api.openweathermap.org/data/2.5/weather?q="
                + city + "&appid=" + apiKey + "&units=imperial";

        @SuppressWarnings("unchecked")
        Map<String, Object> response = restTemplate.getForObject(url, Map.class);

        if (response == null) return null;

        Map<String, Object> main = (Map<String, Object>) response.get("main");
        List<Map<String, Object>> weatherList = (List<Map<String, Object>>) response.get("weather");

        String cityName = (String) response.get("name");
        double temp = main.get("temp") instanceof Integer ? (Integer) main.get("temp") : (Double) main.get("temp");
        int humidity = (Integer) main.get("humidity");
        String description = (String) weatherList.get(0).get("description");

        return new WeatherResponse(cityName, temp, humidity, description);
    }
}
