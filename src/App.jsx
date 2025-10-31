import { Route, Routes } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home";
import ResumeGeneratorPage from "./pages/ResumeGenerator";
import Header from "./components/Header";
import History from "./pages/History";
import PNF from "./pages/PNF";
import Form from "./pages/Form";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/resumeGenerator" element={<ResumeGeneratorPage />} />
        <Route path="/history" element={<History />} />
        
        <Route path="/form" element={<Form/>} />

{/* path = * is used to provide page not found */}
        <Route path="*" element={<PNF />} />
      </Routes>
    </>
  );
}

export default App;
