import os
import math
from datetime import datetime, timezone
from datetime import timedelta

from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt
)

from database import get_db, init_db

app = Flask(__name__)
CORS(app)

app.config["JWT_SECRET_KEY"] = os.environ.get(
    "JWT_SECRET_KEY", "diamond-local-development-key"
)

app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=8)
jwt = JWTManager(app)
init_db()

USERS = {
    "admin": {
        "password": "password",
        "name": "Administrator",
        "role": "admin"
    },
    "employee": {
        "password": "password",
        "name": "Employee",
        "role": "employee"
    }
}


def error(message, status=400):
    return jsonify({"message": message}), status


def is_admin():
    return get_jwt().get("role") == "admin"


def validate_diamond(data):
    try:
        values = (
            data["shape"].strip(),
            float(data["carat"]),
            data["color"].strip(),
            data["clarity"].strip(),
            data["cut"].strip(),
            float(data["price"])
        )

        if not all([values[0], values[2], values[3], values[4]]):
            return None

        if not all(math.isfinite(n) and n > 0 for n in [values[1], values[5]]):
            return None

        return values

    except (KeyError, ValueError, TypeError, AttributeError):
        return None


@app.get("/")
def home():
    return jsonify({"message": "DiamondLive API is running"})


@app.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    username = data.get("username")
    password = data.get("password")

    user = USERS.get(username) if isinstance(username, str) else None

    if not user or user["password"] != password:
        return error("Invalid username or password", 401)

    token = create_access_token(
        identity=username,
        additional_claims={
            "role": user["role"],
            "name": user["name"]
        }
    )

    return jsonify({
        "token": token,
        "user": {
            "name": user["name"],
            "role": user["role"]
        }
    })


@app.get("/diamonds")
@jwt_required()
def get_diamonds():
    db = get_db()
    rows = db.execute(
        "SELECT * FROM diamonds ORDER BY id"
    ).fetchall()
    db.close()

    return jsonify([dict(row) for row in rows])


@app.get("/diamonds/<int:diamond_id>")
@jwt_required()
def get_diamond(diamond_id):
    db = get_db()
    row = db.execute(
        "SELECT * FROM diamonds WHERE id = ?",
        (diamond_id,)
    ).fetchone()
    db.close()

    if not row:
        return error("Diamond not found", 404)

    return jsonify(dict(row))


@app.post("/diamonds")
@jwt_required()
def add_diamond():
    if not is_admin():
        return error("Administrator access required", 403)

    values = validate_diamond(request.get_json(silent=True) or {})

    if not values:
        return error("Invalid diamond information")

    db = get_db()

    cursor = db.execute("""
        INSERT INTO diamonds
        (shape, carat, color, clarity, cut, price)
        VALUES (?, ?, ?, ?, ?, ?)
    """, values)

    row = db.execute(
        "SELECT * FROM diamonds WHERE id = ?",
        (cursor.lastrowid,)
    ).fetchone()

    db.commit()
    db.close()

    return jsonify(dict(row)), 201


@app.put("/diamonds/<int:diamond_id>")
@jwt_required()
def update_diamond(diamond_id):
    if not is_admin():
        return error("Administrator access required", 403)

    values = validate_diamond(request.get_json(silent=True) or {})

    if not values:
        return error("Invalid diamond information")

    db = get_db()

    cursor = db.execute("""
        UPDATE diamonds
        SET shape = ?, carat = ?, color = ?,
            clarity = ?, cut = ?, price = ?
        WHERE id = ? AND status = 'available'
    """, (*values, diamond_id))

    if cursor.rowcount == 0:
        db.close()
        return error("Available diamond not found", 404)

    row = db.execute(
        "SELECT * FROM diamonds WHERE id = ?",
        (diamond_id,)
    ).fetchone()

    db.commit()
    db.close()

    return jsonify(dict(row))


@app.delete("/diamonds/<int:diamond_id>")
@jwt_required()
def delete_diamond(diamond_id):
    if not is_admin():
        return error("Administrator access required", 403)

    db = get_db()

    cursor = db.execute("""
        DELETE FROM diamonds
        WHERE id = ? AND status = 'available'
    """, (diamond_id,))

    if cursor.rowcount == 0:
        db.close()
        return error("Available diamond not found", 404)

    db.commit()
    db.close()

    return jsonify({"message": "Diamond deleted successfully"})


@app.get("/sales")
@jwt_required()
def get_sales():
    db = get_db()
    rows = db.execute(
        "SELECT * FROM sales ORDER BY id"
    ).fetchall()
    db.close()

    return jsonify([dict(row) for row in rows])


@app.post("/sales")
@jwt_required()
def record_sale():
    data = request.get_json(silent=True) or {}

    try:
        diamond_id = int(data["diamondId"])
        selling_price = float(data["sellingPrice"])

        if not math.isfinite(selling_price) or selling_price <= 0:
            return error("Selling price must be greater than zero")

    except (KeyError, ValueError, TypeError, OverflowError):
        return error("Invalid sale information")

    db = get_db()
    db.execute("BEGIN IMMEDIATE")

    diamond = db.execute("""
        SELECT * FROM diamonds
        WHERE id = ? AND status = 'available'
    """, (diamond_id,)).fetchone()

    if not diamond:
        db.close()
        return error("Diamond is unavailable", 404)

    cursor = db.execute("""
        INSERT INTO sales
        (diamondId, shape, carat, sellingPrice, soldBy, date)
        VALUES (?, ?, ?, ?, ?, ?)
    """, (
        diamond_id,
        diamond["shape"],
        diamond["carat"],
        selling_price,
        get_jwt()["name"],
        datetime.now(timezone.utc).isoformat()
    ))

    db.execute("""
        UPDATE diamonds SET status = 'sold'
        WHERE id = ?
    """, (diamond_id,))

    sale = db.execute(
        "SELECT * FROM sales WHERE id = ?",
        (cursor.lastrowid,)
    ).fetchone()

    db.commit()
    db.close()

    return jsonify(dict(sale)), 201


if __name__ == "__main__":
    app.run(port=5000, debug=True)