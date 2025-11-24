import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import CustomThemeProvider from './theme/index.jsx'
import { Provider } from 'react-redux'
import { store } from './app/store.js'
import './index.css'

createRoot(document.getElementById('root')).render(
  <CustomThemeProvider>
    <Provider store={store}>
      <App />
    </Provider>
  </CustomThemeProvider>,
)
