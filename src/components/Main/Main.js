import React, { useContext } from "react";
import { HostingContext } from "../../contexts/HostingContext";
import {
  CmsButton,
  SupplierButton,
  EnvTwoTypeButton,
  ServiceTypeButton,
  EnterpriseTypeButton
} from "../Buttons/index";
import {
  mailOptionsTable,
  serverOptionsTable,
  awsOptionsTable,
  storageOptionsTable,
  backupOptionsTable,
  cmsConfigurationTable,
  basicHostingOptions,
  buttonItems,
  pageContent
} from "../../data/hostingData";
import { Table, TableHead, TableRow } from "../Table/index";
import styles from "./Main.module.css";
import { FlexContainer, FlexItem, TextSection } from "../Flex/index";

export const Main = () => {
  const {
    environment,
    hostingType,
    cms,
    supplier,
    envTwoType,
    enterpriseType,
    serviceType
  } = useContext(HostingContext);

  return (
    <>
      {environment === "env 1" && (
        <div>
          {hostingType !== "env 1 type 3" && (
            <div>
              <FlexContainer>
                {pageContent
                  .filter(({ environments }) =>
                    environments.some(name => name === environment)
                  )
                  .filter(({ hostingTypes }) =>
                    hostingTypes.some(name => name === hostingType)
                  )
                  .map(({ title, description }, index) => (
                    <FlexItem
                      key={index}
                      title={title}
                      description={description}
                    />
                  ))}
              </FlexContainer>
            </div>
          )}

          {hostingType === "env 1 type 1" && (
            <div className={styles.greyBackground}>
              <div className={styles.centerButtons}>
                {buttonItems
                  .filter(value => value.buttonTypes === "cms")
                  .map(({ value }, index) => (
                    <CmsButton
                      className={styles.centerButtons}
                      key={index}
                      value={value}
                    />
                  ))}
              </div>
              <div className={styles.tableSection}>
                <h1>Technical specifications</h1>
                <h4>env 1 type 1 options</h4>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet posuere lectus. Nulla facilisi. Sed varius, elit non tincidunt laoreet, nulla est fermentum justo, vel malesuada neque magna et lorem. Integer convallis, est ut vestibulum accumsan, ipsum mi ornare velit, non fringilla ipsum lectus nec odio.
                </p>
                <Table>
                  <TableHead data={basicHostingOptions[0]} />
                  {basicHostingOptions
                    .filter(({ cmsType }) => cmsType.some(name => name === cms))
                    .map(({ Name, Kenmerken, Price }, index) => (
                      <TableRow key={index}>
                        <td>{Name}</td>
                        <td>{Kenmerken}</td>
                        <td>{Price}</td>
                      </TableRow>
                    ))}
                </Table>
              </div>
            </div>
          )}

          {hostingType === "env 1 type 2" && (
            <div className={styles.greyBackground}>
              <div className={styles.centerButtons}>
                {buttonItems
                  .filter(value => value.buttonTypes === "cms")
                  .map(({ value }, index) => (
                    <CmsButton
                      className={styles.centerButtons}
                      key={index}
                      value={value}
                    />
                  ))}
              </div>
              <div className={styles.tableSection}>
                <h1>Technical specifications</h1>
                <h4>CMS configurations</h4>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet posuere lectus. Nulla facilisi. Sed varius, elit non tincidunt laoreet, nulla est fermentum justo, vel malesuada neque magna et lorem. Integer convallis, est ut vestibulum accumsan, ipsum mi ornare velit, non fringilla ipsum lectus nec odio.
                </p>
                <Table>
                  <TableHead data={cmsConfigurationTable[0]} />
                  {cmsConfigurationTable
                    .filter(({ cmsType }) => cmsType.some(name => name === cms))
                    .map(({ Name, Vereist, Optioneel }, index) => (
                      <TableRow key={index}>
                        <td>{Name}</td>
                        <td>{Vereist}</td>
                        <td>{Optioneel}</td>
                      </TableRow>
                    ))}
                </Table>

                <h4>Server options</h4>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet posuere lectus. Nulla facilisi. Sed varius, elit non tincidunt laoreet, nulla est fermentum justo, vel malesuada neque magna et lorem. Integer convallis, est ut vestibulum accumsan, ipsum mi ornare velit, non fringilla ipsum lectus nec odio.
                </p>
                <Table>
                  <TableHead data={serverOptionsTable[0]} />
                  {serverOptionsTable
                    .filter(({ cmsType }) => cmsType.some(name => name === cms))
                    .map(({ Name, CPU, Storage, Ram, Price }, index) => (
                      <TableRow key={index}>
                        <td>{Name}</td>
                        <td>{CPU}</td>
                        <td>{Storage}</td>
                        <td>{Ram}</td>
                        <td>{Price}</td>
                      </TableRow>
                    ))}
                </Table>
              </div>

              <div className={styles.marginTop}>
                <div className={styles.centerButtons}>
                  {buttonItems
                    .filter(value => value.buttonTypes === "supplier")
                    .map(({ value }, index) => (
                      <SupplierButton key={index} value={value} />
                    ))}
                </div>
              </div>
              <div className={styles.tableSection}>
                <h1>Additional options</h1>
                <h4>Mail options</h4>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet posuere lectus. Nulla facilisi. Sed varius, elit non tincidunt laoreet, nulla est fermentum justo, vel malesuada neque magna et lorem. Integer convallis, est ut vestibulum accumsan, ipsum mi ornare velit, non fringilla ipsum lectus nec odio.
                </p>
                <Table>
                  <TableHead data={mailOptionsTable[0]} />
                  {mailOptionsTable
                    .filter(({ suppliers }) =>
                      suppliers.some(name => name === supplier)
                    )
                    .map(({ Name, Emails, Validaties, Price }, index) => (
                      <TableRow key={index}>
                        <td>{Name}</td>
                        <td>{Emails}</td>
                        <td>{Validaties}</td>
                        <td>{Price}</td>
                      </TableRow>
                    ))}
                </Table>

                <h4>Backup options</h4>
                <p>
                OLorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet posuere lectus. Nulla facilisi. Sed varius, elit non tincidunt laoreet, nulla est fermentum justo, vel malesuada neque magna et lorem. Integer convallis, est ut vestibulum accumsan, ipsum mi ornare velit, non fringilla ipsum lectus nec odio.
                </p>
                <Table>
                  <TableHead data={backupOptionsTable[0]} />
                  {backupOptionsTable
                    .filter(({ suppliers }) =>
                      suppliers.some(name => name === supplier)
                    )
                    .map(({ Name, Aantal, Herstel, Price }, index) => (
                      <TableRow key={index}>
                        <td>{Name}</td>
                        <td>{Aantal}</td>
                        <td>{Herstel}</td>
                        <td>{Price}</td>
                      </TableRow>
                    ))}
                </Table>

                <h4>Storage options</h4>
                <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet posuere lectus. Nulla facilisi. Sed varius, elit non tincidunt laoreet, nulla est fermentum justo, vel malesuada neque magna et lorem. Integer convallis, est ut vestibulum accumsan, ipsum mi ornare velit, non fringilla ipsum lectus nec odio.
                </p>
                <Table>
                  <TableHead data={storageOptionsTable[0]} />
                  {storageOptionsTable
                    .filter(({ suppliers }) =>
                      suppliers.some(name => name === supplier)
                    )
                    .map(({ Name, Aantal, Type, Price }, index) => (
                      <TableRow key={index}>
                        <td>{Name}</td>
                        <td>{Aantal}</td>
                        <td>{Type}</td>
                        <td>{Price}</td>
                      </TableRow>
                    ))}
                </Table>
                {supplier === 'cloud supplier 1' &&
                <div>
                  <h4>Cloud vendor options</h4>
                  <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur sit amet posuere lectus. Nulla facilisi. Sed varius, elit non tincidunt laoreet, nulla est fermentum justo, vel malesuada neque magna et lorem. Integer convallis, est ut vestibulum accumsan, ipsum mi ornare velit, non fringilla ipsum lectus nec odio.
                  </p>
                  <Table>
                    <TableHead data={awsOptionsTable[0]} />
                    {awsOptionsTable
                      .filter(({ suppliers }) =>
                        suppliers.some(name => name === supplier)
                      )
                      .map(({ Name, Price, Omschrijving }, index) => (
                        <TableRow key={index}>
                          <td>{Name}</td>
                          <td>{Omschrijving}</td>
                          <td>{Price}</td>
                        </TableRow>
                      ))}
                  </Table>
                </div>
                }
              </div>
            </div>
          )}

          {hostingType === "env 1 type 3" && (
            <div>
              <div className={styles.flatTextSection}>
                <h1>{environment}</h1>
                {pageContent
                  .filter(({ environments }) =>
                    environments.some(name => name === environment)
                  )
                  .filter(({ hostingTypes }) =>
                    hostingTypes.some(name => name === hostingType)
                  )
                  .filter(({ enterpriseTypes }) =>
                    enterpriseTypes.some(name => name === "introText")
                  )
                  .map(({ title, description }, index) => (
                    <TextSection
                      key={index}
                      title={title}
                      description={description}
                    />
                  ))}
              </div>

              <div className={styles.greyBackground}>
                <div className={styles.centerButtons}>
                  {buttonItems
                    .filter(value => value.buttonTypes === "enterpriseType")
                    .map(({ value }, index) => (
                      <EnterpriseTypeButton key={index} value={value} />
                    ))}
                </div>
                <div className={styles.flatBoxTextSection}>
                  <h1>Cluster options</h1>
                  {pageContent
                    .filter(({ environments }) =>
                      environments.some(name => name === environment)
                    )
                    .filter(({ hostingTypes }) =>
                      hostingTypes.some(name => name === "env 1 type 3")
                    )
                    .filter(({ enterpriseTypes }) =>
                      enterpriseTypes.some(name => name === enterpriseType)
                    )
                    .map(({ title, description }, index) => (
                      <TextSection
                        key={index}
                        title={title}
                        description={description}
                      />
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {environment === "env 2" && (
        <div>
          <div className={styles.flatTextSection}>
            <h1>{environment}</h1>
            {pageContent
              .filter(({ environments }) =>
                environments.some(name => name === environment)
              )
              .filter(({ envTwoTypes }) =>
                envTwoTypes.some(name => name === "introText")
              )
              .map(({ title, description }, index) => (
                <TextSection
                  key={index}
                  title={title}
                  description={description}
                />
              ))}
          </div>

          <div className={styles.greyBackground}>
            <div className={styles.centerButtons}>
              {buttonItems
                .filter(value => value.buttonTypes === "envTwoType")
                .map(({ value }, index) => (
                  <EnvTwoTypeButton key={index} value={value} />
                ))}
            </div>
            <div className={styles.flatBoxTextSection}>
              <h1>env 2 options</h1>
              {pageContent
                .filter(({ environments }) =>
                  environments.some(name => name === environment)
                )
                .filter(({ envTwoTypes }) =>
                  envTwoTypes.some(name => name === envTwoType)
                )
                .map(({ title, description }, index) => (
                  <TextSection
                    key={index}
                    title={title}
                    description={description}
                  />
                ))}
            </div>
          </div>
        </div>
      )}

      {environment === "env 3" && (
        <div>
          <div className={styles.flatTextSection}>
            <h1>{environment}</h1>
            {pageContent
              .filter(({ environments }) =>
                environments.some(name => name === environment)
              )
              .filter(({ servicesTypes }) =>
                servicesTypes.some(name => name === "introText")
              )
              .map(({ title, description }, index) => (
                <TextSection
                  key={index}
                  title={title}
                  description={description}
                />
              ))}
          </div>

          <div className={styles.greyBackground}>
            <div className={styles.centerButtons}>
              {buttonItems
                .filter(value => value.buttonTypes === "serviceType")
                .map(({ value }, index) => (
                  <ServiceTypeButton key={index} value={value} />
                ))}
            </div>
            <div className={styles.flatBoxTextSection}>
              <h1>Service options</h1>
              {pageContent
                .filter(({ environments }) =>
                  environments.some(name => name === environment)
                )
                .filter(({ servicesTypes }) =>
                  servicesTypes.some(name => name === serviceType)
                )
                .map(({ title, description }, index) => (
                  <TextSection
                    key={index}
                    title={title}
                    description={description}
                  />
                ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
