import React from "react";
import profilePic from "../assets/mypicture.jpg"; // your image file

export default function Home() {
    const styles = {
        container: {
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: "90vh",
            padding: "60px 80px",
            background: "linear-gradient(to right, #020617, #0f172a)",
            color: "#fff",
        },

        left: {
            maxWidth: "600px",
        },

        heading: {
            fontSize: "3.5rem",
            fontWeight: "bold",
            marginBottom: "20px",
            textShadow: "0 0 20px rgba(96,189,85,0.3)",
        },

        accent: {
            color: "#60BD55",
        },

        subheading: {
            fontSize: "1.4rem",
            color: "#cbd5e1",
            marginBottom: "20px",
        },

        paragraph: {
            fontSize: "1.1rem",
            lineHeight: "1.7",
            color: "#94a3b8",
            marginBottom: "30px",
        },

        buttonGroup: {
            marginTop: "30px",
            display: "flex",
            gap: "15px",
            flexWrap: "wrap",
        },

        primaryButton: {
            padding: "14px 28px",
            fontSize: "1rem",
            backgroundColor: "#60BD55",
            color: "#000",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            textDecoration: "none",
            transition: "all 0.3s ease",
            boxShadow: "0 5px 15px rgba(96,189,85,0.4)",
        },

        secondaryButton: {
            padding: "14px 28px",
            fontSize: "1rem",
            backgroundColor: "transparent",
            color: "#60BD55",
            border: "2px solid #60BD55",
            borderRadius: "6px",
            cursor: "pointer",
            textDecoration: "none",
            transition: "all 0.3s ease",
        },

        right: {
            flex: "1",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
        },

        image: {
            width: "320px",
            height: "auto",          // auto height keeps aspect ratio
            objectFit: "contain",    // full image fits without cropping
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.5)",
        },
    };

    // Hover handlers
    const handlePrimaryHover = (e) => {
        e.target.style.backgroundColor = "#4aa944";
        e.target.style.transform = "translateY(-3px)";
        e.target.style.boxShadow = "0 10px 25px rgba(96,189,85,0.6)";
    };

    const handlePrimaryLeave = (e) => {
        e.target.style.backgroundColor = "#60BD55";
        e.target.style.transform = "translateY(0)";
        e.target.style.boxShadow = "0 5px 15px rgba(96,189,85,0.4)";
    };

    const handleSecondaryHover = (e) => {
        e.target.style.backgroundColor = "#60BD55";
        e.target.style.color = "#000";
        e.target.style.transform = "translateY(-3px)";
    };

    const handleSecondaryLeave = (e) => {
        e.target.style.backgroundColor = "transparent";
        e.target.style.color = "#60BD55";
        e.target.style.transform = "translateY(0)";
    };

    return (
        <div style={styles.container}>
            {/* LEFT SIDE */}
            <div style={styles.left}>
                <h1 style={styles.heading}>
                    Hi, I’m <span style={styles.accent}>Aidan</span>
                </h1>

                <h2 style={styles.subheading}>
                    Software Developer & Problem Solver
                </h2>

                <p style={styles.paragraph}>
                    I build modern web applications and solve complex technical problems.
                    Explore my projects, resume, and capstone work to see what I’ve been building.
                </p>

                <div style={styles.buttonGroup}>
                    <a
                        href="/contact"
                        style={styles.primaryButton}
                        onMouseEnter={handlePrimaryHover}
                        onMouseLeave={handlePrimaryLeave}
                    >
                        Get In Touch
                    </a>

                    <a
                        href="/projects"
                        style={styles.secondaryButton}
                        onMouseEnter={handleSecondaryHover}
                        onMouseLeave={handleSecondaryLeave}
                    >
                        View Projects
                    </a>
                </div>
            </div>


            <div style={styles.right}>
                <img src={profilePic} alt="Aidan" style={styles.image} />
            </div>
        </div>
    );
}