

import React from 'react';
import { Box, Grid } from '@mui/material';

const ThreeImageSection = () => {
  return (
    <Grid container spacing={2} justifyContent="center" alignItems="center">
      {/* Image 1 */}
      <Grid sx={{display:'flex'}} item xs={12} sm={4} md={4}>
        <Box
          component="img"
          sx={{
            width: '50%',
            height: 'auto',
            boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
            display: 'block'
          }}
          alt="Description of image 1"
          src="https://uithemez.com/i/hubfolio_HTML/inner_pages/assets/imgs/services/img1.jpg" 
        />

      {/* Image 2 */}
      <Grid item xs={12} sm={4} md={4}>
        <Box
          component="img"
          sx={{
            width: '100%',
            height: 'auto',
            boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
            display: 'block'
          }}
          alt="Description of image 2"
          src="https://uithemez.com/i/hubfolio_HTML/inner_pages/assets/imgs/services/img2.jpg" 
        />
      </Grid>
      </Grid>

      {/* Image 3 */}
      <Grid item xs={12} sm={4} md={4}>
        <Box
          component="img"
          sx={{
            width: '100%',
            height: 'auto',
            boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
            display: 'block'
          }}
          alt="Description of image 3"
          src="https://uithemez.com/i/hubfolio_HTML/inner_pages/assets/imgs/portfolio/project/3.jpg" 
        />
      </Grid>
    </Grid>
  );
};

export default ThreeImageSection;


