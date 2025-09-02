// src/App.js
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import * as XLSX from 'xlsx';
import Dropzone from 'react-dropzone';
import axios from 'axios';
import Login from './components/auth/login.js';
import Register from './components/auth/register.js';
import Navbar from './components/auth/navbar.js';
import ChartDisplay from './components/charts/ChartDisplay.js';
import UploadHistory from './components/history/UploadHistory.js';
import './App.css';

function App() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUsername = localStorage.getItem('username');
    if (token && storedUsername) {
      setIsAuthenticated(true);
      setUsername(storedUsername);
    }
  }, []);

  const handleLogin = (username) => {
    setIsAuthenticated(true);
    setUsername(username);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    setIsAuthenticated(false);
    setUsername('');
    setUploadedFile(null);
    setFilteredData(null);
  };

  const handleFileUpload = async (acceptedFiles) => {
    const file = acceptedFiles[0];
    setUploadedFile(file);

    const reader = new FileReader();
    reader.onload = function (e) {
      const data = new Uint8Array(e.target.result);
      const workbook = XLSX.read(data, { type: 'array' });
      const firstSheet = workbook.SheetNames[0];
      const excelData = XLSX.utils.sheet_to_json(workbook.Sheets[firstSheet]);

      const filtered = excelData.filter((item) =>
        !Object.values(item).every((value) => value === null)
      );

      setFilteredData(filtered);
      saveDataToBackend(filtered);
    };
    reader.readAsArrayBuffer(file);
  };

  const saveDataToBackend = async (data) => {
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/saveData', {
        data,
        filename: uploadedFile.name,
      }, {
        headers: { 'Authorization': token }
      });
      console.log('Data saved to MongoDB');
    } catch (error) {
      console.error('Error saving data to MongoDB:', error);
    }
  };

  return (
    <div className="app">
      {isAuthenticated && <Navbar username={username} onLogout={handleLogout} />}
      <Routes>
        {/* Redirect root to dashboard */}
        <Route path="/" element={<Navigate to="/dashboard" />} />

        <Route path="/login" element={
          isAuthenticated ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />
        } />

        <Route path="/register" element={
          isAuthenticated ? <Navigate to="/dashboard" /> : <Register onRegister={() => {}} />
        } />

        <Route path="/upload-history" element={<UploadHistory />} />

        <Route path="/dashboard" element={
          isAuthenticated ? (
            <div className="container">
              <h1 className="title">GET IT VISUALIZED IN A CLICK!!</h1>
              <Dropzone onDrop={handleFileUpload}>
                {({ getRootProps, getInputProps }) => (
                  <div {...getRootProps()} className="dropzone">
                    <input {...getInputProps()} />
                    <p>Click here to upload your file</p>
                    {uploadedFile && <p className="file-info">Uploaded File: {uploadedFile.name}</p>}
                  </div>
                )}
              </Dropzone>
              {filteredData && filteredData.length > 0 && (
                <>
                  <ChartDisplay data={filteredData} />
                </>
              )}
            </div>
          ) : <Navigate to="/login" />
        } />
      </Routes>
    </div>
  );
}

export default App;
