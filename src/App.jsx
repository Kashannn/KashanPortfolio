import Navbar from "./components/Navbar";
import ScrollToTop from "./components/ScrollToTop";
import {BrowserRouter, Routes, Route } from 'react-router-dom';
import Home  from './pages/Home';
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import VideoGallery from "./pages/VideoGallery";
import Footer from "./pages/Footer";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/projects" element={<Projects/>}/>
        <Route path="/project/:id" element={<ProjectDetail/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/videos" element={<VideoGallery/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  )
}

export default App;