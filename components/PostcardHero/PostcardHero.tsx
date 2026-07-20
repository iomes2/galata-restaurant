import Image from "next/image";
import styles from "./PostcardHero.module.css";

interface City {
  label: string;
  coords: string;
}

interface PostcardHeroProps {
  eyebrow: string;
  titleLine1: string;
  titleAccent: string;
  tagline: string;
  image: string;
  imageAlt: string;
  stampTop: string;
  stampBottom: string;
  origin: City;
  destination: City;
}

export default function PostcardHero({
  eyebrow,
  titleLine1,
  titleAccent,
  tagline,
  image,
  imageAlt,
  stampTop,
  stampBottom,
  origin,
  destination,
}: PostcardHeroProps) {
  return (
    <section className={styles.hero}>
      {/* SVG defs used by clip-path and stamp */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
        <defs>
          <clipPath id="ottomanArch" clipPathUnits="objectBoundingBox">
            {/* Rounded arch — flat bottom, semi-circle top with slight point */}
            <path d="M 0.02,1 L 0.02,0.42 C 0.02,0.19 0.24,0.02 0.5,0.02 C 0.76,0.02 0.98,0.19 0.98,0.42 L 0.98,1 Z" />
          </clipPath>
          <path
            id="stampCircleTop"
            fill="none"
            d="M 85,85 m -62,0 a 62,62 0 1,1 124,0"
          />
          <path
            id="stampCircleBottom"
            fill="none"
            d="M 85,85 m -62,0 a 62,62 0 1,0 124,0"
          />
        </defs>
      </svg>

      <div className="container">
        <div className={styles.grid}>
          <div className={styles.imageCol}>
            <div className={styles.imageMask}>
              <div className={styles.imageInner}>
                <Image
                  src={image}
                  alt={imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 45vw"
                  priority
                />
              </div>
            </div>

            {/* thin gold frame that follows the arch */}
            <svg
              className={styles.frame}
              viewBox="0 0 100 125"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M 2,125 L 2,52.5 C 2,23.75 26,2.5 50,2.5 C 74,2.5 98,23.75 98,52.5 L 98,125"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
                vectorEffect="non-scaling-stroke"
              />
              <path
                d="M 5,125 L 5,52.5 C 5,25 27,5 50,5 C 73,5 95,25 95,52.5 L 95,125"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.25"
                strokeDasharray="1 2"
                vectorEffect="non-scaling-stroke"
                opacity="0.6"
              />
            </svg>

            {/* Passport stamp */}
            <svg
              className={styles.stamp}
              viewBox="0 0 170 170"
              aria-hidden
            >
              <g className={styles.stampInner}>
                <circle
                  cx="85"
                  cy="85"
                  r="70"
                  fill="none"
                  stroke="var(--color-gold)"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
                <circle
                  cx="85"
                  cy="85"
                  r="62"
                  fill="none"
                  stroke="var(--color-gold)"
                  strokeWidth="1.5"
                />
                <text
                  fill="var(--color-gold)"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "9px",
                    letterSpacing: "0.3em",
                    fontWeight: 600,
                    textTransform: "uppercase",
                  }}
                >
                  <textPath href="#stampCircleTop" startOffset="50%" textAnchor="middle">
                    {stampTop}
                  </textPath>
                </text>
                <text
                  fill="var(--color-gold)"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "9px",
                    letterSpacing: "0.3em",
                    fontWeight: 600,
                    textTransform: "uppercase",
                  }}
                >
                  <textPath href="#stampCircleBottom" startOffset="50%" textAnchor="middle">
                    {stampBottom}
                  </textPath>
                </text>
                <g transform="translate(85 85)">
                  <circle r="3" fill="var(--color-gold)" />
                  <path
                    d="M -18,0 L 18,0 M 0,-18 L 0,18"
                    stroke="var(--color-gold)"
                    strokeWidth="0.6"
                    opacity="0.5"
                  />
                  <text
                    y="4"
                    textAnchor="middle"
                    fill="var(--color-gold)"
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "16px",
                      fontStyle: "italic",
                    }}
                  >
                    &#8594;
                  </text>
                </g>
              </g>
            </svg>
          </div>

          <div className={styles.textCol}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowLine}></span>
              {eyebrow}
            </p>

            <h1 className={styles.title}>
              <span className={styles.titleLine1}>{titleLine1}</span>
              <span className={styles.titleAccent}>{titleAccent}</span>
            </h1>

            <p className={styles.tagline}>{tagline}</p>

            <div className={styles.coordinates}>
              <div className={styles.coordCity}>
                <span className={styles.coordLabel}>{origin.label}</span>
                <span className={styles.coordValue}>{origin.coords}</span>
              </div>
              <span className={styles.coordArrow}>—</span>
              <div className={`${styles.coordCity} ${styles.right}`}>
                <span className={styles.coordLabel}>{destination.label}</span>
                <span className={styles.coordValue}>{destination.coords}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
