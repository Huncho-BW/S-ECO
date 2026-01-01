import React from "react";

import { useNavigate } from "react-router-dom";

function Imagehead() {
  const containerImage = {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  };

  const style = {
    height: "100px",
    width: "100px",
    borderRadius: "50%",
    display: "flex",
  };

  return (
    <div style={containerImage}>
      {" "}
      <img style={style} src="/images/HUNCHO LOGO.png" alt="" srcset="" />{" "}
    </div>
  );
}

function ImageStatus() {
  const navigate = useNavigate();
  const toStatus = () => {
    navigate("/status");
  };

  const containStatus = {
    display: "flex",
    flexDirection: "row",
  };

  const style = {
    height: "100px",
    width: "100px",
    borderRadius: "50%",
    display: "flex",
    gap: "30px",
  };

  return (
    <div style={containStatus}>
      <button onClick={toStatus}>
        <img style={style} src="/images/avater1.jpg" alt="" srcset="" />
      </button>
      <button onClick={toStatus}>
        {" "}
        <img style={style} src="/images/avater2.jpg" alt="" srcset="" />
      </button>
      <button onClick={toStatus}>
        <img style={style} src="/images/avater3.jpg" alt="" srcset="" />
      </button>
      <button onClick={toStatus}>
        {" "}
        <img style={style} src="/images/avater4.jpg" alt="" srcset="" />
      </button>
      <button onClick={toStatus}>
        {" "}
        <img style={style} src="/images/avater5.jpg" alt="" srcset="" />
      </button>
    </div>
  );
}

export default Imagehead;

export { ImageStatus };
