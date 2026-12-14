package ru.neoflex.creditconveyor.deal.enums;

/**
 * Жизненный цикл кредитной заявки (соответствует синему блоку на ER-диаграмме).
 */
public enum ApplicationStatus {
    PREAPPROVAL,      // Заявка создана, ожидает выбора предложения
    APPROVED,         // Клиент выбрал одно из 4 предложений
    CC_APPROVED,      // Полный скоринг пройден, кредит рассчитан и сохранён
    DOCUMENT_CREATED  // Документы сформированы (для следующих этапов)
}
