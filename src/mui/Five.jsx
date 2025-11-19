

    import AppBar from '@mui/material/AppBar';
    import Toolbar from '@mui/material/Toolbar';
    import Typography from '@mui/material/Typography';
    import Button from '@mui/material/Button';
    import Stack from '@mui/material/Stack';
   

    function Five() {
      return (
        <AppBar position="static">
          <Toolbar sx={{padding:'100px',backgroundColor:'black',color:'white'}}>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontSize:'40px' }}>
              Product making for <br />
               friendly users
               <p style={{fontSize:'14px',fontWeight:'400'}}>Duis sed augue condimentum, blandit sapien in, accumsan eros. <br /> Curabitur sodales pulvinar libero et venenatis. Nullam eleifend risus <br /> a quam dictum auctor. Mauris at leo non dui euismod varius. Cras <br /> vel erat at est aliquam laoreet.</p>
            </Typography>
            <Stack direction="row" spacing={2}>
              <Typography>
                <h1 style={{fontSize:'20px'}}>1. Research</h1>
                <h1 style={{fontSize:'20px'}}>2. Concept Design</h1>
                <p style={{fontSize:'14px'}}>Once the wireframe get approved at step 1, we’ll build prototype <br />
                                                        design to visually the idea</p>
                <h1 style={{fontSize:'20px'}}>3. Implementation</h1>
                <h1 style={{fontSize:'20px'}}>4. Testing</h1>
              </Typography>
            </Stack>
          </Toolbar>
        </AppBar>
      );
    }

    export default Five;

    
