import React from "react";
import styles from "./About.module.css";

function About({ heading, paragraph, features }) {
  return (
    <section id="about" className={styles.aboutSection}>
      <h2>{heading}</h2>
      <p>{paragraph}</p>
      <ul>
        {features.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

export default About;