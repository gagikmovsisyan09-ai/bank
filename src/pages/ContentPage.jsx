export default function ContentPage({ title, description }) {
    return (
        <section className="content-page">
            <div className="page-container">
                <p className="eyebrow">EVOCABANK</p>
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
        </section>
    );
}