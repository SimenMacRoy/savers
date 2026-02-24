package com.villagedesvaleurs.config;

import lombok.Getter;
import lombok.Setter;
import org.springframework.boot.context.properties.ConfigurationProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
@ConfigurationProperties(prefix = "app")
@Getter
@Setter
public class AppConfig {

    private String frontendUrl;
    private String mailFrom;
    private RateLimit rateLimit;

    @Getter
    @Setter
    public static class RateLimit {
        private Auth auth;

        @Getter
        @Setter
        public static class Auth {
            private long capacity;
            private long refillTokens;
            private long refillSeconds;
        }
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder(12);
    }
}
