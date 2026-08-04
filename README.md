# 🔐 AI-Based Network Intrusion Detection System (AI-NIDS)

> An AI-powered Network Intrusion Detection System that analyzes network traffic and detects malicious activities using Machine Learning.

<p align="center">

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask)
![HTML5](https://img.shields.io/badge/HTML-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Machine Learning](https://img.shields.io/badge/Machine%20Learning-FF6A00?style=for-the-badge)
![Cyber Security](https://img.shields.io/badge/Cyber%20Security-0D1117?style=for-the-badge)

</p>

---

## 📖 Overview

AI-Based Network Intrusion Detection System (AI-NIDS) is a Machine Learning-powered web application designed to analyze network traffic and identify potential cyber attacks.

The application provides an easy-to-use dashboard where users can enter network flow parameters and instantly receive intrusion predictions with confidence scores.

---

## ✨ Features

- 🔐 AI-based Intrusion Detection
- 📊 Interactive Cyber Security Dashboard
- ⚡ Real-time Prediction
- 🤖 Machine Learning Model
- 📈 Confidence Score
- 🌐 Responsive User Interface
- 🛡️ Network Traffic Analysis
- 📂 Dataset-based Prediction

---

## 🖥️ Dashboard Preview

> Add your screenshots inside the **assets/** folder.

| Dashboard | Analysis |
|-----------|----------|
| ![](assets/dashboard.png) | ![](assets/result.png) |

---

# 🏗️ Project Structure

```text
AI-Based-Network-Intrusion-Detection
│
├── backend/
│   ├── app.py
│   ├── nids_model.pkl
│   └── requirement.txt
│
├── dataset/
│   └── Friday-DDOS.csv
│
├── frontend/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── train_model.py
│
├── README.md
│
└── LICENSE
```

---

# ⚙️ Tech Stack

## Frontend

- HTML5
- CSS3
- JavaScript

## Backend

- Python
- Flask

## Machine Learning

- Scikit-learn
- Pandas
- NumPy
- Pickle

## Dataset

- Friday-DDOS Dataset

---

# 🧠 Machine Learning Workflow

```text
Network Traffic

      │

      ▼

Feature Extraction

      │

      ▼

Preprocessing

      │

      ▼

Machine Learning Model

      │

      ▼

Prediction

      │

      ▼

Dashboard Output
```

---

# 📊 Input Parameters

The system analyzes multiple network traffic features including:

- Flow Duration
- Total Forward Packets
- Packet Length Mean
- Flow Bytes/s
- Flow Packets/s
- Average Packet Size
- Idle Time
- Active Time

---

# 🚀 Installation

## Clone Repository

```bash
git clone https://github.com/svk-vasanthkumar/AI-Based-Network-Intrusion-Detection.git
```

---

## Backend Setup

```bash
cd backend

pip install -r requirement.txt

python app.py
```

---

## Frontend

Simply open

```text
frontend/index.html
```

or use Live Server in VS Code.

---

## Train the Model

```bash
python train_model.py
```

A trained Machine Learning model will be generated and saved as:

```text
backend/nids_model.pkl
```

---

# 📂 Dataset

The project uses

```text
Friday-DDOS.csv
```

for training and evaluating the Machine Learning model.

---

# 📈 Prediction Flow

```text
User Input

      │

      ▼

Flask API

      │

      ▼

ML Model

      │

      ▼

Prediction

      │

      ▼

Dashboard Result
```

---

# 🔮 Future Enhancements

- 🔴 Live Packet Capture
- 🔴 Real-time Monitoring
- 🔴 Deep Learning Detection
- 🔴 Attack Type Classification
- 🔴 Threat Severity Levels
- 🔴 User Authentication
- 🔴 Database Logging
- 🔴 Email Alert System
- 🔴 SIEM Integration
- 🔴 Cloud Deployment

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new feature branch
3. Commit your changes
4. Push to GitHub
5. Open a Pull Request

---

# 📜 License

This project is licensed under the MIT License.

---

# 👨‍💻 Author

## Vasanthkumar S

**Software Engineering Student**

Cybersecurity Enthusiast • AI Explorer • Web Developer

- 🌐 GitHub: https://github.com/svk-vasanthkumar
- 💼 LinkedIn: https://www.linkedin.com/in/svk-vasanthkumar

---

<div align="center">

### ⭐ If you found this project useful, don't forget to Star the repository!

Made with ❤️ by **Vasanthkumar S**

</div>
