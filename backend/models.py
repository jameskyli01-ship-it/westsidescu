from flask_sqlalchemy import SQLAlchemy
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash

db = SQLAlchemy()

class User(db.Model):
    __tablename__ = 'users'
    id = db.Column(db.Integer, primary_key=True)
    google_id = db.Column(db.String(255), unique=True, nullable=True)   # nullable for email sign-up
    email = db.Column(db.String(255), unique=True, nullable=False)
    name = db.Column(db.String(255))
    phone = db.Column(db.String(50))
    password_hash = db.Column(db.String(255), nullable=True)            # only for email/password users
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    account = db.relationship('Account', backref='user', uselist=False)

    def set_password(self, password):
        self.password_hash = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password_hash, password)

class Account(db.Model):
    __tablename__ = 'accounts'
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), unique=True)
    account_number = db.Column(db.String(20), unique=True, nullable=False)
    routing_number = db.Column(db.String(20), nullable=False, default='021000021')
    account_type = db.Column(db.String(50), default='WestSide Premium Checking')
    balance = db.Column(db.Float, default=0.0)

    transactions = db.relationship('Transaction', backref='account', lazy=True)

class Transaction(db.Model):
    __tablename__ = 'transactions'
    id = db.Column(db.Integer, primary_key=True)
    account_id = db.Column(db.Integer, db.ForeignKey('accounts.id'))
    date = db.Column(db.String(20))
    description = db.Column(db.String(200))
    amount = db.Column(db.Float)
    type = db.Column(db.String(10))  # 'credit' or 'debit'