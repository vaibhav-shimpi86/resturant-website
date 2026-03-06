import React from 'react'
import Layout from './../components/Layout/Layout';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import EmailIcon from '@mui/icons-material/Email';
import CallIcon from '@mui/icons-material/Call';
import { Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';

const Contact = () => {
  return (
    <Layout>
      <Box sx={{my: 5, ml: 10, mr:10, "& h4": {fontWeight: "bold", mb: 2} }}>
        <Typography variant="h4">
          Contact My Resturant
        </Typography>
        <p>
          For reservation, home delivery, catering orders, or any inquiries,
          please feel free to contact My Resturant. Our team is always happy 
          to assist you with table bookings, party arrangements, and special 
          requests. You can reach us by phone, email, or by visiting us during
          our working hours. We look forward to serving you and making Your 
          dining experience enjoyable and memorable.
        </p>
      </Box>
      <Box sx={{m: 3, width: "600px", ml: 10, "@media (max-width:600px)": {
        width: "250px",
      },
      }}
      >
        <TableContainer component={Paper}>
          <Table aria-label="contact table">
            <TableHead>
              <TableRow>
                  <TableCell sx={{bgcolor:'black',color:'white',}} align="center">
                    Contact Details
                  </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>
                    <SupportAgentIcon  sx={{color:'red', pt: 1}}/> 1800-00-0000 (TollFree)
                </TableCell>
              </TableRow>

                <TableRow>
                  <TableCell>
                    <EmailIcon  sx={{color:'skyblue', pt: 1}}/> help@myrest.com
                </TableCell>
                </TableRow>

                <TableRow>
                  <TableCell>
                    <CallIcon  sx={{color:'green', pt: 1}}/> 1234567890
                </TableCell>
                </TableRow>

            </TableBody>
          </Table>

        </TableContainer>
      </Box>
    </Layout>
  );
};

export default Contact;


