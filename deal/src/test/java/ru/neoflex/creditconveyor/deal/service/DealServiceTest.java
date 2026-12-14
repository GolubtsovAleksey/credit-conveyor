package ru.neoflex.creditconveyor.deal.service;

import jakarta.persistence.EntityNotFoundException;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import ru.neoflex.creditconveyor.deal.client.CalculatorClient;
import ru.neoflex.creditconveyor.deal.dto.*;
import ru.neoflex.creditconveyor.deal.entity.Client;
import ru.neoflex.creditconveyor.deal.entity.Credit;
import ru.neoflex.creditconveyor.deal.entity.Passport;
import ru.neoflex.creditconveyor.deal.entity.Statement;
import ru.neoflex.creditconveyor.deal.enums.ApplicationStatus;
import ru.neoflex.creditconveyor.deal.mapper.DealMapper;
import ru.neoflex.creditconveyor.deal.repository.ClientRepository;
import ru.neoflex.creditconveyor.deal.repository.CreditRepository;
import ru.neoflex.creditconveyor.deal.repository.StatementRepository;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

/**
 * Unit-тесты бизнес-логики DealService с использованием Mockito.
 */
@ExtendWith(MockitoExtension.class)
class DealServiceTest {

    @Mock
    private ClientRepository clientRepository;

    @Mock
    private StatementRepository statementRepository;

    @Mock
    private CreditRepository creditRepository;

    @Mock
    private CalculatorClient calculatorClient;

    @Mock
    private DealMapper dealMapper;

    @InjectMocks
    private DealService dealService;

    private LoanStatementRequestDto validRequest;
    private UUID statementId;

    @BeforeEach
    void setUp() {
        statementId = UUID.randomUUID();
        validRequest = LoanStatementRequestDto.builder()
                .amount(new BigDecimal("300000"))
                .term(12)
                .firstName("Ivan")
                .lastName("Ivanov")
                .middleName("Ivanovich")
                .email("ivan@example.com")
                .birthdate(LocalDate.of(1995, 5, 15))
                .passportSeries("1234")
                .passportNumber("567890")
                .build();
    }

    @Test
    void createStatement_Success_ReturnsOffersWithStatementId() {
        Client mappedClient = Client.builder().firstName("Ivan").lastName("Ivanov").build();
        Client savedClient = Client.builder().clientId(UUID.randomUUID()).firstName("Ivan").lastName("Ivanov").build();

        Statement savedStatement = Statement.builder()
                .statementId(statementId)
                .client(savedClient)
                .status(ApplicationStatus.PREAPPROVAL)
                .statusHistory(new ArrayList<>())
                .build();

        List<LoanOfferDto> mockOffers = List.of(
                LoanOfferDto.builder().requestedAmount(new BigDecimal("300000")).term(12).build(),
                LoanOfferDto.builder().requestedAmount(new BigDecimal("300000")).term(12).build()
        );

        when(dealMapper.toClient(validRequest)).thenReturn(mappedClient);
        when(clientRepository.save(mappedClient)).thenReturn(savedClient);
        when(statementRepository.save(any(Statement.class))).thenReturn(savedStatement);
        when(calculatorClient.getLoanOffers(validRequest)).thenReturn(mockOffers);

        List<LoanOfferDto> result = dealService.createStatement(validRequest);

        assertNotNull(result);
        assertEquals(2, result.size());
        result.forEach(offer -> assertEquals(statementId, offer.getStatementId()));

        verify(dealMapper, times(1)).toClient(validRequest);
        verify(clientRepository, times(1)).save(mappedClient);
        verify(statementRepository, times(1)).save(any(Statement.class));
        verify(calculatorClient, times(1)).getLoanOffers(validRequest);
    }

    @Test
    void createStatement_UnderageClient_ThrowsException() {
        validRequest.setBirthdate(LocalDate.now().minusYears(17));

        IllegalArgumentException ex = assertThrows(
                IllegalArgumentException.class,
                () -> dealService.createStatement(validRequest)
        );

        assertEquals("Клиент должен быть старше 18 лет", ex.getMessage());
        verifyNoInteractions(dealMapper, clientRepository, statementRepository, calculatorClient);
    }

    @Test
    void selectOffer_Success_UpdatesStatementAndSavesCredit() {
        Client client = Client.builder()
                .firstName("Ivan")
                .lastName("Ivanov")
                .birthDate(LocalDate.of(1995, 5, 15))
                .passport(new Passport("1234", "567890"))
                .build();

        Statement statement = Statement.builder()
                .statementId(statementId)
                .client(client)
                .status(ApplicationStatus.PREAPPROVAL)
                .creationDate(LocalDateTime.now())
                .statusHistory(new ArrayList<>())
                .build();

        LoanOfferDto selectedOffer = LoanOfferDto.builder()
                .statementId(statementId)
                .requestedAmount(new BigDecimal("300000"))
                .totalAmount(new BigDecimal("330000"))
                .term(12)
                .monthlyPayment(new BigDecimal("27500"))
                .rate(new BigDecimal("15.0"))
                .isInsuranceEnabled(true)
                .isSalaryClient(false)
                .build();

        ScoringDataDto scoringData = ScoringDataDto.builder().amount(new BigDecimal("300000")).term(12).build();
        CreditDto creditDto = CreditDto.builder().amount(new BigDecimal("330000")).term(12).rate(new BigDecimal("15.0")).build();
        Credit mappedCredit = Credit.builder().amount(new BigDecimal("330000")).term(12).build();
        Credit savedCredit = Credit.builder().creditId(UUID.randomUUID()).build();

        when(statementRepository.findById(statementId)).thenReturn(Optional.of(statement));
        when(dealMapper.toScoringData(client, selectedOffer)).thenReturn(scoringData);
        when(calculatorClient.calculateCredit(scoringData)).thenReturn(creditDto);
        when(dealMapper.toCredit(creditDto)).thenReturn(mappedCredit);
        when(creditRepository.save(mappedCredit)).thenReturn(savedCredit);

        dealService.selectOffer(selectedOffer);

        assertEquals(ApplicationStatus.CC_APPROVED, statement.getStatus());
        assertEquals(selectedOffer, statement.getAppliedOffer());
        assertEquals(savedCredit, statement.getCredit());
        assertEquals(2, statement.getStatusHistory().size());

        verify(creditRepository, times(1)).save(mappedCredit);
        verify(statementRepository, times(2)).save(statement);
    }

    @Test
    void selectOffer_StatementNotFound_ThrowsEntityNotFoundException() {
        LoanOfferDto offer = LoanOfferDto.builder().statementId(statementId).build();
        when(statementRepository.findById(statementId)).thenReturn(Optional.empty());

        assertThrows(EntityNotFoundException.class, () -> dealService.selectOffer(offer));
        verifyNoInteractions(dealMapper, calculatorClient, creditRepository);
    }
}
