// import React from 'react';
// import AppBar from '@mui/material/AppBar';
// import { styled } from '@mui/material/styles'; // Import styled from MUI

// const StyledAppBar = styled(AppBar)(({ theme }) => ({
//   height: '10vh',
//   backgroundColor: 'white',
//   opacity: '0.5',
// }));

// const App = () => {
//   return (
//     <>
//       <StyledAppBar />
     
//      </>
//   );
// };

// export default App;
import React from 'react';
import AppBar from '@mui/material/AppBar';
import { styled } from '@mui/material/styles';
import { Card, CardContent, Typography, Grid } from '@mui/material'; // Import Card components





















import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import MenuItem from '@mui/material/MenuItem';
import Drawer from '@mui/material/Drawer';
import MenuIcon from '@mui/icons-material/Menu';






const StyledAppBar = styled(AppBar)(({ theme }) => ({
  height: '10vh',
  backgroundColor: 'white',
  backgroundColor: 'rgba(255, 255, 255, 0)',
  backdropFilter: 'blur(30px)',
  opacity: '0.95',
}));

const cardData = [
    { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.', color: '#FF5733' },
  { title: 'Card 2', content: 'This is the content of Card 2.', color: '#33FF57' },
  { title: 'Card 3', content: 'This is the content of Card 3.', color: '#3357FF' },
  { title: 'Card 4', content: 'This is the content of Card 4.', color: '#F333FF' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
  { title: 'Card 1', content: 'This is the content of Card 1.' },
  { title: 'Card 2', content: 'This is the content of Card 2.' },
  { title: 'Card 3', content: 'This is the content of Card 3.' },
  { title: 'Card 4', content: 'This is the content of Card 4.' },
];

const App = () => {
  return (
    <>
      {/* <StyledAppBar /> */}







      <AppBar
        position="fixed"
        sx={{
          boxShadow: 0,
          bgcolor: 'transparent',
          backgroundImage: 'none',
          mt: 2,
          width: '100vw',
        }}
       
      >
  {/* <Container maxWidth="lg"> */}
          <Toolbar
            variant="regular"
            sx={(theme) => ({
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
              borderRadius: 'px',
              bgcolor:
                theme.palette.mode === 'light'
                  ? 'rgba(255, 255, 255, 0.4)'
                  : 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(24px)',
              maxHeight: 40,
              border: '1px solid',
              borderColor: 'divider',
              boxShadow:
                theme.palette.mode === 'light'
                  ? `0 0 1px rgba(85, 166, 246, 0.1), 1px 1.5px 2px -1px rgba(85, 166, 246, 0.15), 4px 4px 12px -2.5px rgba(85, 166, 246, 0.15)`
                  : '0 0 1px rgba(2, 31, 59, 0.7), 1px 1.5px 2px -1px rgba(2, 31, 59, 0.65), 4px 4px 12px -2.5px rgba(2, 31, 59, 0.65)',
            })}
          >
           
           
            
          </Toolbar>
        {/* </Container>      */}
      </AppBar>






























      {/* <div>
      <AppBar
        position="fixed"
        sx={{
          boxShadow: 0,
          bgcolor: 'transparent',
          backgroundImage: 'none',
          mt: 2,
          width: '100vw',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar
            variant="regular"
            sx={(theme) => ({
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexShrink: 0,
              borderRadius: 'px',
              bgcolor:
                theme.palette.mode === 'light'
                  ? 'rgba(255, 255, 255, 0.4)'
                  : 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(24px)',
              maxHeight: 40,
              border: '1px solid',
              borderColor: 'divider',
              boxShadow:
                theme.palette.mode === 'light'
                  ? `0 0 1px rgba(85, 166, 246, 0.1), 1px 1.5px 2px -1px rgba(85, 166, 246, 0.15), 4px 4px 12px -2.5px rgba(85, 166, 246, 0.15)`
                  : '0 0 1px rgba(2, 31, 59, 0.7), 1px 1.5px 2px -1px rgba(2, 31, 59, 0.65), 4px 4px 12px -2.5px rgba(2, 31, 59, 0.65)',
            })}
          >
           
           
            
          </Toolbar>
        </Container>
      </AppBar>
    </div> */}










      <Grid container spacing={2} style={{ padding: '16px' }}>
        {cardData.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card style={{ backgroundColor: card.color, color: '#fff' }}>
              <CardContent>
                <Typography variant="h5" component="div">
                  {card.title}
                </Typography>
                <Typography variant="body2" color="inherit">
                  {card.content}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default App;