import React from 'react';
import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';


const StyledContainer = styled(Box)({
  position: 'absolute', // Change to absolute
  top: 0, // Set to top
  left: 0, // Set to left
    width: '100%',
    height: '80vh', // Full height
    backgroundImage: 'url(/c.jpg)', // Image from the public folder
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    margin: 0, // Remove default margin
    padding: 0, // Remove default padding
   
});


const OverlayText = styled(Typography)({
  position: 'absolute',
  left: '20px', // Positioning from the left
  top: '50%', // Center vertically
  transform: 'translateY(-50%)', // Adjust for vertical centering
  color: '#ffde59', // Bright yellow color for better visibility
  fontFamily: '"Poppins", "Roboto", sans-serif', // Use Poppins and Roboto fonts
  fontSize: '3rem', // Increased font size for prominence
  fontWeight: '600', // Semi-bold font weight
  textShadow: '2px 2px 8px rgba(0, 0, 0, 0.7)', // More pronounced text shadow for better readability
  letterSpacing: '1px', // Slightly increased letter spacing for elegance
  lineHeight: '1.2', // Adjust line height for better text spacing
  textAlign: 'left', // Align text to the left
});



const HomeHeader = () => {
    return (
        <>
                
        <StyledContainer>
            <OverlayText>
                Order Your Favorite Food
            </OverlayText>
        </StyledContainer>
        </>
      
    );
};

export default HomeHeader;

