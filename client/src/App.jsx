import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "./components/Navbar.jsx";
import Homepage from "./pages/Homepage.jsx";
import PollPage from "./pages/PollPage.jsx";
import CreatePage from "./pages/CreatePage.jsx";
import Footer from "./components/Footer.jsx";
import "./styles/Index.css";

function App() {
  return (
    <Router>
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/poll/:id" element={<PollPage />} />
          <Route path="/create" element={<CreatePage />} />
        </Routes>
      </main>

       <ToastContainer
        position="top-right"
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        draggable
        theme="colored"
        toastStyle={{
    marginTop: "70px",
  }}
      />
      <Footer />
    </Router>
    
  );
}

export default App;
