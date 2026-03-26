Create a full-stack project structure for a food delivery app called 'QuickBites'.

Backend: Python FastAPI in a /backend folder.

Frontend: React (Vite) with Tailwind CSS in a /frontend folder.

Database: SQLite using SQLAlchemy ORM.
Generate a requirements.txt for the backend (include fastapi, uvicorn, sqlalchemy, python-jose, passlib) and a package.json for the frontend. Include a README.md explaining how to start both servers."


Create a models.py with SQLAlchemy classes for User (id, email, hashed_password, role), Restaurant, MenuItem, and Order.

Create an auth.py utility to handle JWT token generation and password hashing using bcrypt.

Create FastAPI routes in main.py for POST /register and POST /login.

Add a dependency get_current_user to protect routes.

Ensure the SQLite database foodapp.db initializes on startup."


Create a src/context/AuthContext.jsx to manage user login state and store the JWT in localStorage.

Use Tailwind CSS to create a Navbar with a search bar and a Hero section.

Build a RestaurantCard.jsx component that displays an image, name, rating, and estimated delivery time.

Create Login.jsx and Register.jsx pages that connect to the FastAPI backend endpoints using Axios.

Implement a ProtectedRoute.jsx to wrap the Dashboard."

Backend: Add routes for GET /restaurants, GET /restaurants/{id}/menu, and POST /orders.

Frontend: Create a RestaurantDetail.jsx page where users can see a menu.

Implement a simple CartContext.jsx to handle adding/removing items.

Create a Checkout.jsx page that sends the final order to the backend and saves it in the SQLite orders table."