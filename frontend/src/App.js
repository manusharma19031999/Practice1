import "./App.css";
import Navbar from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import CreateProfile from "./components/CreateProfile";
import AllProfiles from "./components/AllProfiles";
import UpdateProfile from "./components/UpdateProfile";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<CreateProfile />} />
        <Route path="/allProfiles" element={<AllProfiles />} />
        <Route path="/updateProfile" element={<UpdateProfile />} />
      </Routes>
    </>
  );
}

export default App;
