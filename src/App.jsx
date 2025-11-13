import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProfileList from "./components/ProfileList";
import ProfileForm from "./components/ProfileForm"; 
import "bootstrap-icons/font/bootstrap-icons.css";
import Navbar from "./layout/Navbar";
import HomePage from "./pages/HomePage";

function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/viewProfile" element={<ProfileList />} />
        <Route path="/add" element={<ProfileForm />} />
        <Route path="/edit/:id" element={<ProfileForm />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
