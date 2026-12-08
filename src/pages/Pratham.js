
import React from "react";
import PageTop from "../components/PageTop";
import HeroCard from "../components/HeroCard";
import CountUp from "react-countup";
import AboutCarousel from "../components/AboutCarousel";
import { Helmet } from "react-helmet";
import { FaUsers, FaShieldAlt } from "react-icons/fa";
import "../styles/Pratham.scss"

// Pratham Images

// Title banner
import prathamTitleImg from "../website photos/website photos/pratham8.JPG";

// First section image
import prathamImg from "../website photos/website photos/pratham1.JPG";

// Slider images
import img1 from "../website photos/website photos/pratham2.JPG";
import img2 from "../website photos/website photos/pratham3.JPG";
import img3 from "../website photos/website photos/pratham4.JPG";
import img4 from "../website photos/website photos/pratham5.JPG";
import img5 from "../website photos/website photos/pratham6.JPG";
import img6 from "../website photos/website photos/pratham7.JPG";

const Pratham = (props) => {
  const images = [img1, img2, img3, img4, img5, img6];

  return (
    <>
      {props.data.map((data, index) => (
        <React.Fragment key={index}>
          {/* SEO */}
          <Helmet>
            <title>Pratham | Akka Foundation</title>

            <meta
              name="keywords"
              content="Akka Foundation, Pratham, first aid, student training, safer schools"
            />

            <meta
              name="description"
              content="Project PRATHAM is a student-led initiative to make every school first-aid-ready through peer-led training."
            />

            <link
              rel="canonical"
              href="https://akkafoundation.in/pratham"
            />
          </Helmet>

          {/* Title Banner - pratham8.JPG */}
          <PageTop
            text={data.pratham_main_title || "Pratham"}
            url={prathamTitleImg}
          />

          {/* First Section - pratham1.JPG */}
          <HeroCard
            align="row"
            url={prathamImg}
            desc={data.pratham_sdisc}
            span={data.pratham_spans}
            title={data.pratham_titles}
            titleBreak={true}
          />

{/* Latest Stats Section */}
<div className="pratham-stats-section">
  <div className="pratham-stats-inner">

    <h2 className="pratham-stats-heading">
      Latest <span>Stats</span>
    </h2>

    <div className="pratham-stats-grid">

      {/* Students Trained */}
      <div className="pratham-stat-card">
        <h3>
          <CountUp end={1350} duration={3} separator="," />
        </h3>
        <p>
          Students Trained
          <br />
          in Pilot
        </p>
      </div>

      {/* Student Master Trainers */}
      <div className="pratham-stat-card">
        <h3>
          <CountUp end={50} duration={3} />
        </h3>
        <p>
          Student Master
          <br />
          Trainers
        </p>
      </div>

      {/* Mission Safer Schools */}
      <div className="pratham-stat-card">
        <h3>
          <CountUp end={1} duration={3} />
        </h3>
        <p>
          Mission
          <br />
          Safer Schools
        </p>
      </div>

    </div>
  </div>
</div>


          {/* Image Slider - pratham2.JPG to pratham7.JPG */}
          <div
            className="empower-carousel parent"
            style={{ background: "var(--baiege)" }}
          >
            <div className="empower-carousel-container container-small">
              <div className="carousel-box">
                <AboutCarousel images={images} />
              </div>
            </div>
          </div>
        </React.Fragment>
      ))}
    </>
  );
};

export default Pratham;
