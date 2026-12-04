package ru.neoflex.creditconveyor.deal.mapper;

import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import ru.neoflex.creditconveyor.deal.dto.CreditDto;
import ru.neoflex.creditconveyor.deal.dto.LoanOfferDto;
import ru.neoflex.creditconveyor.deal.dto.LoanStatementRequestDto;
import ru.neoflex.creditconveyor.deal.dto.ScoringDataDto;
import ru.neoflex.creditconveyor.deal.entity.Client;
import ru.neoflex.creditconveyor.deal.entity.Credit;

/**
 * MapStruct-маппер для преобразования между DTO и JPA-сущностями.
 * componentModel = "spring" делает сгенерированную реализацию Spring-бином.
 */
@Mapper(componentModel = "spring")
public interface DealMapper {

    /**
     * Преобразует входящую заявку в сущность Client.
     * Поля с одинаковыми именами (firstName, lastName, middleName, email) маппятся автоматически.
     */
    @Mapping(target = "clientId", ignore = true) // ID сгенерирует Hibernate при сохранении
    @Mapping(target = "birthDate", source = "birthdate") // Разный регистр буквы D/d
    @Mapping(target = "passport.series", source = "passportSeries") // Упаковываем в JSONB-объект Passport
    @Mapping(target = "passport.number", source = "passportNumber")
    Client toClient(LoanStatementRequestDto request);

    /**
     * Собирает ScoringDataDto из двух источников: сущности Client и выбранного LoanOfferDto.
     */
    @Mapping(target = "amount", source = "offer.requestedAmount")
    @Mapping(target = "term", source = "offer.term")
    @Mapping(target = "firstName", source = "client.firstName")
    @Mapping(target = "lastName", source = "client.lastName")
    @Mapping(target = "middleName", source = "client.middleName")
    @Mapping(target = "birthdate", source = "client.birthDate")
    @Mapping(target = "passportSeries", source = "client.passport.series")
    @Mapping(target = "passportNumber", source = "client.passport.number")
    @Mapping(target = "isInsuranceEnabled", source = "offer.isInsuranceEnabled")
    @Mapping(target = "isSalaryClient", source = "offer.isSalaryClient")
    ScoringDataDto toScoringData(Client client, LoanOfferDto offer);

    /**
     * Преобразует ответ калькулятора CreditDto в сущность Credit для сохранения в БД.
     */
    @Mapping(target = "creditId", ignore = true)
    @Mapping(target = "insuranceEnabled", source = "isInsuranceEnabled")
    @Mapping(target = "salaryClient", source = "isSalaryClient")
    Credit toCredit(CreditDto creditDto);
}
