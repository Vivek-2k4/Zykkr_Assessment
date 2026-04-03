# AI Support Ticket Classifier 🚀

## 📌 Overview

This project is a full-stack web application that analyzes customer support tickets and automatically classifies them based on category, priority, urgency, and keywords.
It helps streamline ticket handling and improve response efficiency.

---

## ⚙️ Tech Stack

### Frontend

* HTML
* CSS
* JavaScript

### Backend

* Node.js
* Express.js

### Database

* MongoDB (via Mongoose)

---

## ✨ Features

* 🧠 AI-based ticket classification logic
* 🏷️ Category detection (e.g., Billing, Technical, General)
* ⚡ Priority assignment (P1, P2, P3)
* 🚨 Urgency detection
* 🔍 Keyword extraction
* 📊 Ticket filtering (All / P1 / Urgent)
* 💾 Persistent storage using MongoDB
* 🎨 Interactive UI with card layout

---

## 📂 Project Structure

```
Frontend/
   index.html
   script.js
   style.css

Backend/
   server.js
   package.json
   models/
   analyzer/
```

---

## 🚀 How to Run Locally

### 1. Clone the repository

```
git clone https://github.com/your-username/Zykkr_Assessment.git
cd Zykkr_Assessment
```

### 2. Install dependencies

```
cd Backend
npm install
```

### 3. Start the backend server

```
node server.js
```

### 4. Run frontend

Open `Frontend/index.html` in your browser

---

## 🌐 API Endpoints

### GET /tickets

Fetch all tickets

### POST /tickets/analyze

Analyze and store a new ticket

---

## 📷 Screenshots

(Add your project screenshots here)

---

## 🧠 Future Improvements

* Add authentication (login/signup)
* Use real NLP models instead of rule-based logic
* Deploy frontend and backend
* Add ticket deletion & editing
* Improve UI using React or Tailwind

---

