import { Link } from "react-router-dom";

export default function Header() {
    return (
        <header className="header">
            <Link to="/" className="logo">MyBank</Link>
            <nav>
                <Link to="/cards">Qarter</Link>
                <Link to="/loans">Varker</Link>
                <Link to="/deposits">Avandner</Link>
            </nav>
            <Link to="/login" className="btn">Mutq</Link>
        </header>
    );
}