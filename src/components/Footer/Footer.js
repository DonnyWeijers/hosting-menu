import React from "react";
import footerLogo from "../../images/logo-placeholder.png";
import styles from './Footer.module.css'

export const Footer = () => {
  return (
    <div className={styles.footer}>
      <img src={footerLogo} alt="My logo" />
    </div>
  );
};
