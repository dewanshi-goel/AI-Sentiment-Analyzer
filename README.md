# AI Sentiment Analyzer

Full-stack web application that analyzes the sentiment of user text using Natural Language Processing and visualizes results with interactive charts.

---

## Tech Stack

![Python](https://img.shields.io/badge/Python-3.12-blue)
![FastAPI](https://img.shields.io/badge/FastAPI-Backend-green)
![JavaScript](https://img.shields.io/badge/JavaScript-Frontend-yellow)
![Chart.js](https://img.shields.io/badge/Chart.js-Visualization-orange)
![NLTK](https://img.shields.io/badge/NLTK-NLP-red)

---

## Features

• User authentication system (Login & Registration)
• Secure password hashing
• Sentiment analysis using NLTK VADER
• Interactive sentiment visualization using Chart.js
• Example sentiment inputs for quick testing
• Clean responsive UI

---

## Project Structure

backend1
│ main1.py
│ requirements.txt
│ users.json

frontend
│ analyzer.html
│ login.html
│ register.html
│ script.js
│ style.css

---

## Running the Project

Install dependencies

```
pip install -r backend1/requirements.txt
```

Run backend

```
uvicorn backend1.main1:app --reload
```

Open frontend

```
frontend/index.html
```

---

## Example Inputs

Positive
"I absolutely love this product"

Negative
"This is the worst service I have ever experienced"

Neutral
"The product works as expected"

---

## Screenshots

### Login Page
![Login](login.png)

### Registeration page
![register](register.png)

### Sentiment Analyzer
![Analyzer](Sentiment_analyzer.png)

### Sentiment Analyzer with charts
![Analyzer](Sentiment_analyzer_with_chart.png)

## Author

Dewanshi Goel | 
B.Tech Computer Science
