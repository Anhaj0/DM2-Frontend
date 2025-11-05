import React from 'react';
import { motion } from 'framer-motion';
import axios from 'axios'; // Import axios

// THIS IS THE NEW DOWNLOAD URL
const DOWNLOAD_URL = 'http://localhost:8080/api/reports/download/savings-progress';

function SavingsProgressReport({ goals }) {

  const getProgress = (current, target) => {
    if (target <= 0) return 0;
    const progress = (current / target) * 100;
    return Math.min(progress, 100); 
  };
  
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
        link.setAttribute('download', 'SavingsProgressReport.pdf');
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

  return (
    <div className="card">
      {/* --- ADDED REPORT-HEADER DIV --- */}
      <div className="report-header">
        <h2>Savings Goal Progress</h2>
        {/* --- THIS IS THE NEW BUTTON --- */}
        <button className="btn btn-primary" onClick={handleDownload}>Download PDF</button>
      </div>
      
      {goals.length === 0 ? (
        <p>No savings goals set yet.</p>
      ) : (
        <table className="report-table">
          <thead>
            <tr>
              <th>Goal</th>
              <th>Progress</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            {goals.map((goal, index) => {
              const progress = getProgress(goal.currentAmount, goal.targetAmount);
              return (
                <tr key={index}>
                  <td>{goal.name}</td>
                  <td>
                    <div className="table-progress-bar-container">
                      <motion.div
                        className="progress-bar"
                        style={{ backgroundColor: 'var(--color-success)' }}
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5, delay: 0.1 * index }}
                      />
                      <span>{progress.toFixed(0)}%</span>
                    </div>
                  </td>
                  <td style={{ textAlign: 'right', color: 'var(--color-text-secondary)', fontSize: '0.9em' }}>
                    ${goal.currentAmount.toFixed(2)} / ${goal.targetAmount.toFixed(2)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default SavingsProgressReport;