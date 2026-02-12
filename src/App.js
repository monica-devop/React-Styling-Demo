import React, { Fragment } from "react";
import Header from "./components/Header";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";

function App() {
  return (
    <Fragment>
      <Header title="React Styling Showcase" />

      <Home
        heading="Build Beautiful React Websites"
        description="This project demonstrates multiple styling techniques and props usage in React."
      />

      <About
        heading="Why Choose Our Approach?"
        paragraph="We use modern React patterns and clean component structure."
        features={[
          "Inline Styling",
          "CSS Classes",
          "CSS Modules",
          "Styled Components",
          "Reusable Components"
        ]}
      />

      <Contact />
    </Fragment>
  );
}

export default App;