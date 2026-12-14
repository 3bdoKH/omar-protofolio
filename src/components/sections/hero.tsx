import { ArrowDownRight, ArrowDownToLine, MapPin, Trophy } from "lucide-react";

import { ParallaxLayer } from "@/components/motion/parallax-layer";
import { AnchorLink } from "@/components/shared/anchor-link";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { honors } from "@/content/resume";
import { SignalField } from "./signal-field";
import styles from "./studio.module.css";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      data-parallax-root=""
      className={`surface-ink ${styles.hero}`}
    >
      <div className={`wrap ${styles.cover}`}>
        <div className={styles.intro}>
          <p className={styles.role}>
            <span aria-hidden="true" />
            {profile.role}
          </p>
          <h1 id="hero-title" className={styles.name}>
            Omar{" "}
            <em>
              Gamal<span>.</span>
            </em>
          </h1>
          <p className={styles.description}>
            I build fast React interfaces and the reliable APIs behind them.
          </p>
          <div className={styles.actions}>
            <Button asChild size="lg">
              <AnchorLink href="/#work">
                Explore my work <ArrowDownRight />
              </AnchorLink>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={profile.cv.href} download={profile.cv.fileName}>
                Download CV <ArrowDownToLine />
              </a>
            </Button>
          </div>
          <div className={styles.details}>
            <span>
              <i /> {profile.availability}
            </span>
            <span>
              <MapPin size={12} /> Based in {profile.location}
            </span>
          </div>
        </div>
        <ParallaxLayer speed={0.045}>
          <SignalField />
        </ParallaxLayer>
      </div>
      <div className={styles.honors}>
        <div className={`wrap ${styles.results}`}>
          <p>
            <Trophy size={15} aria-hidden="true" /> Recognition
          </p>
          <ul aria-label="Honors">
            {honors.map((honor) => (
              <li key={honor.title}>
                <strong>{honor.rank}</strong>
                <span>{honor.title}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
