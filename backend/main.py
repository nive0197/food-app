from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import json

# Internal Imports
import models
import auth
from database import engine, SessionLocal  # Import directly from database.py

# Create tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# 1. CORS Configuration
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000", # Common alternative
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. Database Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

# 3. Pydantic Schemas
class UserCreate(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    email: str
    role: str

class OrderCreate(BaseModel):
    restaurant_id: int
    items: list
    total: float

class RestaurantCreate(BaseModel):
    name: str
    description: str
    image_url: str | None = None

class MenuItemCreate(BaseModel):
    name: str
    description: str
    price: float
    category: str
    image_url: str | None = None

# 4. Auth Logic
async def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    email = auth.verify_token(token)
    if not email:
        raise HTTPException(status_code=401, detail="Invalid token")
    user = db.query(models.User).filter(models.User.email == email).first()
    if user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return user

# --- ROUTES ---

@app.get("/")
def root():
    return {"message": "Welcome to QuickBites API. Visit /docs for API docs."}

@app.post("/register", response_model=UserResponse)
def register(user: UserCreate, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = auth.get_password_hash(user.password)
    new_user = models.User(email=user.email, hashed_password=hashed_password)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/token")
def login(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.email == form_data.username).first()
    if not user or not auth.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(status_code=401, detail="Incorrect email or password")
    
    access_token = auth.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/restaurants")
def get_restaurants(db: Session = Depends(get_db)):
    return db.query(models.Restaurant).all()

@app.get("/restaurants/{restaurant_id}/menu")
def get_menu(restaurant_id: int, db: Session = Depends(get_db)):
    return db.query(models.MenuItem).filter(models.MenuItem.restaurant_id == restaurant_id).all()

@app.post("/orders")
def create_order(order: OrderCreate, current_user: models.User = Depends(get_current_user), db: Session = Depends(get_db)):
    order_data = models.Order(
        user_id=current_user.id,
        restaurant_id=order.restaurant_id,
        items=json.dumps(order.items),
        total=order.total
    )
    db.add(order_data)
    db.commit()
    db.refresh(order_data)
    return order_data

    # --- ADMIN ROUTES ---

# 1. Route to add a new Restaurant
@app.post("/admin/restaurants", response_model=RestaurantCreate)
def add_restaurant(restaurant: RestaurantCreate, db: Session = Depends(get_db)):
    new_res = models.Restaurant(
        name=restaurant.name, 
        description=restaurant.description, 
        image_url=restaurant.image_url
    )
    db.add(new_res)
    db.commit()
    db.refresh(new_res)
    return new_res

# 2. Route to add a Menu Item to a specific Restaurant
@app.post("/admin/restaurants/{restaurant_id}/items")
def add_menu_item(restaurant_id: int, item: MenuItemCreate, db: Session = Depends(get_db)):
    # Check if an item with the same name already exists in this restaurant
    existing_item = db.query(models.MenuItem).filter(
        models.MenuItem.restaurant_id == restaurant_id,
        models.MenuItem.name == item.name
    ).first()
    
    if existing_item:
        raise HTTPException(status_code=400, detail="This item already exists in the menu")
    
    new_item = models.MenuItem(
        name=item.name,
        description=item.description,
        price=item.price,
        category=item.category,
        image_url=item.image_url,
        restaurant_id=restaurant_id
    )
    db.add(new_item)
    db.commit()
    db.refresh(new_item)
    return new_item

@app.delete("/admin/items/{item_id}")
def delete_item(item_id: int, db: Session = Depends(get_db)):
    db_item = db.query(models.MenuItem).filter(models.MenuItem.id == item_id).first()
    if not db_item:
        raise HTTPException(status_code=404, detail="Item not found")
    db.delete(db_item)
    db.commit()
    return {"message": "Item deleted successfully"}