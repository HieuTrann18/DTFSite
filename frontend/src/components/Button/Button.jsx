import React from "react";
import styles from "./style.module.scss";
const Button = ({ content }) => {
  return <button className={styles.btn}>{content}</button>;
};

export default Button;
