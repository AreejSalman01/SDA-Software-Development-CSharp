
import Hero from "../Hero/Hero";
import "./Home.css";
import apple from "../../Images/apple.png";
import huawei from "../../Images/huawei.png";
import samsung from "../../Images/samsung.png";
import { Button, createTheme, ThemeProvider } from "@mui/material";

export default function Home() {
  const { palette } = createTheme();
  const { augmentColor } = palette;
  const createColor = (mainColor) =>
    augmentColor({ color: { main: mainColor } });
  const theme = createTheme({
    palette: {
      blue: createColor("#000B58"),
      apple: createColor("#5DBA40"),
      steelBlue: createColor("#5C76B7"),
      violet: createColor("#BC00A3"),
    },
  });

  return (
    <div>
      <Hero />
      <div>
        <h2>Shop By Brand</h2>
        <div className="brands">
          <Button>
            <img src={apple} />
          </Button>

          <Button>
            <img src={huawei} />
          </Button>

          <Button>
            <img src={samsung} />
          </Button>

          <ThemeProvider theme={theme}>
            <Button
              style={{ borderRadius: 25 }}
              color="blue"
              variant="contained"
            >
              View All smartphones
            </Button>
          </ThemeProvider>
        </div>
      </div>
    </div>
  );
}
