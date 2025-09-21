import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login'; 
import ProtectorasDashboard from "./pages/ProtectorasDashboard";
import UserDashboard from "./pages/UserDashboard";  
import Contact from './pages/Contact';


function App() {
  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} /> 
          <Route path="/dashboard-protectora" element={<ProtectorasDashboard />} />
          <Route path="/dashboard" element={<UserDashboard />} />
          <Route path="/contact" element={<Contact/>}/>
        </Routes>

      </div>
    </Router>
  );
}

export default App;
