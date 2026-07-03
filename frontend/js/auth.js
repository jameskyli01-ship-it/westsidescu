/* Using identical styles to signup.css; you can override later */
.auth-wrapper {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: linear-gradient(135deg, var(--navy), var(--navy-light));
    padding: 1rem;
  }
  .auth-card {
    background: var(--white);
    border-radius: var(--radius);
    padding: 3rem 2rem;
    width: 100%;
    max-width: 440px;
    box-shadow: var(--shadow-md);
    text-align: center;
  }
  .auth-card .logo {
    font-size: 1.8rem;
    font-weight: 800;
    color: var(--navy);
    margin-bottom: 0.25rem;
  }
  .auth-card .logo span {
    color: var(--teal);
  }
  .auth-card h2 {
    margin-top: 1.5rem;
    font-size: 1.5rem;
    color: var(--gray-800);
  }
  .auth-card p {
    color: var(--gray-600);
    margin: 0.5rem 0 2rem;
  }
  .auth-form {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }
  .auth-form input {
    padding: 0.9rem 1rem;
    border: 2px solid var(--gray-200);
    border-radius: var(--radius-sm);
    font-size: 0.95rem;
    transition: border 0.2s;
  }
  .auth-form input:focus {
    outline: none;
    border-color: var(--teal);
  }
  .divider {
    display: flex;
    align-items: center;
    margin: 1.5rem 0;
    color: var(--gray-600);
  }
  .divider::before,
  .divider::after {
    content: "";
    flex: 1;
    height: 1px;
    background: var(--gray-200);
  }
  .divider span {
    margin: 0 1rem;
    font-size: 0.85rem;
  }
  .auth-footer {
    margin-top: 1.5rem;
    font-size: 0.9rem;
    color: var(--gray-600);
  }
  .auth-footer a {
    color: var(--teal);
    font-weight: 600;
  }