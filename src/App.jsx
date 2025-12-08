import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home/Home";
import Header from "./components/Header/Header";
import Comics from "./pages/Comics/Comics";
import ComicsbyCharacter from "./pages/ComicsbyCharacter/ComicsbyCharacter";
import { useState } from "react";

function App() {
  const [search, setSearch] = useState("");
  return (
    <>
      <Router>
        <Header search={search} setSearch={setSearch} />
        <Routes>
          <Route path="/" element={<Home search={search} />} />
          <Route path="/comics/:characterId" element={<ComicsbyCharacter />} />
          <Route path="/comics" element={<Comics search={search} />} />
        </Routes>
      </Router>
    </>
  );
}

export default App;
