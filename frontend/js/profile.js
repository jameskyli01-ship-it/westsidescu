// Mock user profile data
const profile = {
    fullName: "John Doe",
    initials: "JD",
    memberSince: "March 2020",
    accountNumber: "**** **** **** 4521",
    routingNumber: "021000021",
    accountType: "WestSide Premium Checking",
    phone: "+1 (555) 123-4567",
    email: "john.doe@gmail.com",
    address: "4521 West Side Ave, Suite 100, New York, NY 10018"
  };
  
  // Populate account details card
  const detailsContainer = document.getElementById('account-details');
  const accountFields = [
    { label: "Account Number", value: profile.accountNumber },
    { label: "Routing Number", value: profile.routingNumber },
    { label: "Account Type", value: profile.accountType }
  ];
  
  accountFields.forEach(field => {
    const row = document.createElement('div');
    row.className = 'detail-row';
    row.innerHTML = `
      <span class="detail-label">${field.label}</span>
      <span class="detail-value">${field.value}</span>
    `;
    detailsContainer.appendChild(row);
  });
  
  // Populate contact info card
  const contactContainer = document.getElementById('contact-info');
  const contactFields = [
    { label: "Phone", value: profile.phone },
    { label: "Email", value: profile.email },
    { label: "Address", value: profile.address }
  ];
  
  contactFields.forEach(field => {
    const row = document.createElement('div');
    row.className = 'detail-row';
    row.innerHTML = `
      <span class="detail-label">${field.label}</span>
      <span class="detail-value">${field.value}</span>
    `;
    contactContainer.appendChild(row);
  });