import { createRoot } from 'react-dom/client'
import './index.css'
import FinanceApp from './FinanceApp.tsx'
import { Provider } from 'react-redux'
import { store } from './state/store.ts'
import { BrowserRouter } from "react-router-dom";


createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <BrowserRouter>
      <FinanceApp />
    </BrowserRouter>
  </Provider>,
);
