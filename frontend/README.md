📄 README.md (Copy & Paste)
Task Manager Dashboard

A full-stack Task Manager application built as part of the QCecuring Technologies Full-Stack Developer Assessment.
This project demonstrates CRUD operations, filtering, pagination, audit logging, and Basic Authentication with a clean and modern UI.

🚀 Features
🔐 Authentication

Basic Authentication (Username: admin, Password: password123)

Protected routes on frontend

Logout with automatic redirect to login

Token-based access using browser storage

📋 Task Management

Create, Read, Update, Delete tasks

Modern, dark-themed UI

Edit and Create modals

Paginated task table (5 tasks per page)

Search/filter by title or description

Fixed dashboard layout (no scrolling for main page)

Real-time updates after Create/Update/Delete

📌 Screenshot Placeholder (Tasks Page)
➡️ Put your screenshot here

[PLACE YOUR TASKS PAGE SCREENSHOT HERE]

📜 Audit Logs

Every Create, Update, and Delete action is logged

Logs include:

Timestamp

Action type

Task ID

Updated Content (clean key-value display)

Action color codes:

Green → Create

Yellow → Update

Red → Delete

Paginated table

Dark UI matching reference design

📌 Screenshot Placeholder (Audit Logs Page)
![alt text](<Screenshot 2025-11-22 182659.png>)

[PLACE YOUR AUDIT LOGS SCREENSHOT HERE]

🧱 Tech Stack
Frontend

React (Vite)

Tailwind CSS

Axios

React Icons

Backend

Node.js

Express.js

Middleware-based Basic Auth

JSON or Database storage

Audit logging system

📡 API Endpoints
Tasks
Method	Endpoint	Description
GET	/api/tasks	Get paginated tasks
POST	/api/tasks	Create task
PUT	/api/tasks/:id	Update task
DELETE	/api/tasks/:id	Delete task
Logs
Method	Endpoint	Description
GET	/api/logs	Fetch audit logs
🔐 Basic Authentication (Required)

Frontend sends a Basic Auth header:

Authorization: Basic base64(username:password)


Backend middleware validates:

Username: admin

Password: password123

Unauthorized → returns 401.

🧩 Folder Structure (Recommended)
project/
│── backend/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   └── server.js
│
│── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── layout/
│   │   ├── tasks/
│   │   └── App.jsx
│   └── index.html

🎬 Demo Video (Required)

Provide a 3–5 minute demo showing:

CRUD operations

Pagination

Filtering

Audit Logs

Basic Authentication

Project folder structure

📌 Demo Video Link Placeholder:

[INSERT YOUR VIDEO LINK HERE]

🖼 Add Screenshots (Required)

📌 Dashboard Screenshot
![alt text](<Screenshot 2025-11-22 145426.png>)
![alt text](<Screenshot 2025-11-22 182625.png>)


📌 Task Edit Modal Screenshot

![alt text](<Screenshot 2025-11-22 182644.png>)


📌 Login Page Screenshot

![alt text](<Screenshot 2025-11-22 182558.png>)


📌 Sidebar + Navbar Screenshot

![alt text](<Screenshot 2025-11-22 182659-1.png>)

🧠 Challenges Faced

One of the main challenges I faced was ensuring smooth data flow between the frontend and backend while maintaining Basic Authentication on every request. Styling a fixed-layout dark dashboard that matches the reference design also required careful UI adjustments. Handling real-time updates with proper audit logs demanded clean backend logic and state management. Debugging authentication flow and ensuring consistent token handling across pages helped solidify the structure of the app.