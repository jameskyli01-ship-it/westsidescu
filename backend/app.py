from flask import Flask, redirect, url_for, session, jsonify, render_template, request
from authlib.integrations.flask_client import OAuth
from werkzeug.security import generate_password_hash, check_password_hash
from models import db, User, Account, Transaction
import os, random, string

app = Flask(__name__,
            static_folder='../frontend',
            static_url_path='',
            template_folder='../frontend')

app.secret_key = os.urandom(24)

# ---------- Database config ----------
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///westsidescu.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db.init_app(app)

app.config['GOOGLE_CLIENT_ID'] = os.environ.get('GOOGLE_CLIENT_ID')
app.config['GOOGLE_CLIENT_SECRET'] = os.environ.get('GOOGLE_CLIENT_SECRET')

oauth = OAuth(app)
google = oauth.register(
    name='google',
    client_id=app.config['GOOGLE_CLIENT_ID'],
    client_secret=app.config['GOOGLE_CLIENT_SECRET'],
    access_token_url='https://accounts.google.com/o/oauth2/token',
    authorize_url='https://accounts.google.com/o/oauth2/auth',
    api_base_url='https://www.googleapis.com/oauth2/v1/',
    client_kwargs={'scope': 'openid email profile https://www.googleapis.com/auth/user.phonenumbers.read'},
)

# ---------- Helpers ----------
def login_required(f):
    from functools import wraps
    @wraps(f)
    def decorated(*args, **kwargs):
        if 'user_id' not in session:
            return redirect(url_for('login_page'))
        return f(*args, **kwargs)
    return decorated

def generate_account_number():
    return '****' + ''.join(random.choices(string.digits, k=4))

def seed_account(account):
    """Add initial balance and demo transactions."""
    account.balance = 580789000.00
    transactions = [
        ("2025-03-15", "Salary Deposit", 15000000.00, "credit"),
        ("2025-03-14", "Transfer to Savings", 5000000.00, "debit"),
        ("2025-03-12", "Amazon Purchase", 25999.00, "debit"),
        ("2025-03-10", "Dividend Payment", 820000.00, "credit"),
        ("2025-03-08", "Mortgage Payment", 3200000.00, "debit"),
        ("2025-03-05", "Consulting Fee", 2100000.00, "credit"),
    ]
    for date, desc, amt, ttype in transactions:
        db.session.add(Transaction(
            account_id=account.id,
            date=date,
            description=desc,
            amount=amt,
            type=ttype
        ))
    db.session.commit()

# ---------- Create tables ----------
with app.app_context():
    db.create_all()

# ---------- Routes ----------
@app.route('/')
def index():
    if 'user_id' in session:
        return redirect(url_for('dashboard_page'))
    return render_template('landing.html')

@app.route('/login')
def login_page():
    return render_template('login.html')

@app.route('/signup')
def signup_page():
    return render_template('signup.html')

@app.route('/login/google')
def google_login():
    redirect_uri = url_for('authorize', _external=True)
    return google.authorize_redirect(redirect_uri)

@app.route('/login/callback')
def authorize():
    token = google.authorize_access_token()
    resp = google.get('userinfo')
    user_info = resp.json()

    google_id = user_info['id']
    email = user_info['email']
    name = user_info.get('name', 'Member')
    phone = user_info.get('phone', 'Not provided')

    # Find or create user
    user = User.query.filter_by(google_id=google_id).first()
    if not user:
        user = User(
            google_id=google_id,
            email=email,
            name=name,
            phone=phone
        )
        db.session.add(user)
        db.session.commit()

        # Create bank account for new user
        account = Account(
            user_id=user.id,
            account_number=generate_account_number(),
        )
        db.session.add(account)
        db.session.commit()
        seed_account(account)
    else:
        # Update info on each login
        user.name = name
        user.email = email
        user.phone = phone
        db.session.commit()

    session['user_id'] = user.id
    return redirect(url_for('dashboard_page'))

@app.route('/dashboard')
@login_required
def dashboard_page():
    user = User.query.get(session['user_id'])
    return render_template('dashboard.html', user=user)

@app.route('/statements')
@login_required
def statements_page():
    user = User.query.get(session['user_id'])
    return render_template('statements.html', user=user)

@app.route('/settings')
@login_required
def settings_page():
    user = User.query.get(session['user_id'])
    return render_template('settings.html', user=user)

@app.route('/profile')
@login_required
def profile_page():
    user = User.query.get(session['user_id'])
    account = Account.query.filter_by(user_id=user.id).first()
    return render_template('profile.html', user=user, account=account)

@app.route('/api/dashboard')
@login_required
def dashboard_api():
    user = User.query.get(session['user_id'])
    account = Account.query.filter_by(user_id=user.id).first()
    transactions = Transaction.query.filter_by(account_id=account.id).order_by(Transaction.date.desc()).all()
    return jsonify({
        "user": {
            "email": user.email,
            "name": user.name
        },
        "balance": account.balance,
        "transactions": [
            {
                "date": t.date,
                "description": t.description,
                "amount": t.amount,
                "type": t.type
            } for t in transactions
        ]
    })

@app.route('/logout')
def logout():
    session.pop('user_id', None)
    return redirect(url_for('index'))

from werkzeug.security import generate_password_hash, check_password_hash

# ---------- Email/password Sign Up ----------
@app.route('/signup/email', methods=['POST'])
def signup_email():
    name = request.form.get('name', 'Member').strip()
    email = request.form.get('email', '').strip()
    password = request.form.get('password', '')
    confirm_password = request.form.get('confirm_password', '')
    terms = request.form.get('terms')  # will be 'on' if checked, else None

    # --- Validation ---
    errors = []
    if not email or not password:
        errors.append("Email and password are required.")
    if password != confirm_password:
        errors.append("Passwords do not match.")
    if not terms:
        errors.append("You must agree to the Terms & Conditions.")

    if errors:
        # Redirect back with the first error (for simplicity)
        return redirect(url_for('signup_page', error=errors[0]))

    # Check if user exists
    if User.query.filter_by(email=email).first():
        return redirect(url_for('signup_page', error="Email already registered. Please log in."))

    # Create user
    user = User(
        email=email,
        name=name,
        google_id=None
    )
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    # Create bank account
    account = Account(
        user_id=user.id,
        account_number=generate_account_number(),
    )
    db.session.add(account)
    db.session.commit()
    seed_account(account)

    session['user_id'] = user.id
    return redirect(url_for('dashboard_page'))
# ---------- Email/password Login ----------
@app.route('/login/email', methods=['POST'])
def login_email():
    email = request.form.get('email')
    password = request.form.get('password')

    user = User.query.filter_by(email=email).first()
    if not user or not user.password_hash or not user.check_password(password):
        # Invalid – redirect back to login with error (simplified)
        return redirect(url_for('login_page'))

    session['user_id'] = user.id
    return redirect(url_for('dashboard_page'))

if __name__ == '__main__':
    app.run(debug=True, port=5000)