import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Weather from "./components/Weather";
import Students from "./components/Students";
import News from "./components/News";

const App: React.FC = () => {
  return (
    <Router>
      <div>
        <nav>
          <Link to="/weather">Thời tiết</Link> |{" "}
          <Link to="/students">Sinh viên</Link> |{" "}
          <Link to="/news">Tin tức</Link>
        </nav>

        <Routes>
          <Route path="/weather" element={<Weather />} />
          <Route path="/students" element={<Students />} />
          <Route path="/news" element={<News />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;