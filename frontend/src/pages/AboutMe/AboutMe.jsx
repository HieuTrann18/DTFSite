import React from "react";
import styles from "./style.module.scss";
import Image from "react-bootstrap/Image";
import Avatar from "../../assets/images/avatar.gif";
const AboutMe = () => {
  return (
    <div className={styles.aboutCard}>
      <div className={styles.avatar}></div>
    </div>
  );
};

export default AboutMe;
