import React from 'react'
import {
    Box,
    Link,
    Typography,
    
  } from "@mui/material";
const Footer = () => {
    return ( 
        <Box sx={{p:3, textAlign:'center'}}>
            <Typography>© {new Date().getFullYear()} Evofy — Event Management System. All rights reserved. </Typography>
        </Box>
     );
}
 
export default Footer;