# JLG TODO List

A full-stack TODO list application 

- **Frontend**: Angular 20 (Vite-powered)
- **Backend**: ASP.NET Core 8 Web API (C#)
- Purpose: Demonstrates CRUD operations with clean architecture and modern UI.

---

## Project Structure

```
JLGTodoList/
├── API/                      # .NET Core 8 Web API (C#)
│   ├── JLGTodoList.API/      # Entry point for API
│   ├── JLGTodoList.Services/ # Business logic and services
│   └── ...                   # Solution files, configs
└── [webapp-folder]/         # Angular 20 frontend (see below)
    ├── package.json
    ├── angular.json
    └── src/
```

---

## Tech Stack

### Backend
- .NET 8 Web API (C#)
- Dependency Injection
- In-memory data store
- RESTful services
- Clean architecture with Services layer

### Frontend
- Angular 20
- Vite for faster build
- Bootstrap & ngx-bootstrap for styling
- RxJS for reactive data handling

---

## 🛠️ Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/JLGTodoList.git
cd JLGTodoList
```

### 2. Run the Backend (.NET API)

```bash
cd API/JLGTodoList.API
dotnet restore
dotnet build
dotnet run
```

- The API will start on `https://localhost:42000`.

---

### 3. Run the Frontend (Angular 20)

```bash
cd [webapp-folder]  # Replace with actual folder name where package.json is
npm install
npm run start
```

- The app will be served at `http://localhost:4200` by default.

---

##  Running Tests

### Backend

```bash
dotnet test
```

### Frontend
```bash
npm run test or ng test
```

---

## Build for Production

### Angular Frontend:
```bash
npm run build
```

### .NET Backend:
```bash
dotnet publish -c Release
```

