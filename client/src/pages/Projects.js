import React from "react";

export default function Projects() {
    const styles = {
        container: {
            minHeight: "90vh",
            padding: "60px 80px",
            background: "linear-gradient(to right, #020617, #0f172a)",
            color: "#fff",
        },

        heading: {
            fontSize: "3rem",
            fontWeight: "bold",
            textAlign: "center",
            marginBottom: "40px",
            textShadow: "0 0 15px rgba(96,189,85,0.3)",
        },

        grid: {
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "30px",
        },

        project: {
            padding: "20px",
            borderRadius: "12px",
            border: "2px solid #60BD55",
            transition: "all 0.3s ease",
            textAlign: "center",
            background: "rgba(255,255,255,0.02)",
        },

        projectHover: {
            boxShadow: "0 0 20px #60BD55",
            transform: "translateY(-3px)",
        },

        projectTitle: {
            fontSize: "1.5rem",
            fontWeight: "600",
            marginBottom: "10px",
            color: "#60BD55",
        },

        projectDesc: {
            fontSize: "1rem",
            lineHeight: "1.6",
            color: "#cbd5e1",
            marginBottom: "20px",
        },

        button: {
            padding: "10px 22px",
            fontSize: "0.95rem",
            backgroundColor: "#60BD55",
            color: "#000",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            textDecoration: "none",
            transition: "all 0.3s ease",
            boxShadow: "0 5px 15px rgba(96,189,85,0.4)",
        },

        buttonHover: {
            backgroundColor: "#4aa944",
            transform: "translateY(-2px)",
            boxShadow: "0 10px 25px rgba(96,189,85,0.6)",
        },
    };

    const handleProjectHover = (e) => {
        Object.assign(e.currentTarget.style, styles.projectHover);
    };

    const handleProjectLeave = (e) => {
        Object.assign(e.currentTarget.style, {
            boxShadow: "none",
            transform: "translateY(0)",
        });
    };

    const handleButtonHover = (e) => {
        Object.assign(e.currentTarget.style, styles.buttonHover);
    };

    const handleButtonLeave = (e) => {
        Object.assign(e.currentTarget.style, {
            backgroundColor: "#60BD55",
            transform: "translateY(0)",
            boxShadow: "0 5px 15px rgba(96,189,85,0.4)",
        });
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>My Projects</h1>
            <div style={styles.grid}>
                {/* Capstone Project */}
                <div
                    style={styles.project}
                    onMouseEnter={handleProjectHover}
                    onMouseLeave={handleProjectLeave}
                >
                    <h2 style={styles.projectTitle}>Capstone Project</h2>
                    <p style={styles.projectDesc}>
                        SipSip — A mobile plant care app built with React Native. Manage, track, and care for your plants with ease.
                    </p>
                    <a
                        href="/capstone"
                        style={styles.button}
                        onMouseEnter={handleButtonHover}
                        onMouseLeave={handleButtonLeave}
                    >
                        View Project
                    </a>
                </div>

                {/* Calculator App */}
                <div
                    style={styles.project}
                    onMouseEnter={handleProjectHover}
                    onMouseLeave={handleProjectLeave}
                >
                    <h2 style={styles.projectTitle}>Calculator App</h2>
                    <p style={styles.projectDesc}>
                        A simple calculator app for ios built with Swift to practice basic app functionality and UI design.
                    </p>
                    <a
                        href="https://github.com/8bitnesfan/Calc-app-practice-swift.git"
                        target="_blank"
                        rel="noopener noreferrer"
                        style={styles.button}
                        onMouseEnter={handleButtonHover}
                        onMouseLeave={handleButtonLeave}
                    >
                        View on GitHub
                    </a>
                </div>

                {/* Coming Soon */}
                <div
                    style={styles.project}
                    onMouseEnter={handleProjectHover}
                    onMouseLeave={handleProjectLeave}
                >
                    <h2 style={styles.projectTitle}>Coming Soon</h2>
                    <p style={styles.projectDesc}>
                        More projects are on the way as I continue building and learning new technologies.
                    </p>
                    {/* No button for placeholder */}
                </div>
            </div>
        </div>
    );
}