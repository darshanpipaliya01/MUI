

    import AppBar from '@mui/material/AppBar';
    import Toolbar from '@mui/material/Toolbar';
    import Typography from '@mui/material/Typography';
    import Button from '@mui/material/Button';
    import Stack from '@mui/material/Stack';
   

    function Third() {
      return (
        <AppBar position="static">
          <Toolbar sx={{padding:'30px',backgroundColor:'black',color:'white'}}>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontSize:'48px' }}>
              Brand Overview
            </Typography>
            <Stack direction="row" spacing={2}>
              <Typography sx={{fontSize:'14px'}}>
                <p>Duis sed augue condimentum, blandit sapien in, accumsan eros. Curabitur sodales pulvinar libero <br /> et venenatis. Nullam eleifend risus a quam dictum auctor. Mauris at leo non dui euismod varius. <br /> Cras vel erat at est aliquam laoreet. Donec tincidunt, nunc eu gravida malesuada, tellus leo.</p>
                <p>Maecenas sed tortor molestie, sagittis nibh sit amet, dapibus felis. Vivamus sed neque iaculis, <br /> ultrices nulla eu, venenatis dui. Praesent luctus urna eu dapibus pulvinar. Curabitur sed magna <br /> accumsan neque fermentum laoreet. Ut nunc.</p>
                <h1>Branding and identity</h1>
                <h1>Websites and digital platforms</h1>
                <h1>Content strategy for social media</h1>
              </Typography>
            </Stack>
           
          </Toolbar>
        </AppBar>
      );
    }

    export default Third;

    

  