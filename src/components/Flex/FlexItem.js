import React from "react";
import styles from "./Flex.module.css";

export const FlexItem = props => {
  return (
    <div className={styles.col}>
      <h4 className={styles.title}>{props.title}</h4>
      <p className={styles.description}>{props.description}</p>
    </div>
  );
};
