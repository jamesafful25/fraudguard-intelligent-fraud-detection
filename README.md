# FraudGuard – Intelligent Fraud Detection System

An end-to-end machine learning-powered fraud detection, transaction monitoring and risk intelligence platform built with Python, FastAPI, React and MySQL.

FraudGuard uses a trained Random Forest classification model to assess financial transactions, estimate fraud probabilities, monitor suspicious activities and provide analytical insights through an interactive dashboard.

---

## 1. Project Overview

FraudGuard is an intelligent fraud detection application designed to identify potentially fraudulent financial transactions through machine learning and historical transaction analysis.

The application combines predictive modelling, backend API services, database management and an interactive web dashboard to provide a comprehensive fraud monitoring and decision-support solution.

The system allows users to:

- Assess individual transactions for potential fraud.
- Generate fraud probabilities and transaction classifications.
- Monitor fraudulent and legitimate transactions.
- Explore transaction records and historical activity.
- Analyse fraud patterns and risk distributions.
- Examine model performance and feature importance.
- Generate downloadable PDF and CSV reports.

## 2. Dashboard Features

FraudGuard contains eight integrated dashboard sections.

### 2.1 Overview Dashboard

Provides a consolidated view of transaction activity, fraud statistics, transaction classifications and recent fraud alerts.

![FraudGuard Overview](documentation/Overview.png)

### 2.2 Fraud Monitoring

Provides transaction monitoring capabilities, fraud statistics, filtering and detailed examination of potentially fraudulent transactions.

![Fraud Monitoring](documentation/fraud-monitoring.png)

### 2.3 Transaction Explorer

Allows users to explore transaction records, examine transaction details, apply filters and review classification results.

![Transaction Explorer](documentation/transaction-explorer.png)

### 2.4 Fraud Assessment

Provides an interactive transaction assessment interface that accepts transaction information and returns a fraud prediction, classification and probability.

![Fraud Assessment](documentation/fraud-assessment.png)

### 2.5 Model Performance

Displays the Random Forest model's evaluation metrics, classification threshold, model configuration and confusion matrix.

![Model Performance](documentation/model-performance.png)

### 2.6 Model Intelligence

Provides insights into the model's decision-making process through feature importance analysis and explanations of the transaction processing workflow.

![Model Intelligence](documentation/model-intelligence.png)

### 2.7 Risk Analytics

Provides analytical visualisations of fraud trends, risk distributions, fraud probabilities, transaction amounts and fraud patterns across transaction types.

![Risk Analytics](documentation/risk-analytics.png)

### 2.8 Reports

Provides downloadable fraud summary, transaction, risk analysis and model performance reports in PDF and CSV formats.

![FraudGuard Reports](documentation/report.png)

---

## 3. Machine Learning Methodology

### 3.1 Dataset

FraudGuard was developed using a financial transaction fraud detection dataset containing transaction-level information.

The dataset includes:

- Transaction step.
- Transaction type.
- Transaction amount.
- Origin account identifier.
- Origin account balance before and after the transaction.
- Destination account identifier.
- Destination account balance before and after the transaction.
- Fraud classification label.

After removing one row containing missing information, the working dataset contained:

| Dataset characteristic | Value |
|---|---:|
| Total observations | 1,994,673 |
| Fraudulent transactions | 2,034 |
| Legitimate transactions | 1,992,639 |
| Fraud prevalence | 0.1020% |
| Original variables | 11 |

The dataset exhibits substantial class imbalance, with fraudulent transactions representing a very small proportion of the observations.

### 3.2 Feature Engineering

FraudGuard uses 14 predictive features to represent transaction characteristics and recipient behaviour.

These features include:

- Transaction step and transaction type.
- Transaction amount.
- Origin and destination account balances.
- Origin and destination balance utilisation.
- Recipient's historical transaction count.
- Recipient's historical transaction value.
- Current amount relative to historical average.
- Time steps since the recipient's previous transaction.
- Recipient activity across the previous five active steps.
- Recipient's previous maximum transaction amount.
- Current amount relative to the previous maximum.

Historical recipient information is calculated using previously recorded transactions with transaction steps earlier than the incoming transaction.

This approach helps prevent future transaction information from entering the historical feature calculations.

### 3.3 Data Preprocessing

The application uses a saved preprocessing pipeline alongside the trained classification model.

During prediction:

1. Incoming transaction information is transformed into the required predictive features.
2. Features are arranged in the exact order expected by the trained model.
3. The saved preprocessing pipeline transforms the input.
4. The processed information is passed to the Random Forest classifier.

The preprocessing pipeline is stored within the saved model artifact.

### 3.4 Classification Model

**Selected model:** FraudGuard Random Forest Baseline

| Configuration | Value |
|---|---|
| Algorithm | Random Forest Classifier |
| Model type | Supervised binary classification |
| Number of estimators | 100 |
| Classification threshold | 0.50 |
| Model persistence | Joblib |

The trained model and its preprocessing pipeline are saved together in:

`models/fraudguard_random_forest.joblib`

### 3.5 Model Evaluation

The following evaluation metrics are recorded in the saved model artifact.

| Performance metric | Result |
|---|---:|
| Precision | 78.10% |
| Recall | 99.63% |
| F1-Score | 87.56% |
| ROC-AUC | 100.00% |
| PR-AUC | 98.46% |

The metrics provide different perspectives on model performance:

- **Precision:** Measures the proportion of predicted fraudulent transactions that are actually fraudulent.
- **Recall:** Measures the proportion of actual fraudulent transactions detected by the model.
- **F1-Score:** Represents the harmonic balance between precision and recall.
- **ROC-AUC:** Measures the model's ability to distinguish between fraudulent and legitimate transactions across classification thresholds.
- **PR-AUC:** Measures the area under the precision-recall curve.

### 3.6 Confusion Matrix

The dashboard also presents the baseline Random Forest validation confusion matrix.

Total evaluated transactions: **392,674**

| Actual / Predicted | Legitimate | Fraud |
|---|---:|---:|
| Actual Legitimate | 392,352 (TN) | 78 (FP) |
| Actual Fraud | 0 (FN) | 244 (TP) |

Where:

- True Negative (TN): Legitimate transactions correctly identified.
- False Positive (FP): Legitimate transactions incorrectly flagged as fraud.
- False Negative (FN): Fraudulent transactions incorrectly classified as legitimate.
- True Positive (TP): Fraudulent transactions correctly identified.

**Evaluation note:** The saved model's evaluation metrics and the displayed baseline validation confusion matrix represent separate evaluation contexts. They should not be interpreted as measurements from the same evaluation sample.

---

## 4. Application Architecture

FraudGuard follows a modular architecture that separates the frontend, backend, machine learning, database and reporting responsibilities.

### Frontend

The frontend provides the interactive dashboard and communicates with the backend through REST API requests.

### Backend

The backend manages transaction processing, feature engineering, model predictions, database operations and analytical endpoints.

### Machine Learning

The trained Random Forest model and preprocessing pipeline generate fraud classifications and probability estimates.

### Database

MySQL stores transaction records and associated prediction information for historical monitoring and analysis.

### Architecture Workflow

```text
                 USER
                   |
                   v
          REACT DASHBOARD
                   |
                   v
             AXIOS API
                   |
                   v
             FASTAPI
                   |
          +--------+--------+
          |                 |
          v                 v
   FEATURE ENGINEERING   MYSQL DATABASE
          |
          v
   SAVED PREPROCESSOR
          |
          v
    RANDOM FOREST MODEL
          |
          v
   FRAUD PROBABILITY
          |
          v
   CLASSIFICATION RULE
          |
          v
   FRAUD / LEGITIMATE
          |
          v
     DATABASE STORAGE
          |
          v
   DASHBOARD AND REPORTS
```

---

## 5. Technology Stack

| Component | Technology |
|---|---|
| Frontend framework | React 19 |
| Frontend build tool | Vite 8 |
| Styling | Tailwind CSS 4 and custom CSS |
| Charts and visualisations | Recharts |
| API communication | Axios |
| Icons | Lucide React |
| PDF generation | jsPDF |
| PDF tables | jsPDF-AutoTable |
| Backend framework | FastAPI |
| API server | Uvicorn |
| Data processing | Pandas |
| Numerical computing | NumPy |
| Machine learning | Scikit-learn |
| Model persistence | Joblib |
| Database | MySQL |
| ORM | SQLAlchemy |
| Database driver | PyMySQL |
| Environment configuration | Python dotenv |

---

## 6. Backend API Endpoints

The FastAPI backend exposes endpoints for transaction prediction, transaction management, dashboard statistics, risk analytics and model intelligence.

### General

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message |
| GET | `/health` | Application health check |

### Fraud Prediction

| Method | Endpoint | Description |
|---|---|---|
| POST | `/predict/` | Assess a transaction and return its fraud prediction |

### Transaction Management

| Method | Endpoint | Description |
|---|---|---|
| GET | `/transactions/` | Retrieve transaction records |
| GET | `/transactions/statistics` | Retrieve transaction statistics |
| GET | `/transactions/fraud-statistics` | Retrieve fraud-related transaction statistics |

### Dashboard Analytics

| Method | Endpoint | Description |
|---|---|---|
| GET | `/dashboard/statistics` | Retrieve overall dashboard statistics |
| GET | `/dashboard/transaction-trends` | Retrieve transaction trend information |

### Risk Analytics

| Method | Endpoint | Description |
|---|---|---|
| GET | `/risk-analytics/fraud-trends` | Analyse fraud trends over transaction periods |
| GET | `/risk-analytics/risk-distribution` | Analyse low, moderate and high-risk distributions |
| GET | `/risk-analytics/amounts-by-type` | Analyse transaction values by transaction type |
| GET | `/risk-analytics/fraud-by-type` | Analyse fraud patterns by transaction type |
| GET | `/risk-analytics/fraud-probability` | Analyse fraud probability distributions |

### Model Intelligence

| Method | Endpoint | Description |
|---|---|---|
| GET | `/model-intelligence/feature-importance` | Retrieve model feature importance information |

Interactive API documentation is available through FastAPI Swagger UI at:

`http://127.0.0.1:8000/docs`

---

## 7. Database Design

FraudGuard uses MySQL with SQLAlchemy for database management.

Database name:

`fraudguard_db`

The application defines two principal database models:

### Transaction

Stores transaction information, including:

- Transaction identifier.
- Transaction step.
- Transaction type.
- Transaction amount.
- Origin account.
- Destination account.
- Account balance information.

### TransactionPrediction

Stores the prediction information associated with assessed transactions, including:

- Prediction classification.
- Fraud probability.
- Classification information.

The database tables are created using the application's database initialisation module.

---

## 8. Project Structure

```text
fraudguard-intelligent-fraud-detection/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── routes/
│   │   │       ├── dashboard.py
│   │   │       ├── model_intelligence.py
│   │   │       ├── predictions.py
│   │   │       ├── risk_analytics.py
│   │   │       └── transactions.py
│   │   │
│   │   ├── core/
│   │   │   ├── database.py
│   │   │   └── init_db.py
│   │   │
│   │   ├── models/
│   │   │   ├── transaction.py
│   │   │   └── transaction_prediction.py
│   │   │
│   │   ├── schemas/
│   │   │   └── transaction.py
│   │   │
│   │   ├── services/
│   │   │   ├── feature_engineering.py
│   │   │   ├── feature_importance_service.py
│   │   │   ├── model_loader.py
│   │   │   └── prediction.py
│   │   │
│   │   └── main.py
│   │
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── charts/
│   │   │   ├── dashboard/
│   │   │   ├── fraud-assessment/
│   │   │   ├── fraud-monitoring/
│   │   │   ├── model-intelligence/
│   │   │   ├── model-performance/
│   │   │   ├── reports/
│   │   │   ├── risk-analytics/
│   │   │   └── transactions/
│   │   │
│   │   ├── layouts/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── models/
│   └── fraudguard_random_forest.joblib
│
├── notebooks/
│   └── fraud_detection_analysis.ipynb
│
├── documentation/
│   ├── Overview.png
│   ├── fraud-monitoring.png
│   ├── transaction-explorer.png
│   ├── fraud-assessment.png
│   ├── model-performance.png
│   ├── model-intelligence.png
│   ├── risk-analytics.png
│   └── report.png
│
├── .env
├── README.md
├── package.json
└── package-lock.json
```

---

## 9. Installation and Setup

### Prerequisites

Ensure the following are installed:

- Python 3.10 or later.
- Node.js and npm.
- MySQL Server.
- Git.

### Step 1: Clone the repository

```bash
git clone https://github.com/jamesafful25/fraudguard-intelligent-fraud-detection.git
```

Navigate into the project:

```bash
cd fraudguard-intelligent-fraud-detection
```

### Step 2: Create a Python virtual environment

```bash
python -m venv .venv
```

Activate it in Git Bash on Windows:

```bash
source .venv/Scripts/activate
```

### Step 3: Install backend dependencies

```bash
pip install -r backend/requirements.txt
```

### Step 4: Configure the database

Create the MySQL database:

```sql
CREATE DATABASE fraudguard_db;
```

Create a `.env` file in the project root:

```env
DATABASE_USER=your_mysql_username
DATABASE_PASSWORD=your_mysql_password
DATABASE_HOST=localhost
DATABASE_PORT=3306
```

Replace the example credentials with your own MySQL credentials.

### Step 5: Initialise database tables

From the project root, execute:

```bash
python -m backend.app.core.init_db
```

### Step 6: Start the backend

From the project root:

```bash
python -m uvicorn backend.app.main:app --reload
```

Backend address:

`http://127.0.0.1:8000`

Swagger API documentation:

`http://127.0.0.1:8000/docs`

### Step 7: Install frontend dependencies

Open another terminal and navigate into the frontend directory:

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

### Step 8: Start the frontend

```bash
npm run dev
```

Open the application in your browser:

`http://localhost:5173`

The backend and frontend must both be running for the complete application to function.

---

## 10. Reports and Exports

FraudGuard includes four integrated reporting modules:

1. Fraud Summary Report.
2. Transaction Report.
3. Risk Analysis Report.
4. Model Performance Report.

Reports can be exported directly in:

- PDF format.
- CSV format.

PDF generation is implemented using jsPDF and jsPDF-AutoTable.

---

## 11. Model Limitations and Considerations

FraudGuard is a machine learning research and decision-support application.

The following considerations are important:

- Model predictions are estimates and should not be treated as definitive evidence of fraudulent activity.
- Fraud detection performance depends on the characteristics and representativeness of the training data.
- The dataset contains substantial class imbalance.
- Recorded evaluation metrics should be independently validated before operational deployment.
- Historical transaction information used for feature engineering must remain temporally consistent.
- The model has not been established as suitable for every financial institution or transaction environment.

Human investigation and appropriate institutional controls remain important when handling fraud alerts.

---

## 12. Future Enhancements

Potential areas for further development include:

- ROC and Precision–Recall curve visualisations.
- Additional model comparison and validation.
- Advanced fraud detection algorithms.
- Model monitoring and performance drift analysis.
- Automated fraud alert notifications.
- Enhanced transaction behavioural analysis.
- Production deployment and infrastructure automation.
- Additional security and access-control capabilities.

---

## 13. Author
**James Afful**

**Full-Stack Developer | DevOps & Cloud Engineer | AI Automation Engineer | Data Scientist & Analytics | Economist & Financial Analyst**

I am a multidisciplinary technology and finance professional with experience building full-stack web applications, designing cloud infrastructure, automating business processes, developing data-driven solutions and applying economic and financial analytics to real-world problems.

I designed and developed FraudGuard, an intelligent financial transaction fraud detection and monitoring application, including its React frontend, Python/FastAPI backend, MySQL database architecture, machine learning fraud detection model, transaction assessment and monitoring functionality, model performance evaluation, risk analytics, reporting and PDF/CSV export capabilities.

### Core Technical Expertise

- **Frontend Development:** React.js, Vite, JavaScript, Tailwind CSS, HTML5, CSS3, Recharts
- **Backend Development:** Node.js, Express.js, Python, REST APIs, Sequelize
- **Cloud Engineering:** AWS, Azure, Amazon ECS, ECR, RDS, S3, CloudFront, IAM
- **DevOps & Infrastructure:** Terraform, Docker, Kubernetes, GitHub Actions, CI/CD, Infrastructure as Code
- **AI Automation Engineering:** Python-based AI automation, OpenAI API integration, workflow automation, n8n
- **Data Science & Analytics:** Python, SQL, Power BI, Predictive Analytics, Statistical Modelling, Data Visualization
- **Database Technologies:** MySQL, SQL
- **Economics & Finance:** Economic Research, Financial Modelling, Investment Analysis, Credit Risk Modelling, Corporate Finance

### Professional Links

- **GitHub:** https://github.com/jamesafful25
- **Portfolio:** https://jamesafful25.github.io/james-afful-portfolio/
- **Email:** james.afful47@gmail.com

---

**FraudGuard – Intelligent Fraud Detection System**

Developed as an end-to-end machine learning and financial technology application, combining predictive analytics, backend engineering, database integration and interactive dashboard development.

---

## 14. Disclaimer

FraudGuard is intended for educational, research, analytical and decision-support purposes. Its predictions should not be used as the sole basis for financial, regulatory or operational decisions.

The model's performance on historical evaluation data does not guarantee equivalent performance on new or real-world transaction data.
