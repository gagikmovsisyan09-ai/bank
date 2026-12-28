import { Link } from "react-router-dom";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-brand">
                    <Link to="/" className="logo">
                        evoca<span>bank</span>
                    </Link>

                    <p>
                        Ժամանակակից բանկային ծառայություններ
                        մեկ հարթակում։
                    </p>
                </div>

                <div className="footer-links">
                    <h3>Ծառայություններ</h3>
                    <Link to="/cards">Քարտեր</Link>
                    <Link to="/loans">Վարկեր</Link>
                    <Link to="/deposits">Ավանդներ</Link>
                    <Link to="/transfers">Փոխանցումներ</Link>
                </div>

                <div className="footer-links">
                    <h3>Բանկի մասին</h3>
                    <Link to="/about">Մեր մասին</Link>
                    <Link to="/branches">Մասնաճյուղեր</Link>
                    <Link to="/news">Նորություններ</Link>
                    <Link to="/faq">Հաճախ տրվող հարցեր</Link>
                </div>

            </div>

            <div className="footer-bottom">
                © 2026 Evoca Bank Demo Project
            </div>
        </footer>
    );
}