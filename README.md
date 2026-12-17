# Todo App

A full-stack task manager web application built with **Python Flask**, **MongoDB**, **HTML/Jinja2**, **CSS**, and **vanilla JavaScript**.

This is the first project I completed on this GitHub account to learn how backend APIs, databases, and frontends connect together.

## Features

- Add new tasks and persist them in MongoDB
- View tasks rendered from the database on page load
- Edit existing task text
- Toggle task completion status
- Delete tasks

## Tech Stack

- **Backend:** Python, Flask
- **Database:** MongoDB (`pymongo`)
- **Frontend:** HTML, Jinja2, CSS, JavaScript (`fetch` API)

## Prerequisites

- Python 3.10+
- MongoDB running locally on `mongodb://localhost:27017/`

## Getting Started

1. **Clone the repository**

   ```bash
   git clone https://github.com/preetham-workspace/todo_app.git
   cd todo_app
   ```

2. **Create and activate a virtual environment**

   ```bash
   python -m venv .venv
   # Windows (PowerShell)
   .venv\Scripts\Activate.ps1
   # macOS / Linux
   source .venv/bin/activate
   ```

3. **Install dependencies**

   ```bash
   pip install -r requirements.txt
   ```

4. **Start MongoDB**

   Ensure your local MongoDB server is running on `localhost:27017` (the app uses the `task_database` database and `tasks` collection).

5. **Run the application**

   ```bash
   python app.py
   ```

   Open `http://127.0.0.1:5000` in your browser.

## What I Learned

- Building REST-style endpoints with Python Flask
- Connecting Flask to MongoDB using `pymongo`
- Performing CRUD operations (create, read, update, toggle, delete)
- Sending JSON requests from JavaScript (`fetch`) to the backend and updating the UI

## License

This project is licensed under the [MIT License](LICENSE).
