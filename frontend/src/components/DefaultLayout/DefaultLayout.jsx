import React, { useContext } from "react";
import { Outlet } from "react-router-dom";
import Header from "@components/Header/HeaderDesktop/Header";
import HeaderMobile from "@components/Header/HeaderMobile/HeaderMobile";
import Footer from "@components/Footer/Footer";
import { Container } from "react-bootstrap";
import styles from "./style.module.scss";
import { LayoutContext } from "../../context/LayoutProvider";

const DefaultLayout = () => {
  const { isMobile } = useContext(LayoutContext);
  return (
    <div>
      <header className={styles.container}>
        {isMobile ? <HeaderMobile /> : <Header />}
      </header>
      {/* <div className={styles.containerMobile}>
        <HeaderMobile />
      </div> */}

      <main className={styles.wrapper}>
        <Container>
          <Outlet />
        </Container>
      </main>
      <footer className={styles.container}>
        <Footer />
      </footer>
    </div>
  );
};

export default DefaultLayout;
