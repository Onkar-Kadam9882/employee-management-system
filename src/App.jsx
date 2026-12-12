import {BrowserRouter, Routes, Route} from "react-router-dom"
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar"; 
import Dashboard from "./pages/Dashboard";
import AddEmployee from "./pages/AddEmployee"

import "./App.css";


function App() {
  return (
    <BrowserRouter>
    <div>
      <Navbar/>
      <div className="main-layout">
        <Sidebar/>

      <Routes>
        <Route path="/" element = {<Dashboard/>} />
        <Route path="/add-employee" element = {<AddEmployee/>} />
      </Routes>
        
      </div>
      
    </div>
    </BrowserRouter>
  );
}

export default App;
