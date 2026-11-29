/**
 * входящая заявка от клиента на POST /deal/statement и отправка в POST /calculator/offers
 */
package ru.neoflex.creditconveyor.deal.dto;

import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * DTO первичной заявки на кредит (совпадает с LoanStatementRequestDto в MC calculator).
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class LoanStatementRequestDto {

    @NotNull(message = "Сумма кредита обязательна")
    @DecimalMin(value = "200000", message = "Сумма кредита должна быть не менее 200 000")
    private BigDecimal amount;

    @NotNull(message = "Срок кредита обязателен")
    @Min(value = 6, message = "Срок кредита должен быть не менее 6 месяцев")
    private Integer term;

    @NotBlank(message = "Имя обязательно")
    @Pattern(regexp = "^[a-zA-Z]{2,30}$", message = "Имя должно содержать от 2 до 30 латинских букв")
    private String firstName;

    @NotBlank(message = "Фамилия обязательна")
    @Pattern(regexp = "^[a-zA-Z]{2,30}$", message = "Фамилия должна содержать от 2 до 30 латинских букв")
    private String lastName;

    @Pattern(regexp = "^[a-zA-Z]{2,30}$", message = "Отчество должно содержать от 2 до 30 латинских букв")
    private String middleName;

    @NotBlank(message = "Email обязателен")
    @Email(message = "Некорректный формат email")
    private String email;

    @NotNull(message = "Дата рождения обязательна")
    @Past(message = "Дата рождения должна быть в прошлом")
    private LocalDate birthdate;

    @NotBlank(message = "Серия паспорта обязательна")
    @Pattern(regexp = "^\\d{4}$", message = "Серия паспорта должна состоять из 4 цифр")
    private String passportSeries;

    @NotBlank(message = "Номер паспорта обязателен")
    @Pattern(regexp = "^\\d{6}$", message = "Номер паспорта должен состоять из 6 цифр")
    private String passportNumber;
}
