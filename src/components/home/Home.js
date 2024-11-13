
import Hero from "../Hero/Hero";
import "./Home.css";
import Apple from "../../Images/apple.png";
import Huawei from "../../Images/huawei.png";
import Samsung from "../../Images/samsung.png";
import { Button, createTheme, ThemeProvider } from "@mui/material";
import { Link } from "react-router-dom";

export default function Home({theme}) {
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
        <div className="brands">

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
        </div>
      </div>
    </div>
  );
}
