import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Motorcycles from "./pages/Motorcycles";
import Accessories from "./pages/Accessories";
import { AuthProvider } from "./context/AuthContext";

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/motorcycles" element={<Motorcycles />} />
        <Route path="/accessories" element={<Accessories />} />
      </Routes>
      <Footer />
    </AuthProvider>
  );
}

export default App;
