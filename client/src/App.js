import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Capstone from "./pages/Capstone";


function App() {
    const navBarStyle = {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 40px",
        background: "linear-gradient(90deg, #111, #222)", // subtle gradient
        boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
        borderBottom: "2px solid #60BD55",
        position: "sticky",
        top: 0,
        zIndex: 1000,
        borderRadius: "0 0 10px 10px",
    };

    const logoStyle = {
        fontWeight: "bold",
        fontSize: "1.6rem",
        color: "#60BD55",
        letterSpacing: "1px",
    };

    const navLinksContainer = {
        display: "flex",
        gap: "15px",
        background: "#111",
        padding: "5px 15px",
        borderRadius: "25px",
    };

    const linkStyle = {
        color: "#fff",
        textDecoration: "none",
        padding: "5px 10px",
        borderRadius: "5px",
        transition: "all 0.3s ease",
    };

    const handleHover = (e) => {
        e.target.style.backgroundColor = "#60BD55";
        e.target.style.color = "#111";
        e.target.style.transform = "scale(1.1)";
    };

    const handleLeave = (e) => {
        e.target.style.backgroundColor = "transparent";
        e.target.style.color = "#fff";
        e.target.style.transform = "scale(1)";
    };

    return (
        <Router>
            <nav style={navBarStyle}>
                <div style={logoStyle}>Aidan Repchik</div>
                <div style={navLinksContainer}>
                    <Link to="/" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Home</Link>
                    <Link to="/About" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleLeave}>About</Link>
                    <Link to="/resume" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Resume</Link>
                    <Link to="/projects" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Projects</Link>
                    <Link to="/contact" style={linkStyle} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Contact</Link>
                </div>
            </nav>

            <div style={{ padding: "20px" }}>
                <Routes>
                    <Route path="/capstone" element={<Capstone />} />
                    <Route path="/" element={<Home />} />
                    <Route path="/About" element={<About />} />
                    <Route path="/resume" element={<Resume />} />
                    <Route path="/projects" element={<Projects />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            </div>
        </Router>
    );
}

export default App;