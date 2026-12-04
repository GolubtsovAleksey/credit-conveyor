# Микросервис «Сделка» (`deal`) — MVP Level 2

Микросервис обработки кредитных заявок в рамках проекта **«Кредитный конвейер» (`credit-conveyor`)**.  
Отвечает за сохранение данных клиента и заявки в PostgreSQL, расчёт предварительных предложений 
и итогового графика платежей через интеграцию с микросервисом **`calculator`**, 
а также ведение истории статусов заявки.

---

## 🛠 Технологический стек

* **Java 21**, **Spring Boot 3.4** (Web, Data JPA, Validation, `RestClient`)
* **PostgreSQL 16** (запуск в Docker Compose)
* **Liquibase** — миграции схемы базы данных
* **Swagger / OpenAPI (`springdoc-openapi`)** — интерактивная документация API
* **JUnit 5, Mockito, JaCoCo** — модульное тестирование и контроль покрытия (> 50%)

---

## 📋 Предварительные требования

Для локального запуска всего конвейера (MVP Level 2) понадобятся:
1. **JDK 21** и **Maven** (или встроенный Maven в IntelliJ IDEA)
2. **Docker Desktop** (для запуска контейнера с PostgreSQL)
3. **Python 3.10+** (для запуска микросервиса `calculator` из MVP Level 1)

---

## 🚀 Пошаговая инструкция по запуску

### Шаг 1. Запуск базы данных PostgreSQL (Docker)
Откройте терминал в директории `deal/` и поднимите контейнер с базой данных:

```bash
cd deal
docker compose up -d
```

Контейнер `deal-postgres` запустится на порту **`5432`** со следующими параметрами (указаны в `src/main/resources/application.yml`):
* **База данных:** `deal_db`
* **Пользователь:** `deal_user`
* **Пароль:** `deal_password`

### Шаг 2. Запуск микросервиса `calculator` (MVP Level 1)
Микросервис `deal` обращается к калькулятору по адресу `http://localhost:8000/calculator`.  
В отдельной вкладке терминала перейдите в директорию `calculator/`, активируйте виртуальное окружение и запустите FastAPI-сервер на порту **`8000`**:

```bash
cd calculator
.venv\Scripts\activate
uvicorn app.main:app --port 8000
```

### Шаг 3. Запуск микросервиса `deal` (MVP Level 2)
Запустите класс `DealApplication.java` из IntelliJ IDEA или через Maven из директории `deal/`:

```bash
cd deal
mvn spring-boot:run
```

При старте приложения **Liquibase** автоматически создаст таблицы `client`, `credit` и `statement` в базе `deal_db`.  
Сервис будет доступен на порту **`8080`**.

---

## 📖 Тестирование API через Swagger UI

Интерактивная документация Swagger доступна после запуска по ссылке:  
👉 **http://localhost:8080/swagger-ui.html**

### Сценарий сквозной проверки (End-to-End)

#### 1. Создание заявки и получение 4 предложений (`POST /deal/statement`)
Отправьте запрос с данными заёмщика:

```json
{
  "amount": 300000,
  "term": 12,
  "firstName": "Lexa",
  "lastName": "Golubtsov",
  "middleName": "Sergeevich",
  "email": "lexa@example.com",
  "birthdate": "1995-05-15",
  "passportSeries": "1234",
  "passportNumber": "567890"
}
```

**Ожидаемый результат (`200 OK`):**  
Сервис сохранит клиента и заявку (в статусе `PREAPPROVAL`) в БД и вернёт список из **4 кредитных предложений**, в каждом из которых будет проставлен сгенерированный `statementId`.

#### 2. Выбор одного из предложений (`POST /deal/offer/select`)
Скопируйте **любой один объект** целиком из ответа предыдущего шага (вместе с полученным `statementId`) и передайте его в запрос:

```json
{
  "statementId": "<вставьте_UUID_из_ответа_шага_1>",
  "requestedAmount": 300000,
  "totalAmount": 300000,
  "term": 12,
  "monthlyPayment": 27077.49,
  "rate": 15,
  "isInsuranceEnabled": false,
  "isSalaryClient": false
}
```

**Ожидаемый результат (`200 OK`):**  
Сервис обновит заявку (`APPROVED` -> `CC_APPROVED`), выполнит полный расчёт кредита и графика платежей через `calculator` и сохранит запись в таблицу `credit`.

---

## 🧪 Запуск тестов и отчёт о покрытии (JaCoCo)

Для запуска unit-тестов и генерации отчёта о покрытии выполните в директории `deal/`:

```bash
mvn test
```

HTML-отчёт о покрытии кода сохраняется по пути:  
`deal/target/site/jacoco/index.html`
