import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// const root = ReactDOM.createRoot(document.getElementById('root'));
// root.render(
//   <React.StrictMode>
//     <Auth0Provider
//     domain="dev-mdz1u27rwwoxf236.us.auth0.com"
//     clientId="FxFIKNj283H1nUaGsVvVVdStq0DqvCga"
//     authorizationParams={{
//       redirect_uri: `${window.location.origin}/edu`
//     }}
//   >
//         <App />
//   </Auth0Provider>

//   </React.StrictMode>
// );

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    
 

        <App />
       
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
