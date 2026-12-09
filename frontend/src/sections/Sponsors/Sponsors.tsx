import "./sponsors.css";

export default function Sponsors() {
  return (
    <section className="sponsors-section" id="sponsors">
      <div className="sponsors-container">

        {/* Section heading */}
        <header className="sponsors-heading">
          <p className="sponsors-eyebrow">
            <span />
            FIESTRON 2026 · OUR PARTNERS
            <span />
          </p>

          <h2>
            THE FORCE BEHIND{" "}
            <span>THE EXPERIENCE</span>
          </h2>

          <p className="sponsors-description">
            Meet the partners powering FIESTRON 2026.
            <br />
            Together, bringing gaming, creativity and innovation to life.
          </p>
        </header>

        {/* Sponsor cards */}
        <div className="sponsors-grid">

          {/* KRAFTON */}
          <article
            className="sponsor-card"
            tabIndex={0}
            aria-label="KRAFTON India Esports"
          >
            <div className="sponsor-logo-wrapper">
              <img
                src="/krafton-spons1.jpg"
                alt="KRAFTON logo"
                className="sponsor-logo"
                loading="lazy"
              />
            </div>

            <span className="sponsor-cover sponsor-cover-top" aria-hidden="true" />
            <span className="sponsor-cover sponsor-cover-bottom" aria-hidden="true" />

            <div className="sponsor-info">
              <span className="sponsor-number">PARTNER // 01</span>

              <h3>KRAFTON INDIA ESPORTS</h3>

              <span className="sponsor-role">
                GAMING & ESPORTS PARTNER
              </span>

              <p>
                Powering India's gaming culture through competitive esports,
                immersive experiences and passionate gaming communities.
                KRAFTON brings the spirit of competition, innovation and
                digital entertainment to the next generation of gamers.
              </p>
            </div>

            <span className="sponsor-corner sponsor-corner-tl" />
            <span className="sponsor-corner sponsor-corner-tr" />
            <span className="sponsor-corner sponsor-corner-bl" />
            <span className="sponsor-corner sponsor-corner-br" />
          </article>

          {/* MONSTER ENERGY */}
          <article
            className="sponsor-card"
            tabIndex={0}
            aria-label="Monster Energy"
          >
            <div className="sponsor-logo-wrapper">
              <img
                src="/monster-spons2.png"
                alt="Monster Energy logo"
                className="sponsor-logo"
                loading="lazy"
              />
            </div>

            <span className="sponsor-cover sponsor-cover-top" aria-hidden="true" />
            <span className="sponsor-cover sponsor-cover-bottom" aria-hidden="true" />

            <div className="sponsor-info">
              <span className="sponsor-number">PARTNER // 02</span>

              <h3>MONSTER ENERGY</h3>

              <span className="sponsor-role">
                ENERGY & LIFESTYLE PARTNER
              </span>

              <p>
                Driven by energy, individuality and the spirit of pushing
                limits. Monster Energy celebrates bold creativity,
                competitive passion and those who dare to go beyond the ordinary.
              </p>
            </div>

            <span className="sponsor-corner sponsor-corner-tl" />
            <span className="sponsor-corner sponsor-corner-tr" />
            <span className="sponsor-corner sponsor-corner-bl" />
            <span className="sponsor-corner sponsor-corner-br" />
          </article>


        </div>

        {/* Closing line */}
        <div className="sponsors-footer">
          <span />
          <p>BUILT TOGETHER · EXPERIENCED TOGETHER</p>
          <span />
        </div>

      </div>
    </section>
  );
}