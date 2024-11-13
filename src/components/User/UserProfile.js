import { Button, IconButton } from "@mui/material";
import React, { useState } from "react";
import LogoutIcon from "@mui/icons-material/Logout";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";

import "./UserProfile.css";
import EditPrfile from "./EditProfile";
import UserOrders from "./UserOrders";
import logout from "../../Images/logout.png";
import { WidthFull } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function UserProfile({
  userProfile,
  setUserProfile,
  LogOutHandler,
}) {
  const [editVisibility, setEditVisibility] = useState(false);
  const [ordersVisibility, setOrdersVisibility] = useState(false);
  const navigate = useNavigate();

  // const navigate = useNavigate();

  function handleOnClickEdit() {
    setOrdersVisibility(false);
    setEditVisibility(true);
  }

  function handleOnClickOrders() {
    setEditVisibility(false);
    setOrdersVisibility(true);
  }

  // function LogOutHandler() {
  //   localStorage.removeItem("token");
  //   setUserProfile(null);
  //   // navigate("/");
  // }

  const [value, setValue] = React.useState("");

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  console.log(userProfile);
  return (
    <div className="profile">
      <div className="navigation">
        <div>
          <h3>Welcome {`${userProfile.firstName} ${userProfile.lastName}`}</h3>
          <h6> {userProfile.email}</h6>
        </div>
        {/* <Button
          onClick={handleOnClickEdit}
          variant="outlined"
          sx={{ width: 150, height: 40 }}
        >
          Edit Profile
        </Button>
        <br />
        {userProfile.role === "Customer" && (
          <Button
            onClick={handleOnClickOrders}
            variant="outlined"
            sx={{ width: 150, height: 40 }}
          >
            Orders
          </Button>
        )}
        <br />

        <Button
          variant="outlined"
          sx={{ width: 150, height: 40, color: "red" }}
          onClick={LogOutHandler}
        >
          <img src={logout} style={{ width: "30px", height: "30px" }} />
          Log Out
        </Button> */}
      </div>

      {/* {editVisibility && (
        <div>
          <EditPrfile
            userProfile={userProfile}
            setUserProfile={setUserProfile}
          />
        </div>
      )}

      {ordersVisibility && (
        <div>
          <UserOrders userProfile={userProfile} />
        </div>
      )} */}

      <Box
        sx={{
          flexGrow: 1,
          bgcolor: "background.paper",
          display: "flex",
          height: "100%",
        }}
        // sx={{ height: "100%", typography: "body1" }}
      >
        <TabContext value={value}>
          <Box sx={{ borderRight: 1, borderColor: "divider" }}>
            <TabList
              onChange={handleChange}
              aria-label="lab API tabs example"
              orientation="vertical"
            >
              <Tab label="Edit Profile" value="1" sx={{ fontSize: 15 }} />

              {userProfile.role === "Customer" && (
                <Tab label="View Orders" value="2" sx={{ fontSize: 15 }} />
              )}

              <Tab
                label="Log Out"
                value="3"
                onClick={LogOutHandler}
                icon={<LogoutIcon />}
                sx={{ fontSize: 15 }}
              />
            </TabList>
          </Box>
          <TabPanel value="1">
            <div>
              <EditPrfile
                userProfile={userProfile}
                setUserProfile={setUserProfile}
              />
            </div>
          </TabPanel>
          <TabPanel value="2">
            <div>
              <UserOrders userProfile={userProfile} />
            </div>
          </TabPanel>
          <TabPanel value="3"></TabPanel>
        </TabContext>
      </Box>
    </div>
  );
}
