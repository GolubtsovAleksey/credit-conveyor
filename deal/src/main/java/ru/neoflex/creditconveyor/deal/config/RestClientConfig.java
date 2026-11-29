/**
 * Создаёт бин RestClient, настроенный на базовый URL калькулятора из application.yml
 */
package ru.neoflex.creditconveyor.deal.config;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestClient;

/**
 * Конфигурация HTTP-клиента для взаимодействия с микросервисом calculator.
 */
@Configuration
public class RestClientConfig {

    // Используем RestClient.Builder от Spring Boot, чтобы даты (LocalDate) сериализовались как строки "YYYY-MM-DD", а не массивы
    @Bean
    public RestClient calculatorRestClient(
            RestClient.Builder builder,
            @Value("${integration.calculator.base-url}") String baseUrl
    ) {
        return builder
                .baseUrl(baseUrl)
                .build();
    }
}

