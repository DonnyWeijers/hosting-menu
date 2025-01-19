import React, { useContext } from "react";
import styles from "./Flex.module.css";
import { HostingContext } from "../../contexts/HostingContext";

export const FlexContainer = props => {
  const { hostingType } = useContext(HostingContext);
  return (
    <div className={styles.wrap}>
      <div className={styles.colHead}>
        <h1 className={styles.flexTitle}>Features of {hostingType}</h1>
      </div>
      {props.children}
    </div>
  );
};
