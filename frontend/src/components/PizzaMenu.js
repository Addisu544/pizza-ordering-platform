// import axios from 'axios';

// import React, { useEffect, useState, useContext } from 'react';
// import {
//     Card,
//     CardContent,
//     Typography,
//     Grid,
//     Button,
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     DialogActions,
//     Checkbox,
//     FormControlLabel,
// } from '@mui/material';
// import { CardMedia, Box ,Divider} from '@mui/material';
// import { CartContext } from './CartContext';

// const PizzaMenu = () => {
//     const [pizzas, setPizzas] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [error, setError] = useState(null);
//     const [openDialog, setOpenDialog] = useState(false);
//     const [selectedPizza, setSelectedPizza] = useState(null);
//     const [selectedToppings, setSelectedToppings] = useState([]);
//     const { addToCart } = useContext(CartContext);




//     const fetchPizzas = async () => {
//         try {
//             const response = await axios.get('http://localhost:5000/api/pizzas');
//             return response.data;
//         } catch (error) {
//             console.error('Error fetching pizzas:', error);
//             throw new Error('Failed to fetch pizza data');
//         }
//     };




//     useEffect(() => {
//         const loadPizzas = async () => {
//             try {
//                 const data = await fetchPizzas();
//                 setPizzas(data);
//             } catch (err) {
//                 setError('Failed to load pizzas');
//             } finally {
//                 setLoading(false);
//             }
//         };

//         loadPizzas();
//     }, []);

//     const handleOrder = (pizza) => {
//         setSelectedPizza(pizza);
//         setSelectedToppings([]); // Reset toppings when a new pizza is selected
//         setOpenDialog(true);
//     };

//     const handleDialogClose = () => {
//         setOpenDialog(false);
//         setSelectedPizza(null);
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

//     const handleAddToCart = () => {
//         addToCart(selectedPizza, selectedToppings);
//         setOpenDialog(false);
//         setSelectedPizza(null);
//     };

//     if (loading) {
//         return <Typography variant="h6">Loading pizzas...</Typography>;
//     }

//     if (error) {
//         return <Typography variant="h6" color="error">{error}</Typography>;
//     }

//     return (
//         <Grid container spacing={2}>
//             {pizzas.map((pizza) => (
//                 <Grid item xs={12} sm={6} md={4} key={pizza.id}>
                   
//                       <Card sx={{ maxWidth: 345, margin: 'auto', boxShadow: 3, borderRadius: 2, padding: 2 }}>
//       <CardContent>
//         <Typography variant="h5" component="div" gutterBottom>
//           {pizza.name}
//         </Typography>
//         <Divider sx={{ marginBottom: 2 }} />
//         <Typography variant="body2" color="text.secondary" paragraph>
//           {pizza.description}
//         </Typography>
//         <Typography variant="h6" color="primary" sx={{ marginBottom: 1 }}>
//           ${typeof pizza.price === 'number' ? pizza.price.toFixed(2) : pizza.price}
//         </Typography>
        

// <Typography variant="body2" color="text.secondary">
//     Toppings: {pizza.toppings.split(', ').join(', ')}
// </Typography>



//         <Box mt={2}>
//           <Button 
//             variant="contained" color="secondary" 
//             onClick={() => handleOrder(pizza)}
//             fullWidth
//             sx={{ padding: 1.5, fontSize: '1rem' }}
//           >
//             Add to Cart
//           </Button>
//         </Box>
//       </CardContent>
//     </Card>
//                 </Grid>
//             ))}

//             {/* Dialog for selecting toppings */}
//             <Dialog open={openDialog} onClose={handleDialogClose}>
//                 <DialogTitle>Select Toppings</DialogTitle>
               
           
//            <DialogContent>
//     {selectedPizza && selectedPizza.toppings && (
//         <>
//             {/* Log the toppings type and value for debugging */}
//             {console.log('Toppings data type:', typeof selectedPizza.toppings)}
//             {console.log('Toppings value:', selectedPizza.toppings)}

//             {/* Convert the toppings string to an array and map over it */}
//             {selectedPizza.toppings.split(',').map((topping, index) => (
//                 <FormControlLabel
//                     key={index}
//                     control={
//                         <Checkbox
//                             checked={selectedToppings.includes(topping.trim())} // Check if topping is selected
//                             onChange={() => handleToppingChange(topping.trim())} // Toggle topping selection
//                         />
//                     }
//                     label={topping.trim()} // Trim each topping for display
//                 />
//             ))}
//         </>
//     )}
// </DialogContent>
          


//                 <DialogActions>
//                     <Button onClick={handleDialogClose} color="primary">
//                         Cancel
//                     </Button>
//                     <Button onClick={handleAddToCart} color="primary">
//                         Add to Cart
//                     </Button>
//                 </DialogActions>
//             </Dialog>
//         </Grid>
//     );
// };

// export default PizzaMenu;





// // for img
import axios from 'axios';
import React, { useEffect, useState, useContext } from 'react';
import {
    Card,
    CardContent,
    Typography,
    Grid,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Checkbox,
    FormControlLabel,
} from '@mui/material';
import { CardMedia, Box, Divider } from '@mui/material';
import { CartContext } from './CartContext';

const PizzaMenu = () => {
    const [pizzas, setPizzas] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [openDialog, setOpenDialog] = useState(false);
    const [selectedPizza, setSelectedPizza] = useState(null);
    const [selectedToppings, setSelectedToppings] = useState([]);
    const { addToCart } = useContext(CartContext);

    const fetchPizzas = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/pizzas');
            return response.data;
        } catch (error) {
            console.error('Error fetching pizzas:', error);
            throw new Error('Failed to fetch pizza data');
        }
    };

    useEffect(() => {
        const loadPizzas = async () => {
            try {
                const data = await fetchPizzas();
                setPizzas(data);
            } catch (err) {
                setError('Failed to load pizzas');
            } finally {
                setLoading(false);
            }
        };

        loadPizzas();
    }, []);

    const handleOrder = (pizza) => {
        setSelectedPizza(pizza);
        setSelectedToppings([]); // Reset toppings when a new pizza is selected
        setOpenDialog(true);
    };

    const handleDialogClose = () => {
        setOpenDialog(false);
        setSelectedPizza(null);
    };

    const handleToppingChange = (topping) => {
        setSelectedToppings((prev) => {
            if (prev.includes(topping)) {
                return prev.filter((t) => t !== topping);
            } else {
                return [...prev, topping];
            }
        });
    };

    const handleAddToCart = () => {
        addToCart(selectedPizza, selectedToppings);
        setOpenDialog(false);
        setSelectedPizza(null);
    };

    if (loading) {
        return <Typography variant="h6">Loading pizzas...</Typography>;
    }

    if (error) {
        return <Typography variant="h6" color="error">{error}</Typography>;
    }

    return (
        <Grid container spacing={2}>
            {pizzas.map((pizza) => (
                <Grid item xs={12} sm={6} md={4} key={pizza.id}>
                    <Card sx={{ maxWidth: 345, margin: 'auto', boxShadow: 3, borderRadius: 2, padding: 2 }}>
                        <CardMedia
                            component="img"
                            height="140"
                            image={`http://localhost:5000/${pizza.pizza_img}`} // Use the pizza image path
                            alt={pizza.name}
                        />
                        <CardContent>
                            <Typography variant="h5" component="div" gutterBottom>
                                {pizza.name}
                            </Typography>
                            <Divider sx={{ marginBottom: 2 }} />
                            <Typography variant="body2" color="text.secondary" paragraph>
                                {pizza.description}
                            </Typography>
                            <Typography variant="h6" color="primary" sx={{ marginBottom: 1 }}>
                                ${typeof pizza.price === 'number' ? pizza.price.toFixed(2) : pizza.price}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                                Toppings: {pizza.toppings.split(', ').join(', ')}
                            </Typography>
                            <Box mt={2}>
                                <Button 
                                    variant="contained" color="secondary" 
                                    onClick={() => handleOrder(pizza)}
                                    fullWidth
                                    sx={{ padding: 1.5, fontSize: '1rem' }}
                                >
                                    Add to Cart
                                </Button>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            ))}

            {/* Dialog for selecting toppings */}
            <Dialog open={openDialog} onClose={handleDialogClose}>
                <DialogTitle>Select Toppings</DialogTitle>
                <DialogContent>
                    {selectedPizza && selectedPizza.toppings && (
                        <>
                            {console.log('Toppings data type:', typeof selectedPizza.toppings)}
                            {console.log('Toppings value:', selectedPizza.toppings)}
                            {selectedPizza.toppings.split(',').map((topping, index) => (
                                <FormControlLabel
                                    key={index}
                                    control={
                                        <Checkbox
                                            checked={selectedToppings.includes(topping.trim())}
                                            onChange={() => handleToppingChange(topping.trim())}
                                        />
                                    }
                                    label={topping.trim()}
                                />
                            ))}
                        </>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleDialogClose} color="primary">
                        Cancel
                    </Button>
                    <Button onClick={handleAddToCart} color="primary">
                        Add to Cart
                    </Button>
                </DialogActions>
            </Dialog>
        </Grid>
    );
};

export default PizzaMenu;









