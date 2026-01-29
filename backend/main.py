import sqlite3
import json
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import yfinance as yf

app = FastAPI()

# Database Setup
def init_db():
    conn = sqlite3.connect('void_history.db')
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS history 
                 (id INTEGER PRIMARY KEY AUTOINCREMENT, message TEXT, reply TEXT, details TEXT)''')
    
    # Check if details column exists (migration for existing db)
    try:
        c.execute("SELECT details FROM history LIMIT 1")
    except sqlite3.OperationalError:
        c.execute("ALTER TABLE history ADD COLUMN details TEXT")
        
    conn.commit()
    conn.close()

init_db()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatMessage(BaseModel):
    message: str

@app.post("/chat")
async def chat(data: ChatMessage):
    user_text = data.message.upper().strip()
    stock_data = None
    
    try:
        # Check for special commands or justassume ticker
        stock = yf.Ticker(user_text)
        info = stock.fast_info
        
        last_price = info['last_price']
        prev_close = info['previous_close']
        change = last_price - prev_close
        pct_change = (change / prev_close) * 100
        
        symbol = user_text
        currency = info['currency']
        
        reply = f"Infinite Analysis: {symbol} is at {last_price:.2f} {currency}."
        
        stock_data = json.dumps({
            "symbol": symbol,
            "price": last_price,
            "change": change,
            "pct_change": pct_change,
            "currency": currency,
            "day_high": info['day_high'],
            "day_low": info['day_low']
        })
        
    except Exception as e:
        reply = f"My Six Eyes see no such ticker '{user_text}'. Try AAPL, TSLA, or BTC-USD."
        stock_data = None

    # SAVE TO DATABASE
    conn = sqlite3.connect('void_history.db')
    c = conn.cursor()
    c.execute("INSERT INTO history (message, reply, details) VALUES (?, ?, ?)", 
              (data.message, reply, stock_data))
    conn.commit()
    conn.close()

    return {"reply": reply, "details": stock_data}

@app.get("/history")
async def get_history():
    conn = sqlite3.connect('void_history.db')
    c = conn.cursor()
    c.execute("SELECT message, reply, details FROM history ORDER BY id DESC LIMIT 20")
    rows = c.fetchall()
    conn.close()
    # history is reversed in frontend usually, but let's send in order
    return [{"message": r[0], "reply": r[1], "details": r[2]} for r in rows]

@app.post("/clear")
async def clear_history():
    conn = sqlite3.connect('void_history.db')
    c = conn.cursor()
    c.execute("DELETE FROM history")
    conn.commit()
    conn.close()
    return {"status": "Void cleansed"}