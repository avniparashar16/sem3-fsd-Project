import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-inner">
                <div>
                    <strong>ReUseBridge</strong> — Community Resource Reuse &amp; Sharing Platform
                    <div style={{ fontSize: "0.8rem", color: "#a9bdd4", marginTop: "2px" }}>
                        FSD Mini Project · ABES Engineering College (CSE-DS)
                    </div>
                </div>
                <div className="footer-links">
                    <Link to="/items">Browse Items</Link>
                    <Link to="/add-item">List an Item</Link>
                    <Link to="/dashboard">Dashboard</Link>
                </div>
            </div>
        </footer>
    );
}
