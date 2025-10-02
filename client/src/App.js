import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Welcom from './page/WelcomPage'
import MessagePage from './page/MessagePage';

function App() {

  return (
    
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Welcom />} />
          <Route path="/messages" element={<MessagePage  />} />
        </Routes>
      </Router>

    </div>
  );
}

export default App;
