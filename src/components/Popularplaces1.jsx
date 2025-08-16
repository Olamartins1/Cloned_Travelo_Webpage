import React from "react";
import "./Popularplaces.css";
import Button from "./Button/Button"
const Popularplaces1 = ({ props }) => {
  return (
    <div className="popularplaces_container1">
      <section className="blocks">
        {props.map((prop, index) => (
          <div className="block_poplularplaces">
            <button className="btnprice">{prop.price}</button>
            <img
              src={prop.image}
              alt={prop.image}
              className="imageplaces"
              // style={{ width: "30%" }}
            />

            <h2>{prop.state}</h2>
            <h3>{prop.country}</h3>
            <div className="icon12">
              <div className="icon1">
                <img src={prop.icon1} alt={prop.icon} className="iconplaces" />
                <img src={prop.icon1} alt={prop.icon} className="iconplaces" />
                <img src={prop.icon1} alt={prop.icon} className="iconplaces" />
                <img src={prop.icon1} alt={prop.icon} className="iconplaces" />
                <img src={prop.icon1} alt={prop.icon} className="iconplaces" />
                <h4 className="review">{prop.review}</h4>
              </div>
              <div className="icon2">
                <img src={prop.icon2} alt={prop.icon} className="iconplaces" />
                <h4 className="review">{prop.days}</h4>
              </div>
            </div>
          </div>
        ))}
      </section>

      <Button text="More Places" className="btnmore" />
    </div>
  );
};

export default Popularplaces1;
