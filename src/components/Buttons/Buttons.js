import React, { useContext } from "react";
import { HostingContext } from "../../contexts/HostingContext";
import styles from "./Buttons.module.css";

export const EnvironmentButton = props => {
  const { setEnvironment, environment } = useContext(HostingContext);
  return (
    <span className={styles.buttons}>
      <button
        value={props.value}
        className={environment === props.value ? styles.active : null}
        onClick={e => setEnvironment(e.target.value)}
      >
        {props.value}
      </button>
    </span>
  );
};

export const EnvTwoTypeButton = props => {
  const { envTwoType, setEnvTwoType } = useContext(HostingContext);
  return (
    <span className={styles.tabsTable}>
      <button
        value={props.value}
        className={envTwoType === props.value ? styles.active : null}
        onClick={e => setEnvTwoType(e.target.value)}
      >
        {props.value}
      </button>
    </span>
  );
};

export const HostingTypeButton = props => {
  const { hostingType, setHostingType } = useContext(HostingContext);
  return (
    <span className={styles.tabs}>
      <button
        value={props.value}
        className={hostingType === props.value ? styles.active : null}
        onClick={e => setHostingType(e.target.value)}
      >
        {props.value}
      </button>
    </span>
  );
};

export const ServiceTypeButton = props => {
  const { serviceType, setServiceType } = useContext(HostingContext);
  return (
    <span className={styles.tabsTable}>
      <button
        value={props.value}
        className={serviceType === props.value ? styles.active : null}
        onClick={e => setServiceType(e.target.value)}
      >
        {props.value}
      </button>
    </span>
  );
};

export const EnterpriseTypeButton = props => {
  const { enterpriseType, setEnterpriseType } = useContext(HostingContext);
  return (
    <span className={styles.tabsTable}>
      <button
        value={props.value}
        className={enterpriseType === props.value ? styles.active : null}
        onClick={e => setEnterpriseType(e.target.value)}
      >
        {props.value}
      </button>
    </span>
  );
};

export const CmsButton = props => {
  const { cms, setCms } = useContext(HostingContext);
  return (
    <span className={styles.tabsTable}>
      <button
        value={props.value}
        className={cms === props.value ? styles.active : null}
        onClick={e => setCms(e.target.value)}
      >
        {props.value}
      </button>
    </span>
  );
};

export const SupplierButton = props => {
  const { supplier, setSupplier } = useContext(HostingContext);
  return (
    <span className={styles.tabsTable}>
      <button
        value={props.value}
        className={supplier === props.value ? styles.active : null}
        onClick={e => setSupplier(e.target.value)}
      >
        {props.value}
      </button>
    </span>
  );
};
