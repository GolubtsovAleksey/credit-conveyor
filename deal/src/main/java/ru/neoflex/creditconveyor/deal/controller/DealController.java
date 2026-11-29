package ru.neoflex.creditconveyor.deal.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import ru.neoflex.creditconveyor.deal.dto.LoanOfferDto;
import ru.neoflex.creditconveyor.deal.dto.LoanStatementRequestDto;
import ru.neoflex.creditconveyor.deal.service.DealService;

import java.util.List;

/**
 * REST-контроллер микросервиса deal (обработка заявок и выбор кредитных предложений).
 */
@Slf4j
@RestController
@RequestMapping("/deal")
@RequiredArgsConstructor
@Tag(name = "Deal Controller", description = "Управление кредитными заявками и предложениями")
public class DealController {

    private final DealService dealService;

    /**
     * Расчёт возможных условий кредита (4 предложения) и сохранение заявки в БД.
     */
    @PostMapping("/statement")
    @Operation(summary = "Создать заявку и получить 4 кредитных предложения")
    public List<LoanOfferDto> createStatement(@Valid @RequestBody LoanStatementRequestDto request) {
        log.info("Входящий запрос POST /deal/statement: {}", request);
        List<LoanOfferDto> offers = dealService.createStatement(request);
        log.info("Ответ на POST /deal/statement: сформировано {} предложений", offers.size());
        return offers;
    }

    /**
     * Выбор одного из 4 предложений, полный расчёт кредита в calculator и сохранение в БД.
     */
    @PostMapping("/offer/select")
    @Operation(summary = "Выбрать одно из кредитных предложений")
    public void selectOffer(@Valid @RequestBody LoanOfferDto offer) {
        log.info("Входящий запрос POST /deal/offer/select: {}", offer);
        dealService.selectOffer(offer);
        log.info("Запрос POST /deal/offer/select для statementId={} успешно завершён", offer.getStatementId());
    }
}
