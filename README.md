<h1 align="center"> 3M Backend – Moving Motivated Mediation API </h1>

<p align="center">
  <strong>RESTful API & Data Layer for 3M Mental Wellness Application</strong>
  <br />
  Built with Node.js, Express, MongoDB, and JWT authentication.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Status-In%20Development-orange" />
</p>

---

## 🌿 About the Backend

`mental_health_be` is the backend service for the **3M (Moving Motivated Mediation)** mental wellness application. It handles user authentication, digital vault entries, emotional records, resources, and audio/sound data for the frontend client.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|:---|:---|
| Node.js & Express | Backend server and REST API routing |
| MongoDB & Mongoose | Database storage and data modeling |
| JSON Web Token (JWT) | Authentication and protected route middleware |
| dotenv | Environment variable configuration |

---

## 📂 Project Structure

```text
mental_health_be/
│
├── src/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── vaultController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── Emotional.js
│   │   ├── Resource.js
│   │   ├── Sound.js
│   │   ├── User.js
│   │   └── Vault.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── vaultRoutes.js
│   ├── app.js
│   └── server.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- A [MongoDB](https://www.mongodb.com/) database (local or MongoDB Atlas)

### Installation

**1. Clone the Repository**

```bash
git clone https://github.com/Dumrongrak/mental_health_be.git
```

**2. Navigate to the Project Folder**

```bash
cd mental_health_be
```

**3. Install Dependencies**

```bash
npm install
```

**4. Configure Environment Variables**
```bash
vim .env
```

**5. Start the Development Server**
```bash
nodemon /src/server.js
``` 

**6. Start the Production Server**
```bash
node /src/server.js
``` 

**7. Test the API Endpoints**

Visit the URL displayed in your terminal:

```bash
curl http://localhost:5000/health
```
## 🔒 Environment & Security Notes
- Never commit real credentials or secrets (MONGO_URI, JWT_SECRET) to version control.
- Make sure PORT is set to 5000 (or update your frontend API configuration accordingly).
- Make sure CLIENT_ORIGIN matches the frontend origin (default Vite port: http://localhost:5173).
