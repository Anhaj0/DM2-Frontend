import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const REPORT_URL = 'http://localhost:8080/api/reports/savings-forecast';
const DOWNLOAD_URL = 'http://localhost:8080/api/reports/download/savings-forecast';

function SavingsForecastReport({ goals }) { 
  const [reportData, setReportData] = useState([]);
  const [error, setError] = useState('');

  const fetchReport = () => {
    setError(''); 
    axios.get(REPORT_URL)
      .then(response => {
        const formattedData = response.data.map(item => ({
          ...item,
          cumulativeAmount: Number(item.cumulativeAmount)
        }));
        setReportData(formattedData);
      })
      .catch(error => {
        console.error('Error fetching savings forecast:', error);
        setError('Could not load report data.');
      });
  };

  useEffect(() => {
    fetchReport();
  }, [goals]); 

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
        link.setAttribute('download', 'SavingsForecastData.pdf');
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

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="label">{`Date: ${label}`}</p>
          <p className="intro">{`Total Saved: $${payload[0].value.toFixed(2)}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card">
      {/* --- ADDED REPORT-HEADER DIV --- */}
      <div className="report-header">
        <h2>Savings Forecast Trend</h2>
        {/* --- THIS IS THE NEW BUTTON --- */}
        <button className="btn btn-primary" onClick={handleDownload}>Download PDF</button>
      </div>
      
      {reportData.length < 2 ? (
        <p>Add at least two contributions on different days to see a trend.</p>
      ) : (
        <div className="chart-container">
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart
              data={reportData}
              margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorSavings" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--color-success)" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="contributionDate" stroke="var(--color-text-secondary)" />
              <YAxis 
                stroke="var(--color-text-secondary)" 
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area 
                type="monotone" 
                dataKey="cumulativeAmount" 
                stroke="var(--color-success)" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorSavings)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default SavingsForecastReport;