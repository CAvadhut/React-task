import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  Typography,
  Box,
  MenuItem,
} from "@mui/material";

const ProductTable = () => {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    document.body.style.overflowX = "hidden";
  }, []);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res?.json())
      .then((data) => setProducts(data));
  }, []);

  const categories = ["all", ...new Set(products.map((p) => p?.category))];
  console.log(products, "categories");

  const filtered = products?.filter((p) => {
    const matchSearch = p?.title?.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === "all" || p?.category === category;
    return matchSearch && matchCategory;
  });
  const handleDelete = (id) => {
    const updated = products?.filter((p) => p.id !== id);
    setProducts(updated);
  };
  const handleUpdate = (product) => {
    console.log("Updated product:", product);
    alert("Updated: " + product?.title);
  };

  return (
    <Box sx={{ minHeight: "100vh", background: "#f0f0f0", p: 3 }}>
      <Box sx={{ display: "flex", gap: 2, mb: 3 }}>
        <TextField
          fullWidth
          label="Search Product"
          value={search}
          onChange={(e) => setSearch(e?.target?.value)}
        />

        <TextField
          select
          label="Category"
          value={category}
          onChange={(e) => setCategory(e?.target?.value)}
          sx={{ width: 200 }}
        >
          {categories?.map((cat) => (
            <MenuItem key={cat} value={cat}>
              {cat}
            </MenuItem>
          ))}
        </TextField>
      </Box>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 3,
          justifyContent: "center",
        }}
      >
        {filtered.map((product) => (
          <Card
            key={product?.id}
            sx={{
              width: 260,
              height: 420,
              display: "flex",
              flexDirection: "column",
              p: 1,
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
          >
            <Box
              sx={{
                height: 160,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#fafafa",
                p: 2,
              }}
            >
              <img
                src={product?.image}
                alt={product?.title}
                style={{
                  maxHeight: "100%",
                  maxWidth: "100%",
                  objectFit: "contain",
                }}
              />
            </Box>

            <CardContent sx={{ flexGrow: 1 }}>
              <Typography variant="h6" noWrap>
                {product?.title}
              </Typography>

              <Typography color="text.secondary">
                {product?.category}
              </Typography>

              <Typography variant="h6" color="primary">
                ₹ {product?.price}
              </Typography>

              <Typography variant="body2">
                {product?.description.slice(0, 60)}...
              </Typography>
            </CardContent>

            <CardActions>
              <Button onClick={() => setSelected(product)}>View</Button>
              <Button onClick={() => handleUpdate(product)}>Update</Button>

              <Button color="error" onClick={() => handleDelete(product?.id)}>
                Delete
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>

      <Dialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Product Details</DialogTitle>
        <DialogContent>
          {selected && (
            <>
              <Typography>
                <b>Title:</b> {selected?.title}
              </Typography>
              <Typography>
                <b>Price:</b> ₹ {selected?.price}
              </Typography>
              <Typography>
                <b>Rating:</b> {selected?.rating?.rate || "N/A"} (
                {selected?.rating?.count || 0} reviews)
              </Typography>

              <Box
                sx={{
                  height: 200,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#fafafa",
                  my: 2,
                }}
              >
                <img
                  src={selected?.image}
                  alt={selected?.title}
                  style={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "contain",
                  }}
                />
              </Box>

              <Typography>
                <b>Category:</b> {selected?.category}
              </Typography>
              <Typography>
                <b>Description:</b> {selected?.description}
              </Typography>
            </>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ProductTable;
