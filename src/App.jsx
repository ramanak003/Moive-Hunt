import './App.css'
import { Header,Footer } from './Components';
import AllRoutes from './routers/AllRouters';


function App() {
  

  return (
    <>
    <div>
      <Header/>
      <AllRoutes/>
      <Footer/>
    </div>
    </>
  );
}

export default App
