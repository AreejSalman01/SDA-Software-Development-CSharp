import Hero from "../Hero/Hero";
import "./Home.css";
import Apple from "../../Images/apple.png";
import Huawei from "../../Images/huawei.png";
import Samsung from "../../Images/samsung.png";
import { Button, createTheme, ThemeProvider } from "@mui/material";
import { Link } from "react-router-dom";
import Reccomended from "./Reccomended";

export default function Home({
  theme,
  cartList,
  setCartList,
  wishList,
  setWishList,
  setBarOpen,
  setSnackBarMessage,
  setSseverity,
  product,
  error,
  loading,
  userProfile
}) {
  return (
    <div>
      <Hero />
      <div>
        {/* <h2>Shop By Brand</h2>
        <div className="brands">
          <Button>
            <img src={Apple} />
          </Button>

          <Button>
            <img src={Huawei} />
          </Button>

          <Button>
            <img src={Samsung} />
          </Button> */}
          {userProfile && userProfile.role === "Admin" ? (
              ""
            ) :(
        <div className="brands" >
          <Reccomended
            product={product}
            cartList={cartList}
            setCartList={setCartList}
            wishList={wishList}
            setWishList={setWishList}
            theme={theme}
            setBarOpen={setBarOpen}
            setSnackBarMessage={setSnackBarMessage}
            setSseverity={setSseverity}
            error={error}
            loading={loading}
          />

          <ThemeProvider theme={theme}>
            <Link to="/products" style={{ marginTop: 11 }}>
              <Button
                style={{ borderRadius: 20 }}
                color="blue"
                variant="contained"
              >
                View All smartphones
              </Button>
            </Link>
          </ThemeProvider>
        </div>)}
      </div>
    </div>
  );
}
