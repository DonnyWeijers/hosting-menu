import React, { createContext, useState } from "react";

export const HostingContext = createContext();

const HostingContextProvider = props => {
  const [environment, setEnvironment] = useState("env 1");
  const [hostingType, setHostingType] = useState("env 1 type 2");
  const [serviceType, setServiceType] = useState("env 3 type 1");
  const [enterpriseType, setEnterpriseType] = useState("High Availability");
  const [envTwoType, setEnvTwoType] = useState("env 1 type 1");
  const [cms, setCms] = useState("cms2");
  const [supplier, setSupplier] = useState("cloud supplier 1");

  return (
    <div>
      <HostingContext.Provider
        value={{
          environment,
          setEnvironment,
          hostingType,
          setHostingType,
          envTwoType,
          setEnvTwoType,
          serviceType,
          setServiceType,
          enterpriseType,
          setEnterpriseType,
          cms,
          setCms,
          supplier,
          setSupplier
        }}
      >
        {props.children}
      </HostingContext.Provider>
    </div>
  );
};

export default HostingContextProvider;
