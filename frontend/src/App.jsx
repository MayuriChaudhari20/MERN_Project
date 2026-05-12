import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Add from "./components/Add";
import Update from "./components/Update";
import Show from "./components/Show";
import 'bootstrap/dist/css/bootstrap.min.css';
import Register from "./components/Register";
import Login from "./components/Login";

function AppContent() {
  const location = useLocation();



  // Define paths where Navbar should be hidden
  const hideNavbarPaths = ["/", "/register", "/login"];
  const shouldShowNavbar = !hideNavbarPaths.includes(location.pathname);

  

  return (

  
    <>

      {shouldShowNavbar && <Navbar />}

      <Routes>
        <Route path='/' element={<Register />} />
        <Route path='/register' element={<Register />} />
        <Route path='/login' element={<Login />} />
        <Route path='/home' element={<Home />} />
        <Route path='/add' element={<Add />} />
        <Route path='/:id' element={<Show />} />
        <Route path='/update/:id' element={<Update />} />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
