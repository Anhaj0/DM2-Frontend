import React, { useState, useEffect } from 'react';
import axios from 'axios';

const REPORT_URL = 'http://localhost:8080/api/reports/monthly-spending';
const DOWNLOAD_URL = 'http://localhost:8080/api/reports/download/monthly-spending';

// Helper to convert month number (1-12) to name
const getMonthName = (monthNumber) => {
  const date = new Date();
  date.setMonth(monthNumber - 1);
  return date.toLocaleString('default', { month: 'long' });
};

function MonthlyReport({ expenses }) { 
  const [reportData, setReportData] = useState([]);
  const [error, setError] = useState('');

  const fetchReport = () => {
    axios.get(REPORT_URL)
      .then(response => setReportData(response.data))
      .catch(error => {
        console.error('Error fetching monthly report:', error);
        setError('Could not load report data.');
      });
  };

  useEffect(() => {
    fetchReport();
  }, [expenses]); 

  // --- THIS IS THE NEW DOWNLOAD FUNCTION ---
  const handleDownload = () => {
    axios.get(DOWNLOAD_URL, {
        responseType: 'blob', // Expect a file
    })
    .then(response => {
        const blob = new Blob([response.data], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'MonthlySpendingReport.pdf');
        document.body.appendChild(link);
        link.click();
        link.parentNode.removeChild(link);
        window.URL.revokeObjectURL(url);
    })
    .catch(error => {
        console.error('Error downloading PDF:', error);
        alert('Could not download PDF report.');
    });
  };

  if (error) {
    return <div className="card"><h3 style={{color: 'var(--color-danger)'}}>Error loading report</h3></div>;
  }

  return (
    <div className="card">
      {/* --- ADDED REPORT-HEADER DIV --- */}
      <div className="report-header">
        <h2>Monthly Spending</h2>
        {/* --- THIS IS THE NEW BUTTON --- */}
        <button className="btn btn-primary" onClick={handleDownload}>Download PDF</button>
      </div>
      
      {reportData.length === 0 ? (
        <p>No spending data available yet.</p>
      ) : (
        <table className="report-table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Total Amount</th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((row, index) => (
              <tr key={index}>
                <td>{getMonthName(row.month)} {row.year}</td>
                <td>${row.totalAmount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default MonthlyReport;