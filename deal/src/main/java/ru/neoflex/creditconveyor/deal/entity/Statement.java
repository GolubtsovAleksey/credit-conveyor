package ru.neoflex.creditconveyor.deal.entity;

import jakarta.persistence.*;
import lombok.*;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;
import ru.neoflex.creditconveyor.deal.dto.LoanOfferDto;
import ru.neoflex.creditconveyor.deal.dto.StatementStatusHistoryDto;
import ru.neoflex.creditconveyor.deal.enums.ApplicationStatus;
import ru.neoflex.creditconveyor.deal.enums.ChangeType;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * JPA-сущность кредитной заявки (таблица statement).
 */
@Entity
@Table(name = "statement")
@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Statement {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    @Column(name = "statement_id")
    private UUID statementId;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "client_id", nullable = false)
    private Client client;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "credit_id")
    private Credit credit;

    // Запрещаем Lombok генерировать публичный setStatus(), чтобы статус менялся ТОЛЬКО через updateStatus()
    @Setter(AccessLevel.NONE)
    @Enumerated(EnumType.STRING)  // Сохраняет enum в БД как текст ("PREAPPROVAL", "APPROVED"), а не как порядковый номер (0, 1)
    @Column(name = "status", nullable = false, length = 50)
    private ApplicationStatus status;

    @Column(name = "creation_date", nullable = false)
    private LocalDateTime creationDate;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "applied_offer", columnDefinition = "jsonb")
    private LoanOfferDto appliedOffer;    // примененное предложение


    @Column(name = "sign_date")
    private LocalDateTime signDate;

    @Column(name = "ses_code", length = 50)
    private String sesCode;

    @JdbcTypeCode(SqlTypes.JSON)
    @Column(name = "status_history", columnDefinition = "jsonb", nullable = false)
    @Builder.Default
    private List<StatementStatusHistoryDto> statusHistory = new ArrayList<>();

    /**
     * Единая точка смены статуса заявки: обновляет текущий статус
     * и автоматически записывает событие в историю изменений.
     */
    public void updateStatus(ApplicationStatus newStatus, ChangeType changeType) {
        this.status = newStatus;
        if (this.statusHistory == null) {
            this.statusHistory = new ArrayList<>();
        }
        this.statusHistory.add(
                StatementStatusHistoryDto.builder()
                        .status(newStatus)
                        .time(LocalDateTime.now())
                        .changeType(changeType)
                        .build()
        );
    }
}
