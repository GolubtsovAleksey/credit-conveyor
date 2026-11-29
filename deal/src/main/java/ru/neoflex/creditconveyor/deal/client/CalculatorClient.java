/**
 * Интеграционный сервис для отправки запросов в МС calculator
 */
package ru.neoflex.creditconveyor.deal.client;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;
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
        log.info("Отправка запроса в MC calculator POST /offers для клиента {} {}",
                request.getFirstName(), request.getLastName());

        List<LoanOfferDto> offers = calculatorRestClient.post()
                .uri("/offers")
                .contentType(MediaType.APPLICATION_JSON)
                .body(request)
                .retrieve()
                // ParameterizedTypeReference нужен, чтобы Jackson корректно распарсил дженерик List<LoanOfferDto>
                .body(new ParameterizedTypeReference<>() {});

        log.info("От MC calculator получено {} предложений", offers != null ? offers.size() : 0);
        return offers;
    }

    /**
     * Отправляет полные данные для скоринга в MC calculator и получает расчёт кредита.
     */
    public CreditDto calculateCredit(ScoringDataDto scoringData) {
        log.info("Отправка запроса в MC calculator POST /calc для клиента {} {}",
                scoringData.getFirstName(), scoringData.getLastName());

        CreditDto creditDto = calculatorRestClient.post()
                .uri("/calc")
                .contentType(MediaType.APPLICATION_JSON)
                .body(scoringData)
                .retrieve()
                .body(CreditDto.class);

        log.info("От MC calculator получен расчёт кредита: сумма={}, ставка={}, ПСК={}",
                creditDto != null ? creditDto.getAmount() : null,
                creditDto != null ? creditDto.getRate() : null,
                creditDto != null ? creditDto.getPsk() : null);
        return creditDto;
    }
}

