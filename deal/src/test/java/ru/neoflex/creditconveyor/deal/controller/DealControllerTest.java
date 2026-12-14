package ru.neoflex.creditconveyor.deal.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.EntityNotFoundException;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;
import ru.neoflex.creditconveyor.deal.dto.LoanOfferDto;
import ru.neoflex.creditconveyor.deal.dto.LoanStatementRequestDto;
import ru.neoflex.creditconveyor.deal.service.DealService;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

/**
 * Тесты REST-контроллера и глобального обработчика ошибок через MockMvc.
 */
@WebMvcTest(DealController.class)
class DealControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockitoBean
    private DealService dealService;

    @Test
    void createStatement_ValidRequest_ReturnsOkAndOffers() throws Exception {
        LoanStatementRequestDto request = LoanStatementRequestDto.builder()
                .amount(new BigDecimal("300000"))
                .term(12)
                .firstName("Ivan")
                .lastName("Ivanov")
                .email("ivan@example.com")
                .birthdate(LocalDate.of(1995, 5, 15))
                .passportSeries("1234")
                .passportNumber("567890")
                .build();

        LoanOfferDto offer = LoanOfferDto.builder()
                .statementId(UUID.randomUUID())
                .requestedAmount(new BigDecimal("300000"))
                .term(12)
                .build();

        when(dealService.createStatement(any())).thenReturn(List.of(offer));

        mockMvc.perform(post("/deal/statement")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(request)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    void createStatement_InvalidAmount_ReturnsBadRequest() throws Exception {
        // Сумма меньше 200 000 -> должна сработать валидация @DecimalMin
        LoanStatementRequestDto invalidRequest = LoanStatementRequestDto.builder()
                .amount(new BigDecimal("50000"))
                .term(12)
                .firstName("Ivan")
                .lastName("Ivanov")
                .email("ivan@example.com")
                .birthdate(LocalDate.of(1995, 5, 15))
                .passportSeries("1234")
                .passportNumber("567890")
                .build();

        mockMvc.perform(post("/deal/statement")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(invalidRequest)))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Ошибка валидации данных"));

        verifyNoInteractions(dealService);
    }

    @Test
    void selectOffer_ValidOffer_ReturnsOk() throws Exception {
        LoanOfferDto offer = LoanOfferDto.builder()
                .statementId(UUID.randomUUID())
                .requestedAmount(new BigDecimal("300000"))
                .term(12)
                .isInsuranceEnabled(false)
                .isSalaryClient(true)
                .build();

        mockMvc.perform(post("/deal/offer/select")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(offer)))
                .andExpect(status().isOk());

        verify(dealService, times(1)).selectOffer(any(LoanOfferDto.class));
    }

    @Test
    void selectOffer_NotFound_Returns404() throws Exception {
        LoanOfferDto offer = LoanOfferDto.builder()
                .statementId(UUID.randomUUID())
                .build();

        doThrow(new EntityNotFoundException("Заявка не найдена"))
                .when(dealService).selectOffer(any(LoanOfferDto.class));

        mockMvc.perform(post("/deal/offer/select")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(offer)))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").value("Заявка не найдена"));
    }
}
