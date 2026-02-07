import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { useNavigate } from "react-router-dom";
import { Box, Typography, Button } from "@mui/material";
import { carouselImages as images } from "../data/images";

const Carousel = () => {
  const navigate = useNavigate();

  return (
    <Box width="100%">
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 3000 }}
        loop
        navigation
        pagination={{ clickable: true }}
        style={{ height: "calc(100vh - 64px)" }}
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <Box position="relative" width="100%" height="100%">
              <Box
                component="img"
                src={img}
                alt="banner"
                sx={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />

              <Box
                sx={{
                  position: "absolute",
                  inset: 0,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  background:
                    "linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4))",
                }}
              >
                <Typography variant="h3" fontWeight={600}>
                  Fresh Coffee
                </Typography>
                <Typography mb={2}>
                  Start your day with energy ☕
                </Typography>
                <Button
                  variant="contained"
                  onClick={() => navigate("/products")}
                >
                  Order Now
                </Button>
              </Box>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default Carousel;
