import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/authContext';

const DashboardApi = () => {
  const { user, logout } = useAuth();
  const [currentTime, setCurrentTime] = useState('');
  const [catImage, setCatImage] = useState('');
  const [loading, setLoading] = useState(false);

  // function สำหรับ format วันเวลา
  const dateTime = () => {
    const days = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัสบดี', 'ศุกร์', 'เสาร์'];
    const months = [
      'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 
      'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม',
      'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ];
    
    const now = new Date();
    const day = days[now.getDay()];
    const dayNum = now.getDate();
    const month = months[now.getMonth()];
    const year = now.getFullYear() + 543;
    const hours = now.getHours().toString().padStart(2, '0');
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    
    return `วัน${day}ที่ ${dayNum} ${month} ${year} เวลา ${hours}:${minutes} น.`;
  };

  useEffect(() => {
    // เซ็ตเวลาครั้งแรก
    setCurrentTime(dateTime());
    

    // โหลดรูปแมวครั้งแรก
    getCatImage();

    
  }, []);

  // Function สำหรับเรียก API รูปแมว
  const getCatImage = () => {
    setLoading(true);
    // เพิ่ม timestamp เพื่อให้ได้รูปใหม่ทุกครั้ง
    const timestamp = new Date().getTime();
    setCatImage(`https://cataas.com/cat?t=${timestamp}`);
    setLoading(false);
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="nav-left">
          <h1>Dashboard</h1>
          <div className="datetime">
            {currentTime}
          </div>
        </div>
        <button onClick={logout} className="logout-btn">
          Logout
        </button>
      </nav>
      
      <div className="dashboard-content">
        <h2>Welcome, {user?.fullName || user?.username}!</h2>
        
        {/* ส่วนแสดงรูปแมว */}
        <div className="cat-section">
          <h3>Random Cat Image</h3>
          <button onClick={getCatImage} className="refresh-btn">
            {loading ? 'Loading...' : 'Get New Cat'}
          </button>
          
          {catImage && (
            <div className="cat-image-container">
              <img 
                src={catImage} 
                alt="Random cat" 
                className="cat-image"
                onLoad={() => setLoading(false)}
                onError={() => {
                  setLoading(false);
                  alert('Failed to load cat image');
                }}
              />
            </div>
          )}
        </div>
        
        {user?.role === 'admin' && (
          <div className="admin-section">
            <h3>Admin Section</h3>
            <p>You have admin privileges!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardApi;