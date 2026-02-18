package org.example.weatherapp.dto;

public class AuthResponse {

    private String token;
    private String email;
    private String fullName;
    private String defaultCity;

    public AuthResponse(String token, String email, String fullName, String defaultCity) {
        this.token = token;
        this.email = email;
        this.fullName = fullName;
        this.defaultCity = defaultCity;
    }

    public String getToken() { return token; }
    public String getEmail() { return email; }
    public String getFullName() { return fullName; }
    public String getDefaultCity() { return defaultCity; }
}


