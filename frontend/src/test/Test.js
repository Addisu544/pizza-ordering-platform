







// import React from 'react';
// import { Container,Card, CardContent, Typography, Grid, Box, Avatar, SvgIcon, styled } from '@mui/material';
// // import Chart from './Chart'

// const AdminCard = styled(Card)(({ theme }) => ({
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'center',
//   // padding:'5px',
//   // margin:'5px',
//   // padding: theme.spacing(1), // Reduced padding
//   borderRadius: 12, // Smaller border radius
//   boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.1)', // Reduced shadow
//   transition: 'transform 0.2s ease-in-out',
//   '&:hover': {
//     transform: 'translateY(-2px)',
//     boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.15)',
//   },
//   width: '100%', // Adjust width for 4 cards in a row
//   // Add some margin to the right for spacing between cards
//   marginRight: theme.spacing(1),
// }));

// const CardContentStyled = styled(CardContent)(({ theme }) => ({
//   display: 'flex',
//   flexDirection: 'column',
//   alignItems: 'center',
//   justifyContent: 'center',
// }));

// const IconStyled = styled(SvgIcon)(({ theme }) => ({
//   fontSize: 36, // Smaller icon size
//   color: theme.palette.primary.main,
// }));

// const NumberStyled = styled(Typography)(({ theme }) => ({
//   fontSize: 20, // Reduced font size for number
//   fontWeight: 'bold',
//   color: theme.palette.text.primary,
//   marginTop: theme.spacing(0.5), // Reduced margin
// }));

// const LabelStyled = styled(Typography)(({ theme }) => ({
//   fontSize: 14, // Reduced font size for label
//   color: theme.palette.text.secondary,
// }));

// const AvatarStyled = styled(Avatar)(({ theme }) => ({
//   width: 48, // Smaller avatar size
//   height: 48, // Smaller avatar size
//   backgroundColor: theme.palette.primary.light,
//   color: theme.palette.primary.contrastText,
//   marginBottom: theme.spacing(1), // Add some space between icon and text
// }));

// const Test = () => {
//   return (
// <Container>

// <div><h3>human resource</h3></div>
//     <Grid container spacing={2} > {/* Reduced spacing between cards */}
    
   
//       <Grid item xs={12} md={3} > {/* Adjust md to 3 for 4 cards in a row */}
//         <AdminCard>
//           <AvatarStyled>
//             <IconStyled fontSize="large">
//               <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
//             </IconStyled>
//           </AvatarStyled>
//           <CardContentStyled>
//             <LabelStyled variant="h6">Ordered</LabelStyled>
//             <NumberStyled variant="h4">56</NumberStyled>
//           </CardContentStyled>
//         </AdminCard>
//       </Grid>
//       <Grid item xs={12} md={3}>
//         <AdminCard>
//           <AvatarStyled>
//             <IconStyled fontSize="large">
//               <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
//             </IconStyled>
//           </AvatarStyled>
//           <CardContentStyled>
//             <LabelStyled variant="h6">Preparing</LabelStyled>
//             <NumberStyled variant="h4">120</NumberStyled>
//           </CardContentStyled>
//         </AdminCard>
//       </Grid>
//       <Grid item xs={12} md={3}>
//         <AdminCard>
//           <AvatarStyled>
//             <IconStyled fontSize="large">
//               <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
//             </IconStyled>
//           </AvatarStyled>
//           <CardContentStyled>
//             <LabelStyled variant="h6">On Route</LabelStyled>
//             <NumberStyled variant="h4">$1,234</NumberStyled>
//           </CardContentStyled>
//         </AdminCard>
//       </Grid>
//       <Grid item xs={12} md={3}>
//         <AdminCard>
//           <AvatarStyled>
//             <IconStyled fontSize="large">
//               <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
//             </IconStyled>
//           </AvatarStyled>
//           <CardContentStyled>
//             <LabelStyled variant="h6">Delivered</LabelStyled>
//             <NumberStyled variant="h4">42</NumberStyled>
//           </CardContentStyled>
//         </AdminCard>
//       </Grid>
//     </Grid>





    
//     <Grid container spacing={2}  marginTop={10} >
      
//       {/* Left Side: Cards */}
//       <Grid item xs={12} md={6}>
//       <div><h3>food</h3></div>

//         <Grid container spacing={2}>
//           <Grid item xs={6}>
//             <AdminCard>
//               <AvatarStyled>
//                 <IconStyled fontSize="large">
//                   <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
//                 </IconStyled>
//               </AvatarStyled>
//               <CardContentStyled>
//                 <LabelStyled variant="h6">Customers</LabelStyled>
//                 <NumberStyled variant="h4">56</NumberStyled>
//               </CardContentStyled>
//             </AdminCard>
//           </Grid>
//           <Grid item xs={6}>
//             <AdminCard>
//               <AvatarStyled>
//                 <IconStyled fontSize="large">
//                   <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
//                 </IconStyled>
//               </AvatarStyled>
//               <CardContentStyled>
//                 <LabelStyled variant="h6">Administrators</LabelStyled>
//                 <NumberStyled variant="h4">120</NumberStyled>
//               </CardContentStyled>
//             </AdminCard>
//           </Grid>
//           <Grid item xs={6}>
//             <AdminCard>
//               <AvatarStyled>
//                 <IconStyled fontSize="large">
//                   <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
//                 </IconStyled>
//               </AvatarStyled>
//               <CardContentStyled>
//                 <LabelStyled variant="h6">Super Chefs</LabelStyled>
//                 <NumberStyled variant="h4">1,234</NumberStyled>
//               </CardContentStyled>
//             </AdminCard>
//           </Grid>
//           <Grid item xs={6}>
//             <AdminCard>
//               <AvatarStyled>
//                 <IconStyled fontSize="large">
//                   <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
//                 </IconStyled>
//               </AvatarStyled>
//               <CardContentStyled>
//                 <LabelStyled variant="h6">Chefs</LabelStyled>
//                 <NumberStyled variant="h4">42</NumberStyled>
//               </CardContentStyled>
//             </AdminCard>
//           </Grid>
//         </Grid>
//       </Grid>

//       {/* Right Side: Text Area */}
//       <Grid item xs={12} md={6}>
//         <Box p={2} bgcolor="background.default" borderRadius={1} boxShadow={1}>
//           <Typography variant="h5" gutterBottom>
//             Write Your Content Here
//           </Typography>
//           {/* <Typography variant="body1">
//             This area can be used for writing text, notes, or any other information you want to include in your layout.
//           </Typography> */}
//           {/* <Chart/> */}

//           {/* Add a TextArea or any other content component as needed */}
//         </Box>
//       </Grid>
//     </Grid>





// </Container>
//   );
// };

// export default Test;










import React, { useState } from 'react';
import { Button, Dialog, DialogTitle, DialogContent, DialogActions } from '@mui/material';

const Test = () => {
    const [open, setOpen] = useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <div>
            <Button variant="outlined" onClick={handleClickOpen}>
                Open Dialog
            </Button>
            <Dialog open={open} onClose={handleClose}>
                <DialogTitle>Test Dialog</DialogTitle>
                <DialogContent>
                    <p>This is a test dialog.</p>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} color="primary">
                        Close
                    </Button>
                </DialogActions>
            </Dialog>
        </div>
    );
};

export default Test;











// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import { Button, Card, CardContent,Typography, Grid } from '@mui/material';

// const Test = () => {
//     const [pizzas, setPizzas] = useState([]);

//     useEffect(() => {
//         const fetchPizzas = async () => {
//             try {
//                 const response = await axios.get('http://localhost:5000/api/pizzas');
//                 setPizzas(response.data);
//                 console.log('Pizzas:', response.data);
//             } catch (error) {
//                 console.error('Error fetching pizzas:', error);
//             }
//         };

//         fetchPizzas();
//     }, []);

//     const handleAddToCart = (pizza) => {
//         // Logic for adding pizza to cart can be implemented here
//         console.log(`Added ${pizza.name} to cart`);
//     };

//     return (
//         <Grid container spacing={2}>
//             {pizzas.map((pizza) => (
//                 <Grid item xs={12} sm={6} md={4} key={pizza.id}>
//                     <Card>
//                         <CardContent>
                       
//                             <Typography variant="h5">{pizza.name}</Typography>
//                             <Typography variant="body2">{pizza.description}</Typography>
//                             <Typography variant="body1">Price: ${pizza.price}</Typography>
//                             <Button 
//                                 variant="contained" 
//                                 color="primary" 
//                                 onClick={() => handleAddToCart(pizza)}
//                                 sx={{ marginTop: 1 }}
//                             >
//                                 Add to Cart
//                             </Button>
//                         </CardContent>
//                     </Card>
//                 </Grid>
//             ))}
//         </Grid>
//     );
// };

// export default Test;





// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import Dialog from '@mui/material/Dialog';
// import DialogActions from '@mui/material/DialogActions';
// import DialogContent from '@mui/material/DialogContent';
// import DialogTitle from '@mui/material/DialogTitle';
// import {
//     Button,
//     Card,
//     CardContent,
//     Typography,
//     Grid,
   
//     Checkbox,
//     FormControlLabel
// } from '@mui/material';

// const Test = () => {
//     const [pizzas, setPizzas] = useState([]);
//     const [open, setOpen] = useState(false);
//     const [selectedPizza, setSelectedPizza] = useState(null);
//     const [selectedToppings, setSelectedToppings] = useState([]);

//     useEffect(() => {
//         const fetchPizzas = async () => {
//             try {
//                 const response = await axios.get('http://localhost:5000/api/pizzas');
//                 setPizzas(response.data);
//                 console.log('Pizzas:', response.data);
//             } catch (error) {
//                 console.error('Error fetching pizzas:', error);
//             }
//         };

//         fetchPizzas();
//     }, []);

//     const handleAddToCart = (pizza) => {
//         setSelectedPizza(pizza);
//         setSelectedToppings([]); // Reset selected toppings
//         setOpen(true); // Open the modal
//     };

//     const handleClose = () => {
//         setOpen(false);
//     };

//     const handleToppingChange = (topping) => {
//         setSelectedToppings((prev) => {
//             if (prev.includes(topping)) {
//                 return prev.filter((t) => t !== topping);
//             } else {
//                 return [...prev, topping];
//             }
//         });
//     };

//     const handleConfirmAddToCart = () => {
//         console.log(`Added ${selectedPizza.name} with toppings: ${selectedToppings.join(', ')}`);
//         // Here you can add logic to actually add the pizza with selected toppings to the cart
//         handleClose(); // Close the modal
//     };

//     return (
//         <div>
//             <Grid container spacing={2}>
//                 {pizzas.map((pizza) => (
//                     <Grid item xs={12} sm={6} md={4} key={pizza.id}>
//                         <Card>
//                             <CardContent>
//                                 <Typography variant="h5">{pizza.name}</Typography>
//                                 <Typography variant="body2">{pizza.description}</Typography>
//                                 <Typography variant="body1">Price: ${pizza.price}</Typography>
//                                 <Button 
//                                     variant="contained" 
//                                     color="primary" 
//                                     onClick={() => handleAddToCart(pizza)}
//                                     sx={{ marginTop: 1 }}
//                                 >
//                                     Add to Cart
//                                 </Button>
//                             </CardContent>
//                         </Card>
//                     </Grid>
//                 ))}
//             </Grid>

//             <Dialog open={open} onClose={handleClose}>
//                 <DialogTitle>Select Toppings for {selectedPizza?.name}</DialogTitle>
//                 <DialogContent>
//                     {selectedPizza?.toppings.split(',').map((topping, index) => (
//                         <FormControlLabel
//                             key={index}
//                             control={
//                                 <Checkbox
//                                     checked={selectedToppings.includes(topping.trim())}
//                                     onChange={() => handleToppingChange(topping.trim())}
//                                 />
//                             }
//                             label={topping.trim()}
//                         />
//                     ))}
//                 </DialogContent>
//                 <DialogActions>
//                     <Button onClick={handleClose} color="primary">
//                         Cancel
//                     </Button>
//                     <Button onClick={handleConfirmAddToCart} color="primary">
//                         Add to Cart
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         </div>
//     );
// };

// export default Test;















// //another methode
// // alternative
// import React, { useEffect, useState } from 'react';
// import axios from 'axios';
// import {
//     Button,
//     Card,
//     CardContent,
//     Typography,
//     Grid,
//     Checkbox,
//     FormControlLabel,
// } from '@mui/material';

// const Test = () => {
//     const [pizzas, setPizzas] = useState([]);
//     const [selectedPizza, setSelectedPizza] = useState(null);
//     const [selectedToppings, setSelectedToppings] = useState([]);

//     useEffect(() => {
//         const fetchPizzas = async () => {
//             try {
//                 const response = await axios.get('http://localhost:5000/api/pizzas');
//                 setPizzas(response.data);
//                 console.log('Pizzas:', response.data);
//             } catch (error) {
//                 console.error('Error fetching pizzas:', error);
//             }
//         };

//         fetchPizzas();
//     }, []);

//     const handleAddToCart = (pizza) => {
//         setSelectedPizza(pizza);
//         setSelectedToppings([]); // Reset selected toppings
//     };

//     const handleToppingChange = (topping) => {
//         setSelectedToppings((prev) => {
//             if (prev.includes(topping)) {
//                 return prev.filter((t) => t !== topping);
//             } else {
//                 return [...prev, topping];
//             }
//         });
//     };

//     const handleConfirmAddToCart = () => {
//         console.log(`Added ${selectedPizza.name} with toppings: ${selectedToppings.join(', ')}`);
//         // Here you can add logic to actually add the pizza with selected toppings to the cart
//         // Reset selection after adding to cart
//         setSelectedPizza(null);
//         setSelectedToppings([]);
//     };

//     return (
//         <div>
//             <Grid container spacing={2}>
//                 {pizzas.map((pizza) => (
//                     <Grid item xs={12} sm={6} md={4} key={pizza.id}>
//                         <Card>
//                             <CardContent>
//                                 <Typography variant="h5">{pizza.name}</Typography>
//                                 <Typography variant="body2">{pizza.description}</Typography>
//                                 <Typography variant="body1">Price: ${pizza.price}</Typography>
//                                 <Button 
//                                     variant="contained" 
//                                     color="primary" 
//                                     onClick={() => handleAddToCart(pizza)}
//                                     sx={{ marginTop: 1 }}
//                                 >
//                                     Add to Cart
//                                 </Button>
//                             </CardContent>
//                         </Card>
//                     </Grid>
//                 ))}
//             </Grid>

//             {selectedPizza && (
//                 <div style={{ marginTop: '20px' }}>
//                     <Typography variant="h6">Select Toppings for {selectedPizza.name}:</Typography>
//                     {selectedPizza.toppings.split(',').map((topping, index) => (
//                         <FormControlLabel
//                             key={index}
//                             control={
//                                 <Checkbox
//                                     checked={selectedToppings.includes(topping.trim())}
//                                     onChange={() => handleToppingChange(topping.trim())}
//                                 />
//                             }
//                             label={topping.trim()}
//                         />
//                     ))}
//                     <Button 
//                         variant="contained" 
//                         color="primary" 
//                         onClick={handleConfirmAddToCart}
//                         sx={{ marginTop: 1 }}
//                     >
//                         Submit Toppings
//                     </Button>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Test;