import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import { UserContextProvider } from './context/mainContext.jsx';
import {BrowserRouter} from 'react-router-dom'
import { Toaster } from 'react-hot-toast';
import {ApolloProvider} from '@apollo/client'
import { apolloClient } from './utils/graphql/apolloServer.js';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <UserContextProvider>
      <BrowserRouter>
      <ApolloProvider client={apolloClient}>
        <App />
      </ApolloProvider>
        <div className="App">
         <Toaster
        position="top-right"
        reverseOrder={false}
      />
    </div>
      </BrowserRouter>
    </UserContextProvider>
  </StrictMode>,
)
