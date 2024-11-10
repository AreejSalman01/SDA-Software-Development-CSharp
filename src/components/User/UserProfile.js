import { Button } from "@mui/material";
import React, { useState } from "react";

import "./UserProfile.css";
import EditPrfile from "./EditProfile";
import UserOrders from "./UserOrders";

export default function UserProfile({ userProfile, setUserProfile }) {
  const [editVisibility, setEditVisibility] = useState(false);
  const [ordersVisibility, setOrdersVisibility] = useState(false);
  // const navigate = useNavigate();

  function handleOnClickEdit() {
    setOrdersVisibility(false);
    setEditVisibility(true);
  }

  function handleOnClickOrders() {
    setEditVisibility(false);
    setOrdersVisibility(true);
  }

  function LogOutHandler() {
    localStorage.removeItem("token");
    setUserProfile(null);
    // navigate("/");
  }

  console.log(userProfile);
  return (
    <div className="profile">
      <div className="navigation">
        <div>
          <h1>{`${userProfile.firstName} ${userProfile.lastName}`}</h1>
          <h2>{userProfile.email}</h2>
        </div>
        <Button
          onClick={handleOnClickEdit}
          variant="contained"
          sx={{ width: 150, height: 40 }}
        >
          Edit Profile
        </Button>

        {userProfile.role === "Customer" && (
          <Button
            onClick={handleOnClickOrders}
            variant="contained"
            sx={{ width: 150, height: 40 }}
          >
            Orders
          </Button>
        )}

        <Button
          variant="contained"
          sx={{ width: 150, height: 40 }}
          onClick={LogOutHandler}
        >
          Log out
        </Button>
      </div>

      {editVisibility && (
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
      )}
    </div>
  );
}
