import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/authContext';

const Dashboard = () => {
    const { user, logout } = useAuth();
  const [currentTime, setCurrentTime] = useState('');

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
    
    // อัพเดทเวลาทุกวินาที
    const timer = setInterval(() => {
      setCurrentTime(dateTime());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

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
        
        <div className="user-info">
          <h3>User Information</h3>
          <p><strong>Username:</strong> {user?.username}</p>
          <p><strong>Email:</strong> {user?.email}</p>
          <p><strong>Role:</strong> {user?.role}</p>
          <p><strong>User ID:</strong> {user?.id}</p>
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

export default Dashboard;