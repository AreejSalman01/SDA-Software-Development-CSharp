import React, { useState, useEffect } from "react";
import TextField from "@mui/material/TextField";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import axios from "axios";
import InputAdornment from "@mui/material/InputAdornment";
import Button from "@mui/material/Button";

import "./CreateProductForm.css";
import { CircularProgress } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function ({ product }) {
  //   console.log(product);
  const [productInfo, setProductInfo] = useState({
    //     productName: null,
    //     price: null,
    //     stockQuantity: null,
    // imageUrl: null,
    // storageCapacity: null,
    // color: null,
    // network: null,
    // screenSize: null,
    // operatingSystem: null
  });
  const navigator = useNavigate();

  function onChangeHandle(event) {
    console.log(event.target.value);
    if (event.target.value === "")
      setProductInfo({ ...productInfo, [event.target.name]: null });
    else
      setProductInfo({
        ...productInfo,
        [event.target.name]: event.target.value,
      });
  }

  console.log(productInfo);

  //fetch brands
  const [brandsList, setBrandsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const url = "https://sharpers-project.onrender.com/api/v1/brands";

  function fetchBrands() {
    axios
      .get(url)
      .then((response) => {
        setLoading(false);
        setBrandsList(response.data);
        // console.log(response.data);
        // console.log(response);
      }) //successfull fetch
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }

  useEffect(() => {
    fetchBrands();
  }, []);

  function editHandler() {
    const updateUrl = `https://sharpers-project.onrender.com/api/v1/products/${product.productId}`;
    const token = localStorage.getItem("token");

    axios
      .put(updateUrl, productInfo, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then((response) => {
        // setSnackBarMsg("Product Updated Successfully!.");
        // setSeverity("success");
        // setOpen(true);
        navigator("/dashboard");
        console.log(response);
      })
      .catch((error) => {
        console.log(error);
        // setSnackBarMsg("Error Updating the product");
        // setSeverity("error");
        // setOpen(true);
      });
  }

  if (loading) {
    return (
      <div className="load">
        <CircularProgress disableShrink />
      </div>
    );
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  return (
    <div style={{ marginTop: "5%" }}>
      <p>
        <div className="popup-inner">
          <h3>{product.productName}</h3>
          <TextField
            variant="outlined"
            name="ProductName"
            label="Product Name"
            defaultValue={product.productName}
            sx={{ m: 1, width: "220px" }}
            onChange={onChangeHandle}
          />
          <TextField
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">SAR</InputAdornment>
                ),
              },
            }}
            type="number"
            variant="outlined"
            name="price"
            label="Product Price"
            sx={{ m: 1, width: "220px" }}
            onChange={onChangeHandle}
            defaultValue={product.price}
          />
          <TextField
            variant="outlined"
            name="ImageUrl"
            label="Image"
            sx={{ m: 1, width: "220px" }}
            onChange={onChangeHandle}
            defaultValue={product.imageUrl}
          />
          <TextField
            variant="outlined"
            name="color"
            label="Color"
            sx={{ m: 1, width: "220px" }}
            onChange={onChangeHandle}
            defaultValue={product.color}
          />
          <TextField
            variant="outlined"
            name="StockQuantity"
            label="Stock Quantity"
            type="number"
            sx={{ m: 1, width: "220px" }}
            onChange={onChangeHandle}
            defaultValue={product.stockQuantity}
          />
          <TextField
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">Inches</InputAdornment>
                ),
              },
            }}
            type="number"
            variant="outlined"
            name="screenSize"
            label="Screen Size"
            sx={{ m: 1, width: "220px" }}
            onChange={onChangeHandle}
            defaultValue={product.screenSize}
          />
          <FormControl labelId="formcontrol" sx={{ m: 1, width: "220px" }}>
            <InputLabel id="demo-simple-select-label">
              Operating System
            </InputLabel>
            <Select
              labelId="demo-simple-select-label"
              name="operatingSystem"
              value={productInfo.operatingSystem}
              label="perating System"
              onChange={onChangeHandle}
              defaultValue={product.operatingSystem}
              style={{ textAlign: "left" }}
            >
              <MenuItem value="Android">Android</MenuItem>
              <MenuItem value="iOS">iOS</MenuItem>
              <MenuItem value="HarmonyOS">HarmonyOS</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </Select>
          </FormControl>
          <FormControl sx={{ m: 1, width: "220px" }}>
            <InputLabel id="demo-simple-select-label">
              Storage Capacity
            </InputLabel>
            <Select
              labelId="demo-simple-select-label"
              name="storageCapacity"
              value={productInfo.storageCapacity}
              label="Storage Capacity"
              onChange={onChangeHandle}
              defaultValue={product.storageCapacity}
              style={{ textAlign: "left" }}
            >
              <MenuItem value="32 GB">32 GB</MenuItem>
              <MenuItem value="64 GB">64 GB</MenuItem>
              <MenuItem value="128 GB">128 GB</MenuItem>
              <MenuItem value="256 GB">256 GB</MenuItem>
              <MenuItem value="512 GB">512 GB</MenuItem>
              <MenuItem value="1 TB">1 TB</MenuItem>
            </Select>
          </FormControl>
          <FormControl sx={{ m: 1, width: "220px" }}>
            <InputLabel id="demo-simple-select-label">Network</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              name="network"
              value={productInfo.network}
              label="Network"
              onChange={onChangeHandle}
              defaultValue={product.network}
              style={{ textAlign: "left" }}
            >
              <MenuItem value={"3G"}>3G</MenuItem>
              <MenuItem value={"4G (LTE)"}>4G&nbsp;(LTE)</MenuItem>
              <MenuItem value={"5G"}>5G</MenuItem>
            </Select>
          </FormControl>
          <FormControl sx={{ m: 1, width: "220px" }}>
            <InputLabel id="demo-simple-select-label">Brand</InputLabel>
            <Select
              labelId="demo-simple-select-label"
              name="BrandId"
              value={productInfo.BrandId}
              label="Brand"
              onChange={onChangeHandle}
              defaultValue={product.brand.brandId}
              style={{ textAlign: "left" }}
            >
              {brandsList.map((brand) => {
                return (
                  <MenuItem key={brand.brandId} value={brand.brandId}>
                    {brand.brandName}
                  </MenuItem>
                );
              })}
            </Select>
          </FormControl>
          <br />

          {/* <button type="submit">Login</button> */}
          {/* <button onClick={props.toggle}>Close</button> */}
          <div className="add-btn">
            <Button
              style={{
                borderRadius: 30,
                backgroundColor: "#000B58",
                color: "white",
              }}
              variant="contained"
              onClick={editHandler}
            >
              Save
            </Button>
          </div>
        </div>
      </p>
    </div>
  );
}
