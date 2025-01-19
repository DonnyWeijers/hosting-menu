import React, { useContext } from "react";
import { HostingContext } from "../../contexts/HostingContext";
import logo from "../../images/logo-placeholder.png";
import { EnvironmentButton, HostingTypeButton } from "../Buttons/index";
import { buttonItems } from "../../data/hostingData";
import styles from "./Header.module.css";

export const Header = () => {
  const { environment } = useContext(HostingContext);
  return (
    <div className={styles.introSection}>
      <div className={styles.logo}>
      <img  src={logo} alt="My logo" />
      </div>
      <h1>Hosting Menu</h1>
      <h3>Choose your environment</h3>
      {buttonItems
        .filter(value => value.buttonTypes === "environment")
        .map(({ value }, index) => (
          <EnvironmentButton key={index} value={value} />
        ))}
      <div>
        {environment === "env 1" && <h3>Make a choice</h3>}
        {buttonItems
          .filter(({ environments }) =>
            environments.some(name => name === environment)
          )
          .filter(value => value.buttonTypes === "hostingType")
          .map(({ value }, index) => (
            <HostingTypeButton key={index} value={value} />
          ))}
      </div>
    </div>
  );
};
