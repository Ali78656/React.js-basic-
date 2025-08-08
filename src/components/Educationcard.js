import React from "react";
import styles from "./Education.module.css";
const Educationcard = ({ title, Year, Institute }) => {
  return (
    <div className={styles.box}>
      <h3>{title}</h3>
      <p>{Year}</p>
      <p>{Institute}</p>
    </div>
  );
};

export default Educationcard;
