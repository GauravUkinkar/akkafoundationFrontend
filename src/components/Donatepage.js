import React from 'react'
import "../styles/donatepage.scss"
import PageTop from './PageTop'
import { Link } from 'react-router-dom'
const Donatepage = (props) => {
  return (
    <>
    <PageTop text="Donate Now"/>

      {props.data.map((data) => {
        return (
          <>
            <div
              className="donate-parent parent"
              style={{
                background: `${props.bgcolor}`,
              }}
            >
              <div className="donate-container container-small">
                <h2>
                  {data.bf_tilte}<span>{data.bf_title_span}</span>
                </h2>

                <div className="big-button-box">
                  <Link className="big-button bigbutton1">
                    <h3> {data.DP_food_title}</h3>
                  </Link>
                  <Link className="big-button bigbutton2">
                    <h3> {data.DP_food_patient}</h3>
                  </Link>
                  <Link className="big-button bigbutton3">
                    <h3>{data.DP_food_equipment}</h3>
                  </Link>
                </div>
              </div>
            </div>
          </>
        );
      })}
    </>
  )
}

export default Donatepage