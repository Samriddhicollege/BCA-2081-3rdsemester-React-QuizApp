import React from "react";

const Card = ({ children, className = "", animation = "animate-slideIn" }) => {
  return (
    <div className={`card ${animation} ${className}`}>
      {children}
    </div>
  );
};

export default Card;
