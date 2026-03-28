import React from "react";
import sipSipLogo from "../assets/sipsip-logo.png";
import mockup1 from "../assets/mockup1.png";
import mockup2 from "../assets/mockup2.png";

export default function Capstone() {
    const styles = {
        container: {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            minHeight: "90vh",
            padding: "60px 80px",
            background: "linear-gradient(to right, #020617, #0f172a)",
            color: "#fff",
        },
        contentWrapper: {
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            maxWidth: "1000px",
            marginBottom: "60px",
            gap: "40px",
        },
        content: {
            flex: 1,
            textAlign: "left",
        },
        heading: {
            fontSize: "3rem",
            fontWeight: "bold",
            marginBottom: "20px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            textShadow: "0 0 20px rgba(96,189,85,0.3)",
        },
        accent: {
            color: "#60BD55",
        },
        paragraph: {
            fontSize: "1.2rem",
            lineHeight: "1.7",
            color: "#94a3b8",
            marginBottom: "20px",
        },
        logo: {
            width: "60px",
            height: "60px",
            objectFit: "contain",
        },
        imagesWrapper: {
            flex: "0 0 250px",
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            alignItems: "center",
        },
        image: {
            width: "100%",
            borderRadius: "12px",
            boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
        },
        buttonWrapper: {
            display: "flex",
            justifyContent: "center",
            marginTop: "40px",
        },
        button: {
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
    };

    const handleHover = (e) => {
        e.target.style.backgroundColor = "#4aa944";
        e.target.style.transform = "translateY(-3px)";
        e.target.style.boxShadow = "0 10px 25px rgba(96,189,85,0.6)";
    };

    const handleLeave = (e) => {
        e.target.style.backgroundColor = "#60BD55";
        e.target.style.transform = "translateY(0)";
        e.target.style.boxShadow = "0 5px 15px rgba(96,189,85,0.4)";
    };

    return (
        <div style={styles.container}>
            <div style={styles.contentWrapper}>
                <div style={styles.content}>
                    <h1 style={styles.heading}>
                        Capstone Project:
                        <img src={sipSipLogo} alt="SipSip Logo" style={styles.logo} />
                        <span style={styles.accent}>SipSip</span>
                    </h1>
                    <p style={styles.paragraph}>
                        SipSip is a mobile plant care app designed to help users track watering schedules,
                        monitor plant health, and provide care reminders. This app combines intuitive design
                        with practical features for plant enthusiasts of all levels.
                    </p>
                </div>

                <div style={styles.imagesWrapper}>
                    <img src={mockup1} alt="SipSip Mockup 1" style={styles.image} />
                    <img src={mockup2} alt="SipSip Mockup 2" style={styles.image} />
                </div>
            </div>

            <div style={styles.buttonWrapper}>
                <a
                    href="https://github.com/8bitnesfan/SipSip---Plant-Care-Mobile-App.git"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={styles.button}
                    onMouseEnter={handleHover}
                    onMouseLeave={handleLeave}
                >
                    View on GitHub
                </a>
            </div>
        </div>
    );
}