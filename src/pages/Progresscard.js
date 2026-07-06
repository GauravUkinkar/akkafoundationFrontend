import React, { useEffect, useState } from "react";
import "../styles/progresscard.scss";
import { Link } from "react-router-dom";
import { BsArrowRight } from "react-icons/bs";
import { FaArrowRight } from "react-icons/fa6";
import CountUp from "react-countup";
import { useInView } from "react-intersection-observer";
import axios from "axios";
const ProgressCard = (props) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isVisible1, setIsVisible1] = useState(false);
  const [progdata, setprogdata] = useState([ ])
  const { ref, inView } = useInView({
    triggerOnce: true,
  });
  const { ref: ref1, inView: inView1 } = useInView({
    triggerOnce: true,
  });

  useEffect(() => {
    fetchdata()
    if (inView) {
      setIsVisible(true);
      if (inView1) {
        setIsVisible1(true);
      }
    }
  }, [inView, inView1]);

  const fetchdata = () => {
    axios.get(`${props.url}/campaigns/`).then(res => setprogdata(res.data)).catch()
  }
  return (
    <>
      {props.data.map((data, index) => {
        return (<>
        
          <div className="progresscard-wrapper parent" key={index}>
            <div className="progress-card-container container-small">
              <h2>
                {data.HP_cs_heading}
                <span> {data.HP_cs_heading_span}</span>
              </h2>
              <div className="stats-container">
                {progdata.map((mdata)=>{return(<>
                <div className="stats-top" style={{flexDirection : `${progdata.align}`}}>                {/* <div className="stats-top" style={{flexDirection : "row-reverse" ,display : ""}}> */}
                  <div className="stats-image bg-img"></div>
                  <div className="stats-cards">
                    <h3>{data.HP_cs_pa_title}</h3>
                    <p>{data.HP_cs_pa_desc}</p>
                    <div className="progress-bar">
                      <div className="progress-bg">
                        <div
                          className="progress-line"
                          style={{ width: `${mdata.pointer}%` }}
                        ></div>
                        <div
                          className="progress-dot"
                          progress={`${mdata.pointer}%`}
                          style={{ left: `${mdata.pointer}%`}}
                        ></div>
                      </div>
                    </div>
                    <div className="stats-numbers">
                      <div className="stats-current">
                        <span className="stats-indicator" ref={ref}>
                          {data.HP_cs_pa_current}
                        </span>
                        {isVisible && (
                          <span className="stats-values">
                            <CountUp end={mdata.Currentstatus} />
                          </span>
                        )}
                      </div>
                      <div className="stats-arrow">
                        <BsArrowRight />
                      </div>
                      <div className="stats-target">
                        <span className="stats-indicator">
                          {data.HP_cs_pa_target}
                        </span>
                        {isVisible && (
                          <span className="stats-values">
                            <CountUp end={mdata.Target} />
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="stats-buttons">
                      <Link className="btn-active">
                        {data.HP_cs_pa_cta}{" "}
                        <span>
                          <FaArrowRight />
                        </span>
                      </Link>
                      <Link className="btn2">{data.HP_cs_pa_learn}</Link>
                    </div>
                  </div>
                </div></>)})}
                {/* bottom */}
                {/* <div className="stats-bottom">
                  <div className="stats-image bg-img"></div>
                  <div className="stats-cards">
                    <h3>{data.HP_cs_da_title}</h3>
                    <p>{data.HP_cs_da_desc}</p>
                    <div className="progress-bar">
                      <div className="progress-bg">
                        <div
                          className="progress-line"
                          style={{ width: "50%" }}
                        ></div>
                        <div
                          className="progress-dot"
                          progress="50%"
                          style={{ left: "50%" }}
                        ></div>
                      </div>
                    </div>
                    <div className="stats-numbers">
                      <div className="stats-current">
                        <span className="stats-indicator" ref={ref1}>
                          {data.HP_cs_da_current}
                        </span>
                        {isVisible1 && (
                          <span className="stats-values">
                            <CountUp end={1000} />
                          </span>
                        )}
                      </div>
                      <div className="stats-arrow">
                        <BsArrowRight />
                      </div>
                      <div className="stats-target">
                        <span className="stats-indicator">
                          {data.HP_cs_da_target}
                        </span>
                        {isVisible1 && (
                          <span className="stats-values">
                            <CountUp end={1000} />
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="stats-buttons">
                      <Link className="btn-active">
                        {data.HP_cs_da_cta}
                        <span>
                          <FaArrowRight />
                        </span>
                      </Link>
                      <Link className="btn2">{data.HP_cs_da_learn}</Link>
                    </div>
                  </div>
                </div> */}
              </div>
            </div>
          </div></>)
        
      })}
    </>
  );
};

export default ProgressCard;