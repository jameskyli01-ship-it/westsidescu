// Mock statements data
const statements = [
    { period: "March 2025", date: "Mar 31, 2025", id: "stmt-0325" },
    { period: "February 2025", date: "Feb 28, 2025", id: "stmt-0225" },
    { period: "January 2025", date: "Jan 31, 2025", id: "stmt-0125" },
    { period: "December 2024", date: "Dec 31, 2024", id: "stmt-1224" },
    { period: "November 2024", date: "Nov 30, 2024", id: "stmt-1124" },
  ];
  
  const container = document.getElementById('statements-list');
  
  statements.forEach(stmt => {
    const item = document.createElement('div');
    item.className = 'statement-item';
    item.innerHTML = `
      <div>
        <div class="statement-period">${stmt.period}</div>
        <div class="statement-date">Statement date: ${stmt.date}</div>
      </div>
      <button class="download-btn" onclick="alert('In a real app, this would download a PDF statement (mock).')">
        Download PDF
      </button>
    `;
    container.appendChild(item);
  });