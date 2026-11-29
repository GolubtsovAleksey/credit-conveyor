package ru.neoflex.creditconveyor.deal.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;
import java.util.UUID;

/**
 * Кредитное предложение: приходит от MC calculator, отдаётся клиенту и сохраняется в applied_offer.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LoanOfferDto {
    // Обязателен при вызове POST /deal/offer/select, чтобы найти заявку в БД
    @NotNull(message = "ID заявки (statementId) обязателен")
    private UUID statementId;
    private BigDecimal requestedAmount;
    private BigDecimal totalAmount;
    private Integer term;
    private BigDecimal monthlyPayment;
    private BigDecimal rate;
    private Boolean isInsuranceEnabled;
    private Boolean isSalaryClient;
}
