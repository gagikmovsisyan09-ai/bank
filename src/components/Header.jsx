import { Link } from "react-router-dom";

const mainLinks = [
    { title: "Քարտեր", path: "/cards" },
    { title: "Վարկեր", path: "/loans" },
    { title: "Ավանդներ", path: "/deposits" },
    { title: "Մեր մասին", path: "/about" },
    { title: "Նորություններ", path: "/news" }
];

const otherLinks = [
    { title: "Հաշիվներ", path: "/accounts" },
    { title: "Փոխանցումներ", path: "/transfers" },
    { title: "Ֆոնդային շուկա", path: "/stock-market" },
    { title: "Թվային ծառայություններ", path: "/digital-services" },
    { title: "Մասնաճյուղեր", path: "/branches" },
    { title: "Սակագներ", path: "/tariffs" },
    { title: "Հարցեր", path: "/faq" }
];

export default function Header() {
    return (
        <header className="header">
            <div className="header-container">

                <Link to="/" className="logo">
                    evoca<span>bank</span>
                </Link>

                <nav className="nav">
                    {mainLinks.map((item) => (
                        <Link key={item.path} to={item.path}>
                            {item.title}
                        </Link>
                    ))}

                    <details className="more-menu">
                        <summary>Այլ բաժիններ</summary>

                        <div className="dropdown">
                            {otherLinks.map((item) => (
                                <Link key={item.path} to={item.path}>
                                    {item.title}
                                </Link>
                            ))}
                        </div>
                    </details>
                </nav>

                <button className="header-button">
                    EvocaTOUCH
                </button>

            </div>
        </header>
    );
}