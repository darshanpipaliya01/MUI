// import React from 'react';
// import { Box, Typography, Button, Container } from '@mui/material';

// const HeroSection = () => {
//   return (
//     <Box
//       sx={{
//         backgroundImage: 'url(	https://uithemez.com/i/hubfolio_HTML/inner_pages/assets/imgs/portfolio/project/2.jpg)', // Replace with your image path
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//         color: 'white',
//         minHeight: '400px', 
//         display: 'flex',
//         alignItems: 'center',
//         justifyContent: 'center',
//         textAlign: 'center',
//         padding: 4,
//       }}
//     >
//       <Container maxWidth="md">
//         <Typography variant="h2" component="h1" gutterBottom>
//           Welcome to Our Website
//         </Typography>
//         <Typography variant="h5" component="p" sx={{ mb: 4 }}>
//           Discover amazing things and explore our services.
//         </Typography>
//         <Button variant="contained" color="primary" size="large" sx={{ mr: 2 }}>
//           Learn More
//         </Button>
//         <Button variant="outlined" color="inherit" size="large">
//           Contact Us
//         </Button>
//       </Container>
//     </Box>
//   );
// };

// export default HeroSection;

import React from 'react';
import { Box, Typography, Button, Container, useTheme, useMediaQuery } from '@mui/material';

const Hero = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));

  return (
    <Box
      sx={{
        backgroundImage: 'url(https://uithemez.com/i/hubfolio_HTML/inner_pages/assets/imgs/portfolio/project/2.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        color: 'white',
        minHeight: {
          xs: '300px', 
          sm: '400px', 
          md: '500px', 
          lg: '600px'  
        },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 2,
        position: 'relative',
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          zIndex: 1
        }
      }}
    >
      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
        <Typography 
          variant={isMobile ? 'h3' : 'h2'} 
          component="h1" 
          gutterBottom
          sx={{
            fontWeight: 700,
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            fontSize: {
              xs: '2rem',
              sm: '2.5rem',
              md: '3rem'
            }
          }}
        >
          Welcome to Our Website
        </Typography>
        <Typography 
          variant={isMobile ? 'h6' : 'h5'} 
          component="p" 
          sx={{ 
            mb: 4,
            textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
            fontSize: {
              xs: '1rem',
              sm: '1.25rem',
              md: '1.5rem'
            }
          }}
        >
          Discover amazing things and explore our services.
        </Typography>
        <Box sx={{
          display: 'flex',
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'center',
          gap: 2
        }}>
          <Button 
            variant="contained" 
            color="primary" 
            size={isMobile ? 'medium' : 'large'}
            fullWidth={isMobile}
          >
            Learn More
          </Button>
          <Button 
            variant="outlined" 
            color="inherit" 
            size={isMobile ? 'medium' : 'large'}
            fullWidth={isMobile}
            sx={{
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)'
              }
            }}
          >
            Contact Us
          </Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Hero;
