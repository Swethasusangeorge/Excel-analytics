// src/components/charts/ChartDisplay.js
import React, { useState, useEffect } from 'react';
import Plot from 'react-plotly.js';
import './ChartDisplay.css';

const ChartDisplay = ({ data }) => {
  const columns = Object.keys(data[0] || {});
  const [xAxis, setXAxis] = useState(columns[0]);
  const [yAxis, setYAxis] = useState(columns[1] || columns[0]);
  const [chartType, setChartType] = useState('line');

  useEffect(() => {
    setXAxis(columns[0]);
    setYAxis(columns[1] || columns[0]);
  }, [data]);

  const getPlotData = () => {
    switch (chartType) {
      case 'line':
        return [{
          x: data.map(d => d[xAxis]),
          y: data.map(d => d[yAxis]),
          type: 'scatter',
          mode: 'lines+markers',
          marker: { color: '#007bff' },
        }];
      case 'bar':
        return [{
          x: data.map(d => d[xAxis]),
          y: data.map(d => d[yAxis]),
          type: 'bar',
          marker: { color: '#28a745' },
        }];
      case 'scatter':
        return [{
          x: data.map(d => d[xAxis]),
          y: data.map(d => d[yAxis]),
          type: 'scatter',
          mode: 'markers',
          marker: { color: '#dc3545', size: 8 },
        }];
      case 'box':
        return [{
          y: data.map(d => d[yAxis]),
          type: 'box',
          marker: { color: '#ffc107' },
        }];
      case 'bubble':
        return [{
          x: data.map(d => d[xAxis]),
          y: data.map(d => d[yAxis]),
          mode: 'markers',
          type: 'scatter',
          marker: {
            size: data.map(d => parseFloat(d[yAxis]) || 5),
            color: '#6610f2',
            sizemode: 'area',
          },
        }];
      case 'surface':
        return [{
          type: 'surface',
          z: data.map(d => Object.values(d).map(val => parseFloat(val) || 0)),
        }];
      default:
        return [];
    }
  };

  return (
    <div className="chart-display-container">
      <div className="chart-controls">
        <label>
          X-Axis:
          <select value={xAxis} onChange={e => setXAxis(e.target.value)}>
            {columns.map(col => <option key={col} value={col}>{col}</option>)}
          </select>
        </label>
        <label>
          Y-Axis:
          <select value={yAxis} onChange={e => setYAxis(e.target.value)}>
            {columns.map(col => <option key={col} value={col}>{col}</option>)}
          </select>
        </label>
        <label>
          Chart Type:
          <select value={chartType} onChange={e => setChartType(e.target.value)}>
            <option value="line">Line</option>
            <option value="bar">Bar</option>
            <option value="scatter">Scatter</option>
            <option value="box">Box</option>
            <option value="bubble">Bubble</option>
            <option value="surface">3D Surface</option>
          </select>
        </label>
      </div>

      <div className="chart-wrapper">
        <Plot
          data={getPlotData()}
          layout={{
            title: `${chartType.toUpperCase()} Chart`,
            autosize: true,
            margin: { l: 50, r: 30, b: 60, t: 60 },
            paper_bgcolor: '#f8f9fa',
            plot_bgcolor: '#ffffff',
            font: { family: 'Segoe UI', size: 14 },
          }}
          config={{ responsive: true }}
          useResizeHandler
          style={{ width: '100%', height: '100%' }}
        />
      </div>
    </div>
  );
};

export default ChartDisplay;
