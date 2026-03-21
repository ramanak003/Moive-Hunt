import{BrowserRouter} from "react-router-dom";
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { ScrollToTop } from "./Components/ScrollToTop.jsx";

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}>
  <ScrollToTop/>
  <App/>
  </BrowserRouter>
);
