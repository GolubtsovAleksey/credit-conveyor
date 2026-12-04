package ru.neoflex.creditconveyor.deal.controller;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import ru.neoflex.creditconveyor.deal.dto.LoanOfferDto;
import ru.neoflex.creditconveyor.deal.dto.LoanStatementRequestDto;

import java.util.List;

/**
 * Контракт REST API микросервиса deal.
 * Вся маршрутизация и документация Swagger вынесены сюда, чтобы не перегружать контроллер.
 */
@RequestMapping("/deal")
@Tag(name = "Deal Controller", description = "Управление кредитными заявками и предложениями")
public interface DealApi {

    @PostMapping("/statement")
    @Operation(
            summary = "Создать заявку и получить 4 кредитных предложения",
            description = "Сохраняет клиента и заявку в БД (статус PREAPPROVAL), запрашивает 4 предложения у MC calculator"
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Заявка создана, сформированы 4 кредитных предложения"),
            @ApiResponse(responseCode = "400", description = "Ошибка валидации входных данных или возраст клиента меньше 18 лет"),
            @ApiResponse(responseCode = "502", description = "Ошибка при обращении к микросервису calculator")
    })
    ResponseEntity<List<LoanOfferDto>> createStatement(@Valid @RequestBody LoanStatementRequestDto request);

    @PostMapping("/offer/select")
    @Operation(
            summary = "Выбрать одно из кредитных предложений",
            description = "Обновляет заявку (APPROVED -> CC_APPROVED), запрашивает полный расчёт кредита у MC calculator и сохраняет кредит в БД"
    )
    @ApiResponses(value = {
            @ApiResponse(responseCode = "200", description = "Предложение выбрано, кредит рассчитан и сохранён"),
            @ApiResponse(responseCode = "400", description = "Некорректные данные выбранного предложения"),
            @ApiResponse(responseCode = "404", description = "Заявка с указанным statementId не найдена"),
            @ApiResponse(responseCode = "502", description = "Ошибка при обращении к микросервису calculator")
    })
    ResponseEntity<Void> selectOffer(@Valid @RequestBody LoanOfferDto offer);
}
