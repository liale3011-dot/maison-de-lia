
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    no: "I",
    title: "The Bridal Edit",
    description:
      "Personal flowers, made to feel like an extension of you.",
    detail: "Bridal Bouquets · Bridesmaids · Boutonnieres · Corsages",
    images: [
      "/images/bouquetpic.jpg",
      "/images/bridal-bouquet-2.jpg",
      "/images/bridal-bouquet-3.jpg",
    ],
  },
  {
    no: "II",
    title: "The Wedding Setting",
    description:
      "Thoughtful floral details that bring warmth and romance to your celebration.",
    detail:
      "Ceremony Flowers · Reception Florals · Centerpieces · Installations",
    images: [
      "/images/vasepic.jpg",
      "/images/wedding-work-2.jpg",
      "/images/wedding-work-3.jpg",
    ],
  },
];

const packages = [
  {
    no: "01",
    title: "First Bloom",
    price: "From $290 CAD",
    description:
      "An intimate floral collection for celebrations where the little details mean everything.",
    includes: [
      "1 bridal bouquet",
      "1 groom boutonniere",
      "Choose one: 3 basic table arrangements or bud vases",
    ],
  },
  {
    no: "02",
    title: "Everlasting Love",
    price: "From $490 CAD",
    description:
      "A coordinated collection of personal flowers and reception details for your special day.",
    includes: [
      "1 bridal bouquet",
      "1 groom boutonniere",
      "Bridesmaid bouquets",
      "Wedding table flowers",
    ],
  },
  {
    no: "03",
    title: "The Enchanted Garden",
    price: "From $990 CAD",
    description:
      "A fuller floral experience, from the flowers you carry to the setting where you say your vows.",
    includes: [
      "1 bridal bouquet",
      "1 groom boutonniere",
      "Bridesmaid bouquets",
      "Wedding table flowers",
      "Ceremony or stage floral arrangements",
      "Coordinated floral styling",
    ],
  },
];

export default function WeddingsPage() {
  return (
    <main className="wedding-editorial">
      {/* HERO */}
      <section className="hero">
        <div className="hero-image">
          <Image
            src="/images/bouquetpic.jpg"
            alt="Wedding florals by Maison de Lia"
            fill
            priority
            sizes="100vw"
          />

          <div className="hero-overlay" />

          <div className="hero-title">
            <p>MAISON DE LIA — WEDDING FLORALS</p>
            <h1>
              A love story,
              <br />
              <em>in full bloom.</em>
            </h1>
            <p className="hero-description">
              Thoughtfully designed florals for the moments
              you will remember forever.
            </p>
            <a href="#welcome-2027">
              DISCOVER OUR WEDDING COLLECTION ↘
            </a>
          </div>

          <span className="hero-index">
            TORONTO · WEDDINGS & EVENTS
          </span>
        </div>
      </section>

      {/* WELCOME 2027 */}
      <section className="welcome-2027" id="welcome-2027">
        <div className="welcome-image">
          <Image
            src="/images/bouquetpic.jpg"
            alt="Wedding bouquet by Maison de Lia"
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
          />
        </div>

        <div className="welcome-copy">
          <p className="eyebrow">A NEW CHAPTER · 2027 WEDDINGS</p>

          <h2>
            For 2027
            <br />
            <em>Brides & Grooms</em>
          </h2>

          <p className="welcome-subtitle">
            Wedding Florals by Maison de Lia
          </p>

          <p className="welcome-lead">
            Your wedding flowers should feel like you — intentional,
            timeless, and beautifully personal.
          </p>

          <p>
            At Maison de Lia, we design wedding florals that tell your
            story through colour, texture, and thoughtful composition.
            From bridal bouquets to ceremony installations and reception
            arrangements, every detail is created with care.
          </p>

          <p>
            Whether you envision something soft and romantic, modern
            and sculptural, or lush and garden-inspired, we would love
            to bring your vision to life.
          </p>

          <p className="welcome-booking">
            We are now welcoming 2027 wedding bookings.
          </p>

          <p className="welcome-signoff">
            Let’s bring your vision to life.
          </p>

          <a href="#packages" className="welcome-button">
            EXPLORE WEDDING PACKAGES <span>↗</span>
          </a>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro">
        <p className="eyebrow">A MORE PERSONAL KIND OF FLORAL DESIGN</p>

        <div className="intro-grid">
          <h2>
            Not simply flowers.
            <br />
            <em>A part of your story.</em>
          </h2>

          <p>
            We believe wedding flowers should feel as meaningful as
            the day itself. Each design begins with your vision and
            comes together through thoughtful details, natural movement,
            and the beauty of the season.
          </p>
        </div>
      </section>

      {/* TWO SERVICES WITH AUTOMATIC SLIDESHOW */}
      <section className="services" id="services">
        <div className="section-top">
          <p className="eyebrow">THE COLLECTION</p>
          <span>01 — 02</span>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.no}>
              <div className="service-photo">
                {service.images.map((src, index) => (
                  <div
                    className={`service-slide slide-${index + 1}`}
                    key={src}
                  >
                    <Image
                      src={src}
                      alt={`${service.title} — image ${index + 1}`}
                      fill
                      sizes="(max-width: 700px) 100vw, 50vw"
                    />
                  </div>
                ))}

                <span className="service-photo-number">
                  {service.no}
                </span>

                <span className="service-photo-arrow">↗</span>
              </div>

              <div className="service-text">
                <p className="eyebrow">MAISON DE LIA FLORAL DESIGN</p>
                <h3>{service.title}</h3>
                <p className="service-description">
                  {service.description}
                </p>
                <p className="service-detail">{service.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* WEDDING PACKAGES */}
      <section className="packages" id="packages">
        <div className="packages-intro">
          <p className="eyebrow">WEDDING FLORAL PACKAGES</p>
          <h2>
            Your day,
            <br />
            <em>your own kind of beautiful.</em>
          </h2>
          <p>
            Three curated collections, each with room to make it your own.
            Consider these a starting point for your wedding vision.
          </p>
        </div>

        <div className="package-list">
          {packages.map((item) => (
            <article className="package-row" key={item.no}>
              <span className="package-no">{item.no}</span>

              <div className="package-main">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>

              <div className="package-includes">
                <p className="eyebrow">THE COLLECTION INCLUDES</p>
                <ul>
                  {item.includes.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="package-action">
                <p>{item.price}</p>
                <Link href={`/collections/weddings/packages/${item.no}`}>
                  VIEW PACKAGE <span>↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <p className="package-note">
          Every wedding is unique. Packages can be customized to suit
          your vision, flower preferences, and budget. Final pricing
          depends on flower selection and quantities.
        </p>

        <p className="package-included-note">
          All package prices include setup, rentals, and complimentary
          delivery within the GTA zone.
        </p>
      </section>

      {/* CUSTOM WEDDING INQUIRY */}
      <section className="closing">
        <div className="closing-image">
          <Image
            src="/images/bouquetpic.jpg"
            alt="Floral inspiration by Maison de Lia"
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
          />
        </div>

        <div className="closing-copy">
          <p className="eyebrow">SOMETHING UNIQUELY YOURS</p>

          <h2>
            Your story,
            <br />
            <em>in flowers.</em>
          </h2>

          <p>
            Have a vision of your own? Tell us about your day and
            let’s create something meaningful together.
          </p>

          <a
            href="https://www.instagram.com/maisonde.lia/"
            target="_blank"
            rel="noreferrer"
            className="closing-link"
          >
            INQUIRE ABOUT YOUR WEDDING ↗
          </a>

          <span className="closing-brand">MAISON DE LIA</span>
        </div>
      </section>

      <style>{`
        .wedding-editorial {
          --navy: #0B0B3B;
          --ivory: #F8F3E7;
          --gold: #B7A17D;
          --muted: #777487;
          background: var(--ivory);
          color: var(--navy);
          overflow: hidden;
        }

        .wedding-editorial * {
          box-sizing: border-box;
        }

        .wedding-editorial a {
          color: inherit;
        }

        .eyebrow {
          font-size: 10px;
          letter-spacing: 2px;
          line-height: 1.8;
          color: var(--gold);
          margin: 0;
        }

        /* HERO */
        .hero {
          padding: 18px;
        }

        .hero-image {
          position: relative;
          height: min(740px, 76vw);
          min-height: 520px;
          overflow: hidden;
          background: #d8d0c8;
        }

        .hero-image > img {
          object-fit: cover;
          object-position: center 55%;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(11, 11, 59, 0.68) 0%,
            rgba(11, 11, 59, 0.3) 50%,
            rgba(11, 11, 59, 0.02) 100%
          );
        }

        .hero-title {
          position: absolute;
          left: 8%;
          top: 50%;
          transform: translateY(-50%);
          max-width: 750px;
          color: #fffdf7;
        }

        .hero-title > p:first-child {
          font-size: 10px;
          letter-spacing: 2.5px;
          margin: 0 0 28px;
        }

        .hero-title h1 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          font-size: clamp(54px, 8vw, 108px);
          line-height: 0.98;
          letter-spacing: -3px;
          margin: 0;
        }

        .hero-title h1 em {
          font-weight: 400;
        }

        .hero-title .hero-description {
          max-width: 350px;
          font-size: 14px;
          line-height: 1.9;
          margin: 25px 0;
          color: rgba(255, 253, 247, 0.85);
        }

        .hero-title > a {
          display: inline-block;
          font-size: 10px;
          letter-spacing: 1.7px;
          text-decoration: none;
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.7);
        }

        .hero-index {
          position: absolute;
          bottom: 24px;
          right: 25px;
          color: white;
          font-size: 9px;
          letter-spacing: 1.6px;
        }

        /* WELCOME 2027 */
        .welcome-2027 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 7%;
          padding: 95px 5%;
          background: var(--ivory);
        }

        .welcome-image {
          position: relative;
          min-height: 620px;
          background: #e8e0d3;
          overflow: hidden;
        }

        .welcome-image img {
          object-fit: cover;
          object-position: center;
        }

        .welcome-copy {
          text-align: center;
          max-width: 570px;
          margin: 0 auto;
        }

        .welcome-copy h2 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          font-size: clamp(40px, 4.2vw, 60px);
          line-height: 1.1;
          letter-spacing: -1.4px;
          margin: 22px 0 14px;
        }

        .welcome-copy h2 em {
          font-weight: 400;
        }

        .welcome-subtitle {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 21px;
          margin: 0 0 25px;
        }

        .welcome-copy > p:not(.eyebrow) {
          color: var(--muted);
          font-size: 14px;
          line-height: 1.95;
          margin: 0 auto 17px;
        }

        .welcome-copy .welcome-lead {
          color: var(--navy);
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          line-height: 1.7;
        }

        .welcome-copy .welcome-booking {
          color: var(--navy);
          font-family: Georgia, "Times New Roman", serif;
          font-size: 18px;
          margin-top: 25px;
        }

        .welcome-copy .welcome-signoff {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 17px;
        }

        .welcome-button {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 18px;
          margin-top: 12px;
          padding: 16px 23px;
          background: var(--navy);
          color: var(--ivory) !important;
          text-decoration: none;
          font-size: 10px;
          letter-spacing: 1.3px;
          transition: opacity 0.2s ease;
        }

        .welcome-button:hover {
          opacity: 0.82;
        }

        /* INTRODUCTION */
        .intro {
          padding: 100px 10% 115px;
          border-top: 1px solid rgba(11, 11, 59, 0.12);
        }

        .intro-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          align-items: end;
          gap: 10%;
          margin-top: 28px;
        }

        .intro-grid h2,
        .packages-intro h2,
        .closing-copy h2 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(38px, 5vw, 65px);
          line-height: 1.08;
          letter-spacing: -1.7px;
          font-weight: 400;
          margin: 0;
        }

        .intro-grid h2 em,
        .packages-intro h2 em,
        .closing-copy h2 em {
          font-weight: 400;
        }

        .intro-grid > p {
          font-size: 14px;
          line-height: 2.1;
          color: var(--muted);
          margin: 0 0 4px;
          max-width: 390px;
        }

        /* TWO SERVICES */
        .services {
          padding: 0 8% 110px;
        }

        .section-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 20px;
          border-bottom: 1px solid rgba(11, 11, 59, 0.22);
          margin-bottom: 38px;
        }

        .section-top > span {
          font-size: 10px;
          letter-spacing: 1px;
          color: var(--muted);
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 28px;
        }

        .service-card {
          min-width: 0;
        }

        .service-photo {
          position: relative;
          display: block;
          width: 100%;
          aspect-ratio: 0.92;
          overflow: hidden;
          background: #e8e0d3;
        }

        .service-slide {
          position: absolute;
          inset: 0;
          opacity: 0;
          animation: serviceSlideshow 12s infinite;
        }

        .service-slide:first-child {
          opacity: 1;
        }

        .service-slide img {
          object-fit: cover;
          transition: transform 0.8s ease;
        }

        .service-slide.slide-1 {
          animation-delay: 0s;
        }

        .service-slide.slide-2 {
          animation-delay: 4s;
        }

        .service-slide.slide-3 {
          animation-delay: 8s;
        }

        @keyframes serviceSlideshow {
          0% { opacity: 0; }
          5% { opacity: 1; }
          30% { opacity: 1; }
          36% { opacity: 0; }
          100% { opacity: 0; }
        }

        .service-photo-number {
          position: absolute;
          z-index: 2;
          top: 14px;
          left: 14px;
          padding: 8px 10px;
          background: var(--ivory);
          color: var(--navy);
          font-family: Georgia, "Times New Roman", serif;
          font-size: 13px;
        }

        .service-photo-arrow {
          position: absolute;
          z-index: 2;
          right: 14px;
          bottom: 14px;
          display: grid;
          place-items: center;
          width: 35px;
          height: 35px;
          background: var(--navy);
          color: var(--ivory);
        }

        .service-text {
          padding-top: 22px;
        }

        .service-text h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-size: clamp(28px, 3vw, 40px);
          line-height: 1.15;
          letter-spacing: -0.7px;
          font-weight: 400;
          margin: 13px 0;
        }

        .service-description {
          font-size: 14px;
          line-height: 1.9;
          color: var(--muted);
          margin: 0 0 13px;
        }

        .service-detail {
          font-size: 11px;
          line-height: 1.9;
          margin: 0;
          color: var(--navy);
        }

        /* PACKAGES */
        .packages {
          background: var(--navy);
          color: var(--ivory);
          padding: 100px 8% 65px;
        }

        .packages-intro {
          max-width: 720px;
          margin-bottom: 65px;
        }

        .packages-intro h2 {
          font-size: clamp(42px, 5.5vw, 70px);
          margin: 20px 0;
        }

        .packages-intro > p:last-child {
          color: rgba(248, 243, 231, 0.78);
          font-size: 14px;
          line-height: 2;
          max-width: 440px;
        }

        .package-row {
          display: grid;
          grid-template-columns: 40px 1.05fr 1fr 0.65fr;
          gap: 25px;
          padding: 34px 0 38px;
          border-top: 1px solid rgba(248, 243, 231, 0.25);
        }

        .package-no {
          color: var(--gold);
          font-family: Georgia, "Times New Roman", serif;
          font-size: 16px;
        }

        .package-main h3 {
          font-family: Georgia, "Times New Roman", serif;
          font-weight: 400;
          font-size: clamp(28px, 2.8vw, 38px);
          line-height: 1.25;
          margin: 0 0 13px;
        }

        .package-main > p,
        .package-includes li {
          font-size: 13px;
          line-height: 2;
          color: rgba(248, 243, 231, 0.78);
        }

        .package-main > p {
          margin: 0;
          max-width: 300px;
        }

        .package-includes .eyebrow {
          font-size: 9px;
          margin-bottom: 12px;
        }

        .package-includes ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .package-includes li {
          margin-bottom: 7px;
        }

        .package-includes li::before {
          content: "— ";
          color: var(--gold);
        }

        .package-action > p {
          color: var(--gold);
          font-size: 14px;
          white-space: nowrap;
          margin: 0 0 25px;
        }

        .package-action > a {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          font-size: 9px;
          letter-spacing: 1.2px;
          text-decoration: none;
          padding-bottom: 8px;
          border-bottom: 1px solid var(--gold);
          white-space: nowrap;
        }

        .package-note {
          border-top: 1px solid rgba(248, 243, 231, 0.25);
          padding-top: 24px;
          margin: 32px 0 0;
          max-width: 700px;
          color: rgba(248, 243, 231, 0.72);
          font-size: 12px;
          line-height: 1.9;
        }

        .package-included-note {
          margin: 8px 0 0;
          color: rgba(248, 243, 231, 0.85);
          font-size: 12px;
          line-height: 1.9;
          letter-spacing: 0.2px;
        }

        /* CLOSING */
        .closing {
          display: grid;
          grid-template-columns: 1fr 1fr;
          min-height: 550px;
          align-items: stretch;
        }

        .closing-image {
          position: relative;
          min-height: 500px;
          background: #e8e0d3;
          overflow: hidden;
        }

        .closing-image img {
          object-fit: cover;
        }

        .closing-copy {
          padding: 70px 12%;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
        }

        .closing-copy h2 {
          font-size: clamp(43px, 5vw, 65px);
          margin-top: 22px;
        }

        .closing-copy > p:not(.eyebrow) {
          font-size: 14px;
          line-height: 2;
          color: var(--muted);
          max-width: 350px;
          margin: 22px 0 28px;
        }

        .closing-link {
          text-decoration: none;
          font-size: 9px;
          letter-spacing: 1.2px;
          padding-bottom: 10px;
          border-bottom: 1px solid var(--navy);
        }

        .closing-brand {
          margin-top: 55px;
          font-family: Georgia, "Times New Roman", serif;
          font-size: 11px;
          letter-spacing: 3px;
        }

        @media (max-width: 900px) {
          .package-row {
            grid-template-columns: 30px 1fr 1fr;
          }

          .package-action {
            grid-column: 2 / -1;
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 20px;
          }

          .package-action > p {
            margin: 0;
          }

          .welcome-2027 {
            gap: 4%;
            padding-left: 4%;
            padding-right: 4%;
          }

          .welcome-image {
            min-height: 520px;
          }
        }

        @media (max-width: 700px) {
          .hero {
            padding: 10px;
          }

          .hero-image {
            height: 650px;
            min-height: 0;
          }

          .hero-image > img {
            object-position: 58% center;
          }

          .hero-overlay {
            background: linear-gradient(
              0deg,
              rgba(11, 11, 59, 0.76) 0%,
              rgba(11, 11, 59, 0.25) 70%,
              rgba(11, 11, 59, 0.08) 100%
            );
          }

          .hero-title {
            left: 24px;
            right: 20px;
            top: auto;
            bottom: 65px;
            transform: none;
          }

          .hero-title h1 {
            font-size: clamp(48px, 12vw, 72px);
            letter-spacing: -1.8px;
          }

          .hero-title > p:first-child {
            font-size: 9px;
            letter-spacing: 1.7px;
          }

          .hero-index {
            left: 24px;
            right: auto;
            bottom: 22px;
          }

          .welcome-2027 {
            grid-template-columns: 1fr;
            gap: 32px;
            padding: 55px 22px 65px;
          }

          .welcome-image {
            min-height: 440px;
          }

          .welcome-copy h2 {
            font-size: 44px;
          }

          .welcome-subtitle {
            font-size: 19px;
          }

          .welcome-button {
            max-width: 100%;
            line-height: 1.7;
          }

          .intro {
            padding: 75px 25px 85px;
          }

          .intro-grid {
            grid-template-columns: 1fr;
            gap: 22px;
            margin-top: 22px;
          }

          .intro-grid h2 {
            font-size: 42px;
          }

          .services {
            padding: 0 20px 70px;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 42px;
          }

          .service-photo {
            aspect-ratio: 0.95;
          }

          .service-text h3 {
            font-size: 32px;
          }

          .packages {
            padding: 72px 23px 45px;
          }

          .packages-intro {
            margin-bottom: 42px;
          }

          .packages-intro h2 {
            font-size: 44px;
          }

          .package-row {
            grid-template-columns: 25px 1fr;
            gap: 12px 16px;
            padding: 28px 0;
          }

          .package-main h3 {
            font-size: 29px;
            line-height: 1.25;
          }

          .package-main > p,
          .package-includes li {
            font-size: 13px;
            line-height: 1.9;
          }

          .package-includes {
            grid-column: 2;
          }

          .package-includes .eyebrow {
            font-size: 9px;
          }

          .package-action {
            grid-column: 2;
            align-items: flex-start;
            flex-direction: column;
            gap: 17px;
            margin-top: 5px;
          }

          .package-action > p {
            font-size: 14px;
          }

          .package-action > a {
            font-size: 9px;
          }

          .package-note,
          .package-included-note {
            font-size: 11px;
            line-height: 1.9;
          }

          .closing {
            grid-template-columns: 1fr;
          }

          .closing-image {
            min-height: 400px;
          }

          .closing-copy {
            padding: 60px 26px;
          }

          .closing-copy h2 {
            font-size: 49px;
          }

          .closing-brand {
            margin-top: 42px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .service-slide {
            animation: none;
          }

          .service-slide:first-child {
            opacity: 1;
          }

          .service-slide:not(:first-child) {
            opacity: 0;
          }
        }
      `}</style>
    </main>
  );
}
