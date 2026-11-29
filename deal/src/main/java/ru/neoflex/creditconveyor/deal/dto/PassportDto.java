package ru.neoflex.creditconveyor.deal.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Паспортные данные клиента (сериализуются в JSONB-колонку passport таблицы client).
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PassportDto {
    private String series;
    private String number;
}
