import React from "react";
import styles from "./Table.module.css";

export const Table = props => {
  return (
    <div className={styles.horinzontalScroll}>
      <table>{props.children}</table>
    </div>
  );
};

const HeaderItems = ({ items }) => {
  return items
    .filter(item => item !== "title")
    .filter(item => item !== "description")
    .filter(item => item !== "environments")
    .filter(item => item !== "hostingTypes")
    .filter(item => item !== "cmsType")
    .filter(item => item !== "suppliers")

    .map((key, index) => <th key={index}>{key}</th>);
};

export const TableHead = props => {
  let header = Object.keys(props.data);

  return (
    <thead>
      <tr>
        <HeaderItems items={header} />
      </tr>
    </thead>
  );
};

export const TableRow = props => (
  <tbody>
    <tr>{props.children}</tr>
  </tbody>
);
