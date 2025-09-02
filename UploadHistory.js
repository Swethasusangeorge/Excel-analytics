import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Clock } from 'lucide-react';

const UploadHistory = () => {
  const [uploads, setUploads] = useState([]);

  useEffect(() => {
    const fetchUploadHistory = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('/api/uploadHistory', {
          headers: { Authorization: token },
        });
        setUploads(response.data);
      } catch (err) {
        console.error('Error fetching upload history:', err);
      }
    };

    fetchUploadHistory();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center text-indigo-600">Upload History</h2>
      {uploads.length === 0 ? (
        <p className="text-gray-500 text-center">No uploads found.</p>
      ) : (
        <ul className="space-y-4">
          {uploads.map((upload, index) => (
            <li key={index} className="flex items-center justify-between bg-white shadow-lg rounded-xl px-4 py-3 border border-gray-200 hover:shadow-xl transition">
              <div className="flex items-center space-x-3">
                <Clock className="text-indigo-500" />
                <div>
                  <p className="text-md font-medium text-gray-800">{upload.filename || 'Unnamed File'}</p>
                  <p className="text-sm text-gray-500">Uploaded: {new Date(upload.uploadedAt).toLocaleString()}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UploadHistory;
