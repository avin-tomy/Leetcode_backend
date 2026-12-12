import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { Provider } from "react-redux"
import store from "./store/store"
import { setUnauthorizedHandler } from "./utils/axios"
import { sessionExpired } from "./authSlice"

setUnauthorizedHandler(() => {
  if (store.getState().auth.isAuthenticated) {
    store.dispatch(sessionExpired());
  }
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
)
