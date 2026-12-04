package ru.neoflex.creditconveyor.deal.dto;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDate;

/**
 * DTO первичной заявки на кредит с валидацией и описанием полей для Swagger.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Запрос на расчёт предварительных кредитных предложений")
public class LoanStatementRequestDto {

    @Schema(description = "Запрашиваемая сумма кредита (минимум 200 000)", example = "300000")
    @NotNull(message = "Сумма кредита обязательна")
    @DecimalMin(value = "200000", message = "Сумма кредита должна быть не менее 200 000")
    private BigDecimal amount;

    @Schema(description = "Срок кредита в месяцах (минимум 6)", example = "12")
    @NotNull(message = "Срок кредита обязателен")
    @Min(value = 6, message = "Срок кредита должен быть не менее 6 месяцев")
    private Integer term;

    @Schema(description = "Имя заёмщика (от 2 до 30 латинских букв)", example = "Aleksey")
    @NotBlank(message = "Имя обязательно")
    @Pattern(regexp = "^[a-zA-Z]{2,30}$", message = "Имя должно содержать от 2 до 30 латинских букв")
    private String firstName;

    @Schema(description = "Фамилия заёмщика (от 2 до 30 латинских букв)", example = "Golubtsov")
    @NotBlank(message = "Фамилия обязательна")
    @Pattern(regexp = "^[a-zA-Z]{2,30}$", message = "Фамилия должна содержать от 2 до 30 латинских букв")
    private String lastName;

    @Schema(description = "Отчество заёмщика (при наличии, от 2 до 30 латинских букв)", example = "Sergeevich")
    @Pattern(regexp = "^[a-zA-Z]{2,30}$", message = "Отчество должно содержать от 2 до 30 латинских букв")
    private String middleName;

    @Schema(description = "Электронная почта заёмщика", example = "ivan@example.com")
    @NotBlank(message = "Email обязателен")
    @Email(message = "Некорректный формат email")
    private String email;

    @Schema(description = "Дата рождения заёмщика (возраст от 18 лет)", example = "1995-05-15")
    @NotNull(message = "Дата рождения обязательна")
    @Past(message = "Дата рождения должна быть в прошлом")
    private LocalDate birthdate;

    @Schema(description = "Серия паспорта (4 цифры)", example = "1234")
    @NotBlank(message = "Серия паспорта обязательна")
    @Pattern(regexp = "^\\d{4}$", message = "Серия паспорта должна состоять из 4 цифр")
    private String passportSeries;

    @Schema(description = "Номер паспорта (6 цифр)", example = "567890")
    @NotBlank(message = "Номер паспорта обязателен")
    @Pattern(regexp = "^\\d{6}$", message = "Номер паспорта должен состоять из 6 цифр")
    private String passportNumber;
}
