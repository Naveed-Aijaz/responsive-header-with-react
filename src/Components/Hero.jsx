import "./Hero.scss";

function Hero() {
    return (
        <section className="hero">


            <div className="hero-content">
                <h1>Build Modern React Websites 🚀</h1>
                <p>
                    Clean UI, responsive design, and professional components for your next project.
                </p>

                <div className="buttons">
                    <button className="primary">Get Started</button>
                    <button className="secondary">Learn More</button>
                </div>


                <div className="cards">
                    <div className="card">
                        ⚡ Fast Performance
                    </div>
                    <div className="card">
                        🎨 Modern UI
                    </div>
                    <div className="card">
                        📱 Fully Responsive
                    </div>
                </div>
            </div>


            <div className="hero-image">
                <img
                    className="img1"
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
                    alt="coding workspace"
                />

                <img
                    className="img2"
                    src="https://images.unsplash.com/photo-1555066931-4365d14bab8c"
                    alt="work"
                />
            </div>

        </section>
    );
}

export default Hero;