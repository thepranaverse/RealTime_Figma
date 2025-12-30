import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home/Home.jsx";
import Auth from "./components/Auth.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import WhiteboardCanvas from "./components/WhiteboardCanvas.jsx";
import AuthContextProvider from "./contexts/authStore.jsx";
import BoardLobby from "./components/BoardLobby.jsx";

const AppContent = () => {
  const location = useLocation();
  const showNavbar = location.pathname !== "/";

  return (
    <>
      {showNavbar && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/lobby" element={<BoardLobby />} />
        <Route path="/board/:boardId" element={<WhiteboardCanvas />} />
      </Routes>
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <AuthContextProvider>
        <AppContent />
      </AuthContextProvider>
    </BrowserRouter>
  );
};

export default App;
