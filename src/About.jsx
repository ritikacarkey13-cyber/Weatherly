export default function About() {
  return (
    <div className="about-page">
      <section className="about-hero">
        <div className="about-icon">☁</div>
        <p className="about-label">ABOUT WEATHERLY</p>
 <h1>
          Weather information,
          <span> made simple.</span>
        </h1>
 <p className="about-intro">
          Weatherly is a simple and user-friendly weather application
          designed to help you stay informed about current weather
          conditions in different cities.
        </p>
      </section>
<section className="about-cards">
        <article className="about-card">
          <div className="about-card-icon">🎯</div>
          <h2>Our Purpose</h2>
          <p>
            Our goal is to make weather information easy to access
            and understand, helping users plan their daily activities
            according to weather conditions.
          </p>
        </article>

        <article className="about-card">
          <div className="about-card-icon">🌤️</div>
          <h2>What We Offer</h2>
          <p>
            Weatherly provides current temperature, weather
            conditions, humidity, wind speed, atmospheric pressure,
            visibility, sunrise and sunset information.
          </p>
        </article>

        <article className="about-card">
          <div className="about-card-icon">⚙️</div>
          <h2>How It Works</h2>
          <p>
            Weatherly uses the OpenWeatherMap API to retrieve
            real-time weather data based on the selected city.
            It processes the response and displays the information
            in an organized dashboard.
          </p>
        </article>
      </section>

      <section className="about-footer">
        <h2>Stay informed. Stay prepared.</h2>
        <p>
          Weatherly — Your weather, at a glance.
        </p>
      </section>
    </div>
  );
}
