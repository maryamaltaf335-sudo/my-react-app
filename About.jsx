import Navbar from "../components/Navbar";
import "./About.css";

function About() {
  return (
    <>
      <Navbar />

      <div className="about-page">

        <h1>About StyleNest</h1>

        <p>
          StyleNest is a modern ladies fashion store where you can find
          elegant dresses, stylish shoes and beautiful accessories.
        </p>

        <p>
          Our mission is to provide high quality fashion products with
          amazing designs and affordable prices.
        </p>

        <div className="about-box">

          <div>
            <h3>Quality Fashion</h3>
            <p>
              We provide trendy and comfortable fashion collections.
            </p>
          </div>

          <div>
            <h3>Best Service</h3>
            <p>
              Customer satisfaction is our first priority.
            </p>
          </div>

          <div>
            <h3>Latest Trends</h3>
            <p>
              Discover new styles and modern designs.
            </p>
          </div>

        </div>

      </div>
    </>
  );
}

export default About;