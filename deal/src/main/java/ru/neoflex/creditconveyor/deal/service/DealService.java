package ru.neoflex.creditconveyor.deal.service;

import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import ru.neoflex.creditconveyor.deal.client.CalculatorClient;
import ru.neoflex.creditconveyor.deal.dto.*;
import ru.neoflex.creditconveyor.deal.entity.Client;
import ru.neoflex.creditconveyor.deal.entity.Credit;
import ru.neoflex.creditconveyor.deal.entity.Statement;
import ru.neoflex.creditconveyor.deal.enums.ApplicationStatus;
import ru.neoflex.creditconveyor.deal.enums.ChangeType;
import ru.neoflex.creditconveyor.deal.repository.ClientRepository;
import ru.neoflex.creditconveyor.deal.repository.CreditRepository;
import ru.neoflex.creditconveyor.deal.repository.StatementRepository;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.time.LocalDate;
import java.time.Period;

/**
 * Основной сервис бизнес-логики микросервиса deal.
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class DealService {

    private final ClientRepository clientRepository;
    private final StatementRepository statementRepository;
    private final CreditRepository creditRepository;
    private final CalculatorClient calculatorClient;

    /**
     * Проверяет, что клиенту исполнилось 18 полных лет.
     */
    private void validateAge(LocalDate birthdate) {
        if (Period.between(birthdate, LocalDate.now()).getYears() < 18) {
            throw new IllegalArgumentException("Клиент должен быть старше 18 лет");
        }
    }

    /**
     * Шаг 1 конвейера: создание клиента и заявки, запрос 4 кредитных предложений у MC calculator.
     */
    @Transactional
    public List<LoanOfferDto> createStatement(LoanStatementRequestDto request) {
        validateAge(request.getBirthdate());
        log.info("Начало создания заявки для клиента: {} {}", request.getFirstName(), request.getLastName());

        // 1. Собираем и сохраняем клиента в БД
        Client client = Client.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .middleName(request.getMiddleName())
                .birthDate(request.getBirthdate())
                .email(request.getEmail())
                .passport(PassportDto.builder()
                        .series(request.getPassportSeries())
                        .number(request.getPassportNumber())
                        .build())
                .build();
        client = clientRepository.save(client);
        log.info("Клиент сохранён в БД с clientId={}", client.getClientId());

        // 2. Создаём заявку со статусом PREAPPROVAL и первой записью в истории
        Statement statement = Statement.builder()
                .client(client)
                .status(ApplicationStatus.PREAPPROVAL)
                .creationDate(LocalDateTime.now())
                .statusHistory(new ArrayList<>())
                .build();
        addStatusHistory(statement, ApplicationStatus.PREAPPROVAL, ChangeType.AUTOMATIC);

        statement = statementRepository.save(statement);
        log.info("Заявка сохранена в БД с statementId={}", statement.getStatementId());

        // 3. Получаем 4 предложения от MC calculator и проставляем каждому наш statementId
        List<LoanOfferDto> offers = calculatorClient.getLoanOffers(request);
        for (LoanOfferDto offer : offers) {
            offer.setStatementId(statement.getStatementId());
        }

        log.info("Заявка statementId={} успешно обработана, возвращаем {} предложений",
                statement.getStatementId(), offers.size());
        return offers;
    }

    /**
     * Шаг 2 конвейера: выбор предложения клиентом, полный расчёт кредита и сохранение в БД.
     */
    @Transactional
    public void selectOffer(LoanOfferDto offer) {
        log.info("Выбор кредитного предложения для statementId={}", offer.getStatementId());

        // 1. Находим заявку в БД по ID из выбранного предложения
        Statement statement = statementRepository.findById(offer.getStatementId())
                .orElseThrow(() -> new EntityNotFoundException(
                        "Заявка с ID " + offer.getStatementId() + " не найдена"));

        // 2. Обновляем заявку: сохраняем выбранный оффер и переводим в статус APPROVED (выбор сделан вручную)
        statement.setAppliedOffer(offer);
        statement.setStatus(ApplicationStatus.APPROVED);
        addStatusHistory(statement, ApplicationStatus.APPROVED, ChangeType.MANUAL);
        statementRepository.save(statement);
        log.info("Заявка statementId={} обновлена: статус APPROVED, оффер сохранён", statement.getStatementId());

        // 3. Собираем полные данные для скоринга из сущности Client и выбранного LoanOfferDto
        Client client = statement.getClient();
        ScoringDataDto scoringData = ScoringDataDto.builder()
                .amount(offer.getRequestedAmount())
                .term(offer.getTerm())
                .firstName(client.getFirstName())
                .lastName(client.getLastName())
                .middleName(client.getMiddleName())
                .birthdate(client.getBirthDate())
                .passportSeries(client.getPassport().getSeries())
                .passportNumber(client.getPassport().getNumber())
                .isInsuranceEnabled(offer.getIsInsuranceEnabled())
                .isSalaryClient(offer.getIsSalaryClient())
                .build();

        // 4. Отправляем данные в MC calculator для полного расчёта кредита и графика платежей
        CreditDto creditDto = calculatorClient.calculateCredit(scoringData);

        // 5. Сохраняем рассчитанный кредит в БД
        Credit credit = Credit.builder()
                .amount(creditDto.getAmount())
                .term(creditDto.getTerm())
                .monthlyPayment(creditDto.getMonthlyPayment())
                .rate(creditDto.getRate())
                .psk(creditDto.getPsk())
                .paymentSchedule(creditDto.getPaymentSchedule())
                .insuranceEnabled(creditDto.getIsInsuranceEnabled())
                .salaryClient(creditDto.getIsSalaryClient())
                .build();
        credit = creditRepository.save(credit);
        log.info("Кредит сохранён в БД с creditId={}", credit.getCreditId());

        // 6. Привязываем кредит к заявке и переводим её в статус CC_APPROVED (автоматически)
        statement.setCredit(credit);
        statement.setStatus(ApplicationStatus.CC_APPROVED);
        addStatusHistory(statement, ApplicationStatus.CC_APPROVED, ChangeType.AUTOMATIC);
        statementRepository.save(statement);
        log.info("Заявка statementId={} переведена в статус CC_APPROVED", statement.getStatementId());
    }

    /**
     * Вспомогательный метод для добавления записи в JSONB-историю статусов заявки.
     */
    private void addStatusHistory(Statement statement, ApplicationStatus status, ChangeType changeType) {
        statement.getStatusHistory().add(
                StatementStatusHistoryDto.builder()
                        .status(status)
                        .time(LocalDateTime.now())
                        .changeType(changeType)
                        .build()
        );
    }
}
