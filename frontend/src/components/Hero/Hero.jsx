import React from "react";
import SplittingText from "../SplittingText/SplittingText";
import styles from "./style.module.scss";
import Button from "@components/Button/Button";
const Hero = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>WELCOME TO MY WEBSITE</h1>
      <SplittingText content={"Hieut.blog"} />
      <div className={styles.hireMe}>
        <Button content={"Hire me"} />
      </div>
    </div>
  );
};

export default Hero;
