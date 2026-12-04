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
import ru.neoflex.creditconveyor.deal.mapper.DealMapper;
import ru.neoflex.creditconveyor.deal.repository.ClientRepository;
import ru.neoflex.creditconveyor.deal.repository.CreditRepository;
import ru.neoflex.creditconveyor.deal.repository.StatementRepository;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.Period;
import java.util.List;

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
    private final DealMapper dealMapper;

    /**
     * Шаг 1 конвейера: создание клиента и заявки, запрос 4 кредитных предложений у MC calculator.
     */
    @Transactional
    public List<LoanOfferDto> createStatement(LoanStatementRequestDto request) {
        validateAge(request.getBirthdate());
        // Не логируем ФИО и персональные данные клиента
        log.info("Создание заявки на кредит: сумма={}, срок={}", request.getAmount(), request.getTerm());

        // 1. Маппим DTO в сущность Client через MapStruct и сохраняем в БД
        Client client = dealMapper.toClient(request);
        client = clientRepository.save(client);
        log.info("Клиент сохранён в БД с clientId={}", client.getClientId());

        // 2. Создаём заявку; статус и запись в историю устанавливаются атомарно внутри Statement
        Statement statement = Statement.builder()
                .client(client)
                .creationDate(LocalDateTime.now())
                .build();
        statement.updateStatus(ApplicationStatus.PREAPPROVAL, ChangeType.AUTOMATIC);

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

        // 2. Сохраняем выбранный оффер и переводим в статус APPROVED (история обновится автоматически)
        statement.setAppliedOffer(offer);
        statement.updateStatus(ApplicationStatus.APPROVED, ChangeType.MANUAL);
        statementRepository.save(statement);
        log.info("Заявка statementId={} обновлена: статус APPROVED, оффер сохранён", statement.getStatementId());

        // 3. Собираем полные данные для скоринга через MapStruct из двух источников (Client + LoanOfferDto)
        ScoringDataDto scoringData = dealMapper.toScoringData(statement.getClient(), offer);

        // 4. Отправляем данные в MC calculator для полного расчёта кредита и графика платежей
        CreditDto creditDto = calculatorClient.calculateCredit(scoringData);

        // 5. Маппим CreditDto в сущность Credit и сохраняем в БД
        Credit credit = dealMapper.toCredit(creditDto);
        credit = creditRepository.save(credit);
        log.info("Кредит сохранён в БД с creditId={}", credit.getCreditId());

        // 6. Привязываем кредит к заявке и переводим её в статус CC_APPROVED (автоматически)
        statement.setCredit(credit);
        statement.updateStatus(ApplicationStatus.CC_APPROVED, ChangeType.AUTOMATIC);
        statementRepository.save(statement);
        log.info("Заявка statementId={} переведена в статус CC_APPROVED", statement.getStatementId());
    }

    /**
     * Проверяет, что клиенту исполнилось 18 полных лет.
     */
    private void validateAge(LocalDate birthdate) {
        if (Period.between(birthdate, LocalDate.now()).getYears() < 18) {
            throw new IllegalArgumentException("Клиент должен быть старше 18 лет");
        }
    }
}
