package ru.neoflex.creditconveyor.deal.controller;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RestController;
import ru.neoflex.creditconveyor.deal.dto.LoanOfferDto;
import ru.neoflex.creditconveyor.deal.dto.LoanStatementRequestDto;
import ru.neoflex.creditconveyor.deal.service.DealService;

import java.util.List;

/**
 * Реализация REST-контроллера микросервиса deal.
 */
@Slf4j
@RestController
@RequiredArgsConstructor
public class DealController implements DealApi {

    private final DealService dealService;

    //Обернул ответы контроллера в ResponseEntity для явного управления HTTP-статусами
    @Override
    public ResponseEntity<List<LoanOfferDto>> createStatement(LoanStatementRequestDto request) {
        // Не выводим весь request в лог, чтобы не раскрывать персональные данные клиента
        log.info("Входящий запрос POST /deal/statement (сумма={}, срок={})",
                request.getAmount(), request.getTerm());

        List<LoanOfferDto> offers = dealService.createStatement(request);

        log.info("Ответ на POST /deal/statement: сформировано {} предложений", offers.size());
        return ResponseEntity.ok(offers);
    }

    @Override
    public ResponseEntity<Void> selectOffer(LoanOfferDto offer) {
        log.info("Входящий запрос POST /deal/offer/select для statementId={}", offer.getStatementId());

        dealService.selectOffer(offer);

        log.info("Запрос POST /deal/offer/select для statementId={} успешно завершён", offer.getStatementId());
        return ResponseEntity.ok().build();
    }
}
