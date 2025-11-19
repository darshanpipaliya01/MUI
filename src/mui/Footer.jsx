import React from 'react';
import { Box, Grid, Typography } from '@mui/material';

function Footer() {
  return (
    <Box sx={{ 
      bgcolor: 'black', 
      color: 'white',
      padding: { xs: '30px 20px', sm: '50px' }
    }} component="footer">
      <Grid container spacing={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Box sx={{ mb: { xs: 3, sm: 0 } }}>
            <img 
              src="https://uithemez.com/i/hubfolio_HTML/digital_agency/assets/imgs/Logo-light.svg" 
              alt="Logo" 
              style={{ maxWidth: '100%', height: 'auto', marginLeft:'480px' }}
            />
          </Box>
        </Grid>
        
        <Grid item xs={12} sm={6} md={9}>
          <Typography variant="h6" sx={{
            fontSize: { xs: '24px', sm: '30px', md: '36px' },
            fontWeight: '400',
            lineHeight: '1.3',
            marginLeft:'90px',
            paddingTop:'10px',
            mb: 4
          }}>
            We hope to empower users and simplify their everyday lives.
          </Typography>
          
          <Grid sx={{marginLeft:'200px',paddingTop:'40px'}} container spacing={4}>
            <Grid item xs={12} md={6}>
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                  LOCATION
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  152 Thatcher Road St, Mahattan, NY<br />10463, US
                </Typography>
              </Box>
              
              <Box sx={{ 
                fontSize: { xs: '24px', md: '32px' },
                '& i': {
                  transition: 'color 0.3s',
                  '&:hover': {
                    color: 'primary.main',
                    cursor: 'pointer'
                  }
                }
              }}>
                <i className="fa-brands fa-x-twitter"></i>
                <i style={{ marginLeft: '10px' }} className="fa-brands fa-instagram"></i>
                <i style={{ marginLeft: '10px' }} className="fa-solid fa-basketball"></i>
                <i style={{ marginLeft: '10px' }} className="fa-brands fa-behance"></i>
                <i style={{ marginLeft: '10px' }} className="fa-brands fa-github"></i>
              </Box>
            </Grid>
            
            <Grid sx={{marginLeft:'100px'}} item xs={12} md={6}>
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>
                  INQUIRY
                </Typography>
                <Typography variant="body1" sx={{ mt: 1 }}>
                  hello@hubfolio.agency
                </Typography>
                <Typography variant="body1">
                  +0685689696
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}

export default Footer;