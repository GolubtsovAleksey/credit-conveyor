package ru.neoflex.creditconveyor.deal.enums;

/**
 * Способ смены статуса заявки в истории изменений.
 */
public enum ChangeType {
    AUTOMATIC, // Статус сменился автоматически системой
    MANUAL     // Статус сменился после действия пользователя (выбор оффера)
}
