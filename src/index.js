import React from 'react';
import ReactDOM from 'react-dom/client';
import reportWebVitals from './reportWebVitals';
import AuthStatus from './AuthStatus';
import App from './App';
import App1 from "./App1";
import { ThemeProvider } from './ThemeContext';
import { UserProvider } from "./UserContext";

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthStatus />
    <ThemeProvider>
        <App />
    </ThemeProvider>
     <UserProvider>
      <App1 />
    </UserProvider>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
