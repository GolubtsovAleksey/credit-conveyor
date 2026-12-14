package ru.neoflex.creditconveyor.deal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.neoflex.creditconveyor.deal.entity.Credit;

import java.util.UUID;

/**
 * Репозиторий для работы с таблицей credit.
 */
public interface CreditRepository extends JpaRepository<Credit, UUID> {
}
