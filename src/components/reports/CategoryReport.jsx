import React, { useState, useEffect } from 'react';
import axios from 'axios';

const REPORT_URL = 'http://localhost:8080/api/reports/category-spending';
const DOWNLOAD_URL = 'http://localhost:8080/api/reports/download/category-spending';

function CategoryReport({ expenses }) { 
  const [reportData, setReportData] = useState([]);
  const [error, setError] = useState('');

  const fetchReport = () => {
    axios.get(REPORT_URL)
      .then(response => setReportData(response.data))
      .catch(error => {
        console.error('Error fetching category report:', error);
        setError('Could not load report data.');
      });
  };

  useEffect(() => {
    fetchReport();
  }, [expenses]); 

  // --- THIS IS THE NEW DOWNLOAD FUNCTION ---
  const handleDownload = () => {
    axios.get(DOWNLOAD_URL, {
        responseType: 'blob', // Tell axios to expect a file
    })
    .then(response => {
        // Create a new "blob" (file) from the PDF data
        const blob = new Blob([response.data], { type: 'application/pdf' });
        
        // Create a temporary URL for the blob
        const url = window.URL.createObjectURL(blob);
        
        // Create a temporary link element to trigger the download
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'CategorySpendingReport.pdf');
        
        // Click the link to start the download
        document.body.appendChild(link);
        link.click();
        
        // Clean up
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
      <div className="report-header">
        <h2>Category-wise Spending</h2>
        {/* --- THIS IS THE NEW BUTTON --- */}
        <button className="btn btn-primary" onClick={handleDownload}>Download PDF</button>
      </div>
      {reportData.length === 0 ? (
        <p>No spending data available yet.</p>
      ) : (
        <table className="report-table">
          <thead>
            <tr>
              <th>Category</th>
              <th>Total Amount</th>
            </tr>
          </thead>
          <tbody>
            {reportData.map((row, index) => (
              <tr key={index}>
                <td>{row.categoryName}</td>
                <td>${row.totalAmount.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default CategoryReport;