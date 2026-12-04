/**
 * Формируется в deal из данных клиента в БД + выбранного оффера и отправляется в POST /calculator/calc
 */
package ru.neoflex.creditconveyor.deal.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * Данные для полного расчёта кредита (совпадает со ScoringDataDto в MC calculator).
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ScoringDataDto {
    private BigDecimal amount;
    private Integer term;
    private String firstName;
    private String lastName;
    private String middleName;
    private LocalDate birthdate;
    private String passportSeries;
    private String passportNumber;
    // Используем обёртку Boolean, чтобы Jackson сериализовал имена с префиксом "is"
    private Boolean isInsuranceEnabled;
    private Boolean isSalaryClient;
}
