import React from 'react'
import { Box, Typography } from "@mui/material";
const Footer = () => {
    return (
        <Box sx={{p:3, textAlign:'center', borderTop: '1px solid', borderColor: 'divider', mt: 4}}>
            <Typography color="text.secondary">© 2026 Evofy · Built by Winol Fernandes</Typography>
        </Box>
     );
}
export default Footer;
