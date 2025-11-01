import React, { useState } from "react";
import styles from "./style.module.scss";
import { navItems } from "../constant";
import { FiMenu } from "react-icons/fi";
import Button from "@components/Button/Button";
import { IoMdClose } from "react-icons/io";
const HeaderMobile = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCloseMenu = () => {
    setMenuOpen(false);
  };
  return (
    <div className={styles.mobileHeader}>
      <div className={styles.logo}>Hieut.blog</div>

      <div className={styles.hamburger} onClick={() => setMenuOpen(!menuOpen)}>
        <FiMenu />
      </div>

      {menuOpen && (
        <div className={`${styles.mobileMenu} ${menuOpen ? styles.open : ""}`}>
          <nav className={styles.nav}>
            {navItems.map((item, index) => (
              <li key={index}>
                <span>{item.content}</span>
              </li>
            ))}
          </nav>
          <Button content="Contact" />
          <div className={styles.close} onClick={handleCloseMenu}>
            <IoMdClose />
          </div>
        </div>
      )}
    </div>
  );
};

export default HeaderMobile;
