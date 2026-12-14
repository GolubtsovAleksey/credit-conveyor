package ru.neoflex.creditconveyor.deal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.neoflex.creditconveyor.deal.entity.Statement;

import java.util.UUID;

/**
 * Репозиторий для работы с таблицей statement.
 */
public interface StatementRepository extends JpaRepository<Statement, UUID> {
}
