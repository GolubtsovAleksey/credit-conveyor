package ru.neoflex.creditconveyor.deal.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import ru.neoflex.creditconveyor.deal.entity.Client;

import java.util.UUID;

/**
 * Репозиторий для работы с таблицей client.
 */
public interface ClientRepository extends JpaRepository<Client, UUID> {
}
