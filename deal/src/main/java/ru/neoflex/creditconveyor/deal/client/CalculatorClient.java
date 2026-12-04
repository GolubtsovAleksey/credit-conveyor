package ru.neoflex.creditconveyor.deal.client;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
import org.springframework.web.client.RestClientException;
import ru.neoflex.creditconveyor.deal.dto.CreditDto;
import ru.neoflex.creditconveyor.deal.dto.LoanOfferDto;
import ru.neoflex.creditconveyor.deal.dto.LoanStatementRequestDto;
import ru.neoflex.creditconveyor.deal.dto.ScoringDataDto;

import java.util.List;

/**
 * HTTP-клиент для обращения к эндпоинтам MC calculator (/offers и /calc).
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class CalculatorClient {

    private final RestClient calculatorRestClient;

    /**
     * Отправляет заявку в MC calculator и получает список из 4 кредитных предложений.
     */
    public List<LoanOfferDto> getLoanOffers(LoanStatementRequestDto request) {
        // Не логируем ФИО и паспортные данные — соблюдаем требования безопасности
        log.info("Отправка запроса в MC calculator POST /offers (сумма={}, срок={})",
                request.getAmount(), request.getTerm());

        List<LoanOfferDto> offers = calculatorRestClient.post()
                .uri("/offers")
                .contentType(MediaType.APPLICATION_JSON)
                .body(request)
                .retrieve()
                .body(new ParameterizedTypeReference<>() {});

        // Сразу проверяем ответ на null, чтобы избежать NullPointerException выше по стеку
        if (offers == null) {
            throw new RestClientException("MC calculator вернул пустой ответ (null) на запрос /offers");
        }

        log.info("От MC calculator получено {} кредитных предложений", offers.size());
        return offers;
    }

    /**
     * Отправляет полные данные для скоринга в MC calculator и получает расчёт кредита.
     */
    public CreditDto calculateCredit(ScoringDataDto scoringData) {
        log.info("Отправка запроса в MC calculator POST /calc (сумма={}, срок={})",
                scoringData.getAmount(), scoringData.getTerm());

        CreditDto creditDto = calculatorRestClient.post()
                .uri("/calc")
                .contentType(MediaType.APPLICATION_JSON)
                .body(scoringData)
                .retrieve()
                .body(CreditDto.class);

        // Гарантируем, что ниже по коду creditDto точно не null
        if (creditDto == null) {
            throw new RestClientException("MC calculator вернул пустой ответ (null) на запрос /calc");
        }

        log.info("От MC calculator получен расчёт кредита: сумма={}, ставка={}, ПСК={}",
                creditDto.getAmount(), creditDto.getRate(), creditDto.getPsk());
        return creditDto;
    }
}
