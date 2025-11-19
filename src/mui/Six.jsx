

// import React from 'react';
// import { Box, Grid, Avatar, Typography, Container } from '@mui/material';

// const teamMembers = [
//   { name: 'Logan Dang', title: 'CEO Founder', image: 'https://uithemez.com/i/hubfolio_HTML/digital_studio/assets/imgs/team/1.png' },
//   { name: 'Brian Hanley', title: 'CTO & CO Founder', image: 'https://uithemez.com/i/hubfolio_HTML/digital_studio/assets/imgs/team/2.png' },
//   { name: 'Luke Van de Berg', title: 'Senior Product Management', image: 'https://uithemez.com/i/hubfolio_HTML/digital_studio/assets/imgs/team/3.png' },
//   { name: 'Rahat Chowhury', title: 'Marketing Director', image: '	https://uithemez.com/i/hubfolio_HTML/digital_studio/assets/imgs/team/4.png' },
// ];

// function TeamSection() {
//   return (
//     <Container maxWidth="lg" sx={{ py: 8 , backgroundColor:'white', marginLeft:'80px',paddingRight:'10px'}}>
//       <Typography variant="h4" component="h2" align="center" gutterBottom>
//         Meet Our Team
//       </Typography>
//       <Grid sx={{paddingTop:'20px'}} container spacing={4} justifyContent="center">
//         {teamMembers.map((member, index) => (
//           <Grid item xs={12} sm={6} md={3} key={index}>
//             <Box
//               sx={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 alignItems: 'center',
//                 textAlign: 'center',
//               }}
//             >
//               <Avatar
//                 alt={member.name}
//                 src={member.image}
//                 sx={{ width: 260, height: 250, mb: 2 }}
//               />
//               <Typography variant="h6" component="h3" gutterBottom>
//                 {member.name}
//               </Typography>
//               <Typography variant="body1" color="text.secondary">
//                 {member.title}
//               </Typography>
//             </Box>
//           </Grid>
//         ))}
//       </Grid>
//     </Container>
//   );
// }

// export default TeamSection;



import React from 'react';
import { Box, Grid, Avatar, Typography, Container, useMediaQuery, useTheme } from '@mui/material';

const teamMembers = [
  { name: 'Logan Dang', title: 'CEO Founder', image: 'https://uithemez.com/i/hubfolio_HTML/digital_studio/assets/imgs/team/1.png' },
  { name: 'Brian Hanley', title: 'CTO & CO Founder', image: 'https://uithemez.com/i/hubfolio_HTML/digital_studio/assets/imgs/team/2.png' },
  { name: 'Luke Van de Berg', title: 'Senior Product Management', image: 'https://uithemez.com/i/hubfolio_HTML/digital_studio/assets/imgs/team/3.png' },
  { name: 'Rahat Chowhury', title: 'Marketing Director', image: 'https://uithemez.com/i/hubfolio_HTML/digital_studio/assets/imgs/team/4.png' },
];

function TeamSection() {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down('sm'));

  return (
    <Container 
      maxWidth="lg" 
      sx={{ 
        py: { xs: 4, md: 8 },
        px: { xs: 2, sm: 3, md: 4 },
        backgroundColor: 'white',
        marginLeft: { xs: 0, md: '80px' },
        paddingRight: { xs: 2, sm: '10px' }
      }}
    >
      <Typography 
        variant="h4" 
        component="h2" 
        align="center" 
        gutterBottom
        sx={{
          fontSize: { xs: '1.75rem', sm: '2.125rem' },
          fontWeight: 600
        }}
      >
        Meet Our Team
      </Typography>
      <Grid 
        container 
        spacing={{ xs: 3, md: 4 }} 
        justifyContent="center"
        sx={{ pt: { xs: 2, sm: '20px' } }}
      >
        {teamMembers.map((member, index) => (
          <Grid 
            item 
            xs={12} 
            sm={6} 
            md={3} 
            key={index}
            sx={{
              display: 'flex',
              justifyContent: 'center'
            }}
          >
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                maxWidth: 260,
                width: '100%'
              }}
            >
              <Avatar
                alt={member.name}
                src={member.image}
                sx={{ 
                  width: { xs: 180, sm: 220, md: 260 }, 
                  height: { xs: 180, sm: 220, md: 250 }, 
                  mb: 2,
                  transition: 'transform 0.3s',
                  '&:hover': {
                    transform: 'scale(1.05)'
                  }
                }}
              />
              <Typography 
                variant="h6" 
                component="h3" 
                gutterBottom
                sx={{ fontWeight: 600 }}
              >
                {member.name}
              </Typography>
              <Typography 
                variant="body1" 
                color="text.secondary"
                sx={{ fontSize: { xs: '0.875rem', md: '1rem' } }} 
              >
                {member.title}
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default TeamSection;