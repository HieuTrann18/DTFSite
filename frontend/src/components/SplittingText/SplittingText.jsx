import React from "react";
import styles from "./style.module.scss";
const SplittingText = ({ content }) => {
  return <h1 className={styles.introduction}>{content}</h1>;
};

export default SplittingText;
