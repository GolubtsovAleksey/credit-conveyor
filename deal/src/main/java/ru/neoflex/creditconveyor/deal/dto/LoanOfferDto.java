package ru.neoflex.creditconveyor.deal.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.UUID;

/**
 * Кредитное предложение: отдаётся в ответе на /deal/statement и передаётся в /deal/offer/select.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Кредитное предложение")
public class LoanOfferDto {

    @Schema(description = "Уникальный идентификатор заявки", example = "3fa85f64-5717-4562-b3fc-2c963f66afa6")
    @NotNull(message = "ID заявки (statementId) обязателен")
    private UUID statementId;

    @Schema(description = "Запрашиваемая сумма кредита", example = "300000")
    private BigDecimal requestedAmount;

    @Schema(description = "Итоговая сумма кредита (с учётом страховки)", example = "300000")
    private BigDecimal totalAmount;

    @Schema(description = "Срок кредита в месяцах", example = "12")
    private Integer term;

    @Schema(description = "Ежемесячный платёж", example = "27077.49")
    private BigDecimal monthlyPayment;

    @Schema(description = "Годовая процентная ставка (%)", example = "15")
    private BigDecimal rate;

    @Schema(description = "Признак наличия страховки", example = "false")
    private Boolean isInsuranceEnabled;

    @Schema(description = "Признак зарплатного клиента банка", example = "false")
    private Boolean isSalaryClient;
}
