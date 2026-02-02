const Footer = () => {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <div className="navbar-logo">TraceX</div>
                        <p>Advanced Real-Time Surveillance & Forensics.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Platform</h4>
                        <ul>
                            <li><a href="#">Tracking</a></li>
                            <li><a href="#">Analysis</a></li>
                            <li><a href="#">Security</a></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Company</h4>
                        <ul>
                            <li><a href="#">About Us</a></li>
                            <li><a href="#">Vision</a></li>
                            <li><a href="#">Contact</a></li>
                        </ul>
                    </div>
                    <div className="footer-newsletter">
                        <h4>Stay Updated</h4>
                        <div className="newsletter-form">
                            <input type="email" placeholder="Email address" />
                            <button>Join</button>
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; 2026 TraceX Technologies. All rights reserved.</p>
                    <div className="footer-socials">
                        {/* Icons could go here */}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
