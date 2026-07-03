const balanceEl = document.getElementById('balance');
const txnBody = document.getElementById('txn-body');

fetch('/api/dashboard')
  .then(res => {
    if (res.redirected) {
      window.location.href = '/login';
      return;
    }
    return res.json();
  })
  .then(data => {
    // Update top bar with real user info
    const userNameSpan = document.querySelector('.user-name');
    if (userNameSpan && data.user) {
      userNameSpan.textContent = data.user.email;
    }

    // Format and show balance
    const formattedBalance = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(data.balance);
    balanceEl.textContent = formattedBalance;

    // Render transactions
    data.transactions.forEach(txn => {
      const row = document.createElement('tr');
      const amountClass = txn.type === 'credit' ? 'credit' : 'debit';
      const sign = txn.type === 'credit' ? '+' : '−';
      const formattedAmt = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(txn.amount);

      row.innerHTML = `
        <td>${txn.date}</td>
        <td>${txn.description}</td>
        <td class="${amountClass}">${sign} ${formattedAmt}</td>
      `;
      txnBody.appendChild(row);
    });
  })
  .catch(err => console.error('Error fetching dashboard:', err));