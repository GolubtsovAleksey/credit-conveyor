package ru.neoflex.creditconveyor.deal.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import ru.neoflex.creditconveyor.deal.dto.PassportDto;

import java.time.LocalDate;
import java.util.UUID;

/**
 * JPA-сущность клиента (таблица client).
 */
@Entity
@Table(name = "client")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Client {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID) // UUID генерируется автоматически перед сохранением
    @Column(name = "client_id")
    private UUID clientId;

    @Column(name = "last_name", nullable = false, length = 30)
    private String lastName;

    @Column(name = "first_name", nullable = false, length = 30)
    private String firstName;

    @Column(name = "middle_name", length = 30)
    private String middleName;

    @Column(name = "birth_date", nullable = false)
    private LocalDate birthDate;

    @Column(name = "email", nullable = false)
    private String email;

    // Hibernate 6 автоматически конвертирует PassportDto в PostgreSQL JSONB и обратно
    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "passport", columnDefinition = "jsonb", nullable = false)
    private PassportDto passport;
}
