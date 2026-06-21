# Entity Relationship Diagram (ERD) for Polaris

```mermaid
erDiagram
    USERS {
        uuid id PK "User ID"
        varchar name
        varchar email
        int reputation
    }
    QUESTIONS {
        uuid id PK "Question ID"
        varchar title
        varchar category
        datetime deadline
        boolean locked
        text ai_summary
    }
    PREDICTIONS {
        uuid id PK "Prediction ID"
        uuid question_id FK "references QUESTIONS.id"
        varchar choice "YES/NO"
        int count
    }
    USER_PREDICTIONS {
        uuid id PK "User Prediction ID"
        uuid question_id FK "references QUESTIONS.id"
        uuid user_id FK "references USERS.id"
        varchar prediction "YES/NO"
        int confidence
    }
    USERS ||--o{ USER_PREDICTIONS : "makes"
    QUESTIONS ||--o{ PREDICTIONS : "has"
    QUESTIONS ||--o{ USER_PREDICTIONS : "receives"
```