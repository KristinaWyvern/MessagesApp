import React from 'react';
import { useNavigate } from "react-router-dom";

export default function WelcomPage(props) {
    const navigate = useNavigate();
  return (
    
      <header className="App-header">
        <p>
          Добро пожаловать!
        <br/>
          Рада приветсвовать вас в этом приложении для отправки сообщений.
        </p>
        <button  className="buttom" onClick={() => navigate("/messages")}>Далее</button>
               
      </header>

  );
}


