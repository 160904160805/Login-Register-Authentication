# 🔐 LoginRegister Authentication 

A secure and user-friendly **User Registration & Login API** built using **Spring Boot**, **Spring Security**, and **MySQL**.  
It provides REST APIs for **signup** and **login**, with **BCrypt password encryption** to ensure user data safety.

---

## ✨ Features
✔️ User **Registration** with encrypted passwords  
✔️ Secure **Login** with validation  
✔️ **Spring Security** integration  
✔️ MySQL database for persistent storage  
✔️ RESTful API endpoints  
✔️ CORS support for frontend  

---

## 🛠️ Tech Stack
| Layer        | Technology |
|--------------|------------|
| Backend      | Spring Boot |
| Security     | Spring Security + BCrypt |
| Database     | MySQL |
| Build Tool   | Maven |
| Language     | Java (JDK 21) |

---

## 📂 Project Structure
loginapp/
├── 📁 config/ # Security configuration
├── 📁 controller/ # REST controllers
├── 📁 model/ # Entity classes
├── 📁 repository/ # JPA repositories
├── 📁 service/ # Business logic
├── 📄 LoginAppApplication.java # Main entry point
├── 📁 resources/
│ └── application.properties # DB and other config
└── 📄 pom.xml # Maven dependencies

---

## ⚙️ Setup & Installation

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/<your-username>/loginapp.git
cd loginapp
```
2️⃣ Configure Database
spring.datasource.url=jdbc:mysql://localhost:3306/loginapp_db
spring.datasource.username=root
spring.datasource.password=yourpassword
spring.jpa.hibernate.ddl-auto=update
3️⃣ Build & Run
mvn clean install
mvn spring-boot:run

---

📌 API Endpoints
📝 Register User
POST /register
Content-Type: application/json

{
  "username": "john_doe",
  "password": "mypassword"
}

---

🔑 Login User
POST /login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "mypassword"
}

🔒 Security Notes

Passwords stored using BCrypt hashing 🛡️

CSRF disabled for dev (enable in prod)

CORS configured for frontend requests

🚀 Future Enhancements

🔹 JWT authentication
🔹 Role-based access control
🔹 Forgot password flow
🔹 Email verification system

📜 License

📄 This project is open-source and available under the MIT License.
