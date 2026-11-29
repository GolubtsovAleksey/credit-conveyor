-- SQL-миграция создания таблиц; каждый changeset выполняется один раз и записывается в служебную таблицу databasechangelog
--liquibase formatted sql

--changeset deal:001-create-client-table
-- Таблица клиентов: паспортные данные храним в бинарном JSON (JSONB)
CREATE TABLE IF NOT EXISTS client
(
    client_id   UUID PRIMARY KEY,
    last_name   VARCHAR(30)  NOT NULL,
    first_name  VARCHAR(30)  NOT NULL,
    middle_name VARCHAR(30),
    birth_date  DATE         NOT NULL,
    email       VARCHAR(255) NOT NULL,
    passport    JSONB        NOT NULL
    );

--changeset deal:002-create-credit-table
-- Таблица одобренных кредитов: график платежей храним списком в JSONB
CREATE TABLE IF NOT EXISTS credit
(
    credit_id         UUID PRIMARY KEY,
    amount            NUMERIC(19, 2) NOT NULL,
    term              INTEGER        NOT NULL,
    monthly_payment   NUMERIC(19, 2) NOT NULL,
    rate              NUMERIC(10, 4) NOT NULL,
    psk               NUMERIC(10, 4) NOT NULL,
    payment_schedule  JSONB          NOT NULL,
    insurance_enabled BOOLEAN        NOT NULL,
    salary_client     BOOLEAN        NOT NULL
    );

--changeset deal:003-create-statement-table
-- Таблица кредитных заявок: связывает клиента и кредит, хранит историю статусов в JSONB
CREATE TABLE IF NOT EXISTS statement
(
    statement_id   UUID PRIMARY KEY,
    client_id      UUID        NOT NULL REFERENCES client (client_id),
    credit_id      UUID REFERENCES credit (credit_id),
    status         VARCHAR(50) NOT NULL,
    creation_date  TIMESTAMP   NOT NULL,
    applied_offer  JSONB,
    sign_date      TIMESTAMP,
    ses_code       VARCHAR(50),
    status_history JSONB       NOT NULL
    );
