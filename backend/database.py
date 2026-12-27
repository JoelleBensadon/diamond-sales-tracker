import sqlite3
from pathlib import Path

DB_PATH = Path(__file__).parent / "diamonds.db"


def get_db():
    connection = sqlite3.connect(DB_PATH)
    connection.row_factory = sqlite3.Row
    return connection


def init_db():
    db = get_db()

    db.executescript("""
        CREATE TABLE IF NOT EXISTS diamonds (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            shape TEXT NOT NULL,
            carat REAL NOT NULL,
            color TEXT NOT NULL,
            clarity TEXT NOT NULL,
            cut TEXT NOT NULL,
            price REAL NOT NULL,
            status TEXT NOT NULL DEFAULT 'available'
        );

        CREATE TABLE IF NOT EXISTS sales (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            diamondId INTEGER NOT NULL,
            shape TEXT NOT NULL,
            carat REAL NOT NULL,
            sellingPrice REAL NOT NULL,
            soldBy TEXT NOT NULL,
            date TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS settings (
            key TEXT PRIMARY KEY,
            value TEXT
        );
    """)

    seeded = db.execute(
        "SELECT value FROM settings WHERE key = 'seeded'"
    ).fetchone()

    if not seeded:
        diamonds = [
            ("Round", 2.15, "D", "VVS1", "Excellent", 425),
            ("Oval", 3.20, "E", "VS1", "Excellent", 580),
            ("Emerald", 4.05, "F", "VVS2", "Excellent", 750),
            ("Pear", 1.85, "D", "VS1", "Excellent", 310),
            ("Radiant", 5.10, "E", "VS2", "Excellent", 950),
            ("Cushion", 2.75, "Pink", "VS1", "Very Good", 650),
            ("Marquise", 3.50, "F", "VVS1", "Excellent", 620),
            ("Heart", 2.40, "Blue", "VS1", "Excellent", 550),
            ("Princess", 1.50, "G", "VS2", "Very Good", 225),
            ("Oval", 6.25, "D", "VVS1", "Excellent", 1250),
            ("Round", 3.80, "E", "IF", "Excellent", 890),
            ("Radiant", 4.50, "Yellow", "VS1", "Excellent", 980),
        ]

        db.executemany("""
            INSERT INTO diamonds
            (shape, carat, color, clarity, cut, price)
            VALUES (?, ?, ?, ?, ?, ?)
        """, diamonds)

        db.execute(
            "INSERT INTO settings VALUES ('seeded', 'true')"
        )

    db.commit()
    db.close()