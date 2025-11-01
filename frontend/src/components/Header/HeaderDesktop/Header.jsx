import React, { useEffect, useState } from "react";
import styles from "./style.module.scss";
import { navItems } from "../constant";
import Button from "@components/Button/Button";
import { Link, useLocation } from "react-router-dom";
const Header = () => {
  const location = useLocation();
  return (
    <div className={styles.content}>
      <div className={styles.logo}>Hieut.blog</div>
      <nav className={styles.navMenu}>
        {navItems.map((i, index) => (
          <li
            key={index}
            className={location.pathname === i.path ? styles.active : ""}
          >
            <Link to={i.path}>{i.content}</Link>
          </li>
        ))}
        <div className={styles.contact}>
          <Button content={"Liên hệ"} />
        </div>
      </nav>
    </div>
  );
};

export default Header;
