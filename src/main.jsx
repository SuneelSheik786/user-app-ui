import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { MsalProvider } from "@azure/msal-react";
import { PublicClientApplication } from "@azure/msal-browser";

const msalInstance = new PublicClientApplication({
  auth: {
    clientId: "your-client-id",
    authority: "https://login.microsoftonline.com/{tenantId}",
    redirectUri: "http://localhost:5173"
  }
});


createRoot(document.getElementById('root')).render(
  //<MsalProvider instance={msalInstance}>
  <StrictMode>
    <App />
  </StrictMode>
  //</MsalProvider>,
)
