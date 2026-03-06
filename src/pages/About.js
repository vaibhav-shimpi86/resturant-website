import React from "react";
import Layout from './../components/Layout/Layout';
import { Box, Typography } from "@mui/material";


const About = () => {
  return (
    <Layout>
      <Box sx={{
        my:15,
        textAlign: "center",
        p: 2,
        "& h4": {
          fontWeight: 'bold',
          my: 2,
          fontSize: '2 rem',
        },
        "& p": {
          textAlign: "justify",
         },
        "@media (max-width:600px)":{
          mt: 0,
          "& h4": {
            fontSize: '1.5 rem',
          },
        },
      }}
      >
          <Typography variant="h4">
            Welcome To My Resturant
          </Typography>
          <p>
            Welcome to My Resturant, where great taste meets warm hospitality.
            We are dedicated to serving freshly prepared, high-quality dishes made
            from carefully selected ingredients and authentic recipes. Our menu 
            offers a delightful variety of flavors, from traditional favorites
            to modern specialties, ensuring there is something for everyone to 
            enjoy. Every dish is crafted with passion and attention to detail to 
            give you a memorable dining experience.
          </p>
          <br />
          <p>
            At My Resturant, we believe food is not just a meal 
            but a celebration of togetherness. Whether you are visiting with
            family, friends, or colleagues, our comfortable ambiance and friendly
            service create the perfect setting for every occasion. Your satisfaction 
            is our top priority, and we strive to make every visit special, delicious,
            and worth remembering.
          </p>
      </Box>
    </Layout>
  );
};

export default About;
