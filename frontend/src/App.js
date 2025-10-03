import React from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ZenTalkHomepage from "./components/ZenTalkHomepage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<ZenTalkHomepage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;