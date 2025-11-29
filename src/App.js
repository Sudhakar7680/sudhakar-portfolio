import React from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";  // ✅ Home is now a separate component
import Footer from "./components/Footer";
// import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
function App() {
  return (
    <>
      <div className="app-container">
        <Navbar />
        <Home />
        <Footer />
      </div>
    </>
  );
}

export default App;
