import React from "react";
import { GOOGLE_MAP_API_KEY } from "@/js/Constant";

const GoogleMap = ({ title, location }) => {
  return (
    <iframe
      title={title}
      src={`https://www.google.com/maps/embed/v1/place?key=${GOOGLE_MAP_API_KEY}&q=${location}`}
      allowFullScreen=""
      loading="lazy"
      style={{
        width: "100%",
        height: "100%",
        border: "none"
      }}
    ></iframe>
  );
};

GoogleMap.defaultProps = {
  location: "Hà Nội",
  title: "Hà Nội"
};

export default GoogleMap;
