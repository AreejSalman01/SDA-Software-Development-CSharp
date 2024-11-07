import React from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";

import ProductsDashboared from "./ProductsDashboard";
import OrdersDashBoared from "./OrdersDashboard";
import UsersDashboard from "./UsersDashboard";

export default function Dashboard(
  {
    // setBarOpen, setSnackBarMessage, setSseverity
  }
) {
  const [value, setValue] = React.useState("1");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <div>
      <Box sx={{ width: "100%", typography: "body1" }}>
        <TabContext value={value}>
          <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
            <TabList
              onChange={handleChange}
              aria-label="lab API tabs example"
              centered
            >
              <Tab label="Products" value="1" />
              <Tab label="Users" value="2" />
              <Tab label="Orders" value="3" />
            </TabList>
          </Box>
          <TabPanel value="1">
            <ProductsDashboared
              // setBarOpen={setBarOpen}
              // setSnackBarMessage={setSnackBarMessage}
              // setSseverity={setSseverity}
            />
          </TabPanel>
          <TabPanel value="2">
            <UsersDashboard />
          </TabPanel>
          <TabPanel value="3">
            <OrdersDashBoared />
          </TabPanel>
        </TabContext>
      </Box>

      {/* <Box sx={{ bgcolor: "#B7B7B7" }}>
        <TabContext value={value}>
          <StyledTabs
            value={value}
            onChange={handleChange}
            aria-label="styled tabs example"
            centered
          >
            <StyledTab label="Workflows" value="1" />
            <StyledTab label="Datasets" />
            <StyledTab label="Connections" />
          </StyledTabs>
          <Box sx={{ p: 3 }} />
          <TabPanel value="1">
            <ProductsDashboared />
          </TabPanel>{" "}
        </TabContext>
      </Box> */}
    </div>
  );
}
