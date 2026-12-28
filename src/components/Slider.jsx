import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { slides } from "../data/slides";

export default function Slider() {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => setIndex((index + 1) % slides.length), 5000);
        return () => clearTimeout(timer);
    }, [index]);

    const slide = slides[index];

    return (
        <section className="slider" style={{ background: slide.color }}>
            <h2>{slide.title}</h2>
            <p>{slide.text}</p>
            <Link to={slide.link} className="btn">Իմանալ ավելին</Link>
            <div className="dots">
                {slides.map((s, i) => (
                    <button key={s.title} className={i === index ? "active" : ""} onClick={() => setIndex(i)} />
                ))}
            </div>
        </section>
    );
}