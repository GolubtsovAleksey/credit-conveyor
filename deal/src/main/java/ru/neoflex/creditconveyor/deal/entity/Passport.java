package ru.neoflex.creditconveyor.deal.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Доменная модель паспорта клиента (хранится в JSONB-колонке passport таблицы client).
 * Не имеет суффикса DTO, так как используется только внутри слоя БД, а не в REST API.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Passport {
    private String series;
    private String number;
}
