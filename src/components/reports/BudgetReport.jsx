import React, { useState, useEffect } from 'react';
import axios from 'axios';

const REPORT_URL = 'http://localhost:8080/api/reports/budget-adherence';
const DOWNLOAD_URL = 'http://localhost:8080/api/reports/download/budget-adherence';

function BudgetReport({ expenses, budgets }) { 
  const [reportData, setReportData] = useState([]);
  const [error, setError] = useState('');

  const fetchReport = () => {
    axios.get(REPORT_URL)
      .then(response => setReportData(response.data))
      .catch(error => {
        console.error('Error fetching budget report:', error);
        setError('Could not load report data.');
      });
  };

  useEffect(() => {
    fetchReport();
  }, [expenses, budgets]); 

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
        link.setAttribute('download', 'BudgetAdherenceReport.pdf');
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
        <h2>Budget Adherence (Current Month)</h2>
        {/* --- THIS IS THE NEW BUTTON --- */}
        <button className="btn btn-primary" onClick={handleDownload}>Download PDF</button>
      </div>
      
      {reportData.length === 0 ? (
        <p>No budgets set for this month.</p>
      ) : (
        <table className="report-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Spent</th>
              <th>Limit</th>
              <th>Remaining</th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((row, index) => (
              <tr key={index}>
                <td>{row.categoryName}</td>
                <td>${row.totalSpent.toFixed(2)}</td>
                <td>${row.amountLimit.toFixed(2)}</td>
                <td style={{ color: row.remainingAmount < 0 ? 'var(--color-danger)' : 'var(--color-success)' }}>
                  ${row.remainingAmount.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default BudgetReport;