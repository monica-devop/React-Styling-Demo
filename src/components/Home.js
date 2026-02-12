import React from "react";

function Home({ heading, description }) {
  const heroStyle = {
    backgroundImage:
      "url('https://images.unsplash.com/photo-1498050108023-c5249f4df085')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "white",
    padding: "150px 20px",
    textAlign: "center"
  };

  return (
    <section id="home" style={heroStyle}>
      <h1 style={{ fontSize: "48px" }}>{heading}</h1>
      <p style={{ fontSize: "20px", maxWidth: "700px", margin: "auto" }}>
        {description}
      </p>
    </section>
  );
}

export default Home;