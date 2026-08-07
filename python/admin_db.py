import sqlite3
import os
import json
import argparse

# Resolve database storage path (under data/ folder)
DB_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "data")
DB_PATH = os.path.join(DB_DIR, "travelmind.db")

def init_db():
    """Create the admin_logs table if it doesn't exist."""
    if not os.path.exists(DB_DIR):
        os.makedirs(DB_DIR)
        
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute("""
        CREATE TABLE IF NOT EXISTS admin_logs (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            admin_email TEXT NOT NULL,
            action_type TEXT NOT NULL,
            details TEXT
        )
    """)
    conn.commit()
    conn.close()
    print("SQLite Database initialized successfully.")

def insert_log(admin_email, action_type, details):
    """Insert a new audit record into the SQLite database."""
    conn = sqlite3.connect(DB_PATH)
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO admin_logs (admin_email, action_type, details) VALUES (?, ?, ?)",
        (admin_email, action_type, details)
    )
    conn.commit()
    conn.close()
    print(f"Logged admin action: {action_type}")

def fetch_logs():
    """Fetch all logs from the database and print as JSON."""
    if not os.path.exists(DB_PATH):
        print(json.dumps([]))
        return

    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM admin_logs ORDER BY id DESC LIMIT 100")
    rows = cursor.fetchall()
    conn.close()

    logs = []
    for r in rows:
        logs.append({
            "id": r["id"],
            "timestamp": r["timestamp"],
            "admin_email": r["admin_email"],
            "action_type": r["action_type"],
            "details": r["details"]
        })
    print(json.dumps(logs))

if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Python SQLite Admin DB Helper")
    parser.add_argument("--action", required=True, choices=["init", "insert", "fetch"])
    parser.add_argument("--email", default="")
    parser.add_argument("--action_type", default="")
    parser.add_argument("--details", default="")

    args = parser.parse_args()

    if args.action == "init":
        init_db()
    elif args.action == "insert":
        insert_log(args.email, args.action_type, args.details)
    elif args.action == "fetch":
        fetch_logs()
#
