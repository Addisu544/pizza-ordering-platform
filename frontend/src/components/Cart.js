


// Cart.js
// import React, { useContext, useState } from 'react';
// import {
//     Dialog,
//     DialogTitle,
//     DialogContent,
//     DialogActions,
//     Button,
//     List,
//     ListItem,
//     ListItemText,
//     Typography,
// } from '@mui/material';
// import { CartContext } from './CartContext';
// import axios from 'axios';

// const Cart = ({ open, onClose }) => {
//     const { cart, clearCart } = useContext(CartContext);
//     const [loading, setLoading] = useState(false);

//     const handleOrder = async () => {
//         const userEmail = localStorage.getItem('userEmail');
//         if (!userEmail) {
//             alert('You need to log in to place an order!');
//             return;
//         }

//         setLoading(true);
//         try {
//             await Promise.all(cart.map((item) =>
//                 axios.post('http://localhost:5000/api/orders', {
//                     email: userEmail,
//                     pizzaName: item.pizza.name,
//                     toppings: item.toppings,
//                 })
//             ));
//             alert('Order placed successfully!');
//             clearCart();
//             onClose();
//         } catch (error) {
//             console.error('Error placing order:', error);
//             alert('Failed to place order. Please try again.');
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <Dialog open={open} onClose={onClose}>
//             <DialogTitle>Cart</DialogTitle>
//             <DialogContent>
//                 {cart.length === 0 ? (
//                     <Typography variant="body1">Your cart is empty.</Typography>
//                 ) : (
//                     <List>
//                         {cart.map((item, index) => (
//                             <ListItem key={index}>
//                                 <ListItemText
//                                     primary={item.pizza.name}
//                                     secondary={`Toppings: ${item.toppings.join(', ')}`}
//                                 />
//                             </ListItem>
//                         ))}
//                     </List>
//                 )}
//             </DialogContent>
//             <DialogActions>
//                 <Button onClick={onClose} color="primary">
//                     Close
//                 </Button>
//                 <Button onClick={handleOrder} color="primary" disabled={loading || cart.length === 0}>
//                     {loading ? 'Ordering...' : 'Order'}
//                 </Button>
//             </DialogActions>
//         </Dialog>
//     );
// };

// export default Cart;




//for number
import React, { useContext, useState } from 'react';
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    List,
    ListItem,
    ListItemText,
    Typography,
    TextField,
} from '@mui/material';
import { CartContext } from './CartContext';
import axios from 'axios';

const Cart = ({ open, onClose }) => {
    const { cart, clearCart } = useContext(CartContext);
    const [loading, setLoading] = useState(false);
    const [quantities, setQuantities] = useState(() => 
        cart.reduce((acc, item) => ({ ...acc, [item.pizza.name]: 1 }), {})
    );

    const handleQuantityChange = (pizzaName, value) => {
        setQuantities(prev => ({
            ...prev,
            [pizzaName]: Math.max(1, value), // Ensure quantity is at least 1
        }));
    };

    const handleOrder = async () => {
        const userEmail = localStorage.getItem('userEmail');
        if (!userEmail) {
            alert('You need to log in to place an order!');
            return;
        }

        setLoading(true);
        try {
            await Promise.all(cart.map((item) =>
                axios.post('http://localhost:5000/api/orders', {
                    email: userEmail,
                    pizzaName: item.pizza.name,
                    toppings: item.toppings,
                    number_of_items: quantities[item.pizza.name], // Send the quantity
                })
            ));
            alert('Order placed successfully!');
            clearCart();
            onClose();
        } catch (error) {
            console.error('Error placing order:', error);
            alert('Failed to place order. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog open={open} onClose={onClose}>
            <DialogTitle>Cart</DialogTitle>
            <DialogContent>
                {cart.length === 0 ? (
                    <Typography variant="body1">Your cart is empty.</Typography>
                ) : (
                    <List>
                        {cart.map((item, index) => (
                            <ListItem key={index}>
                                <ListItemText
                                    primary={item.pizza.name}
                                    secondary={`Toppings: ${item.toppings.join(', ')}`}
                                />
                                <TextField
                                    type="number"
                                    value={quantities[item.pizza.name]}
                                    onChange={(e) => handleQuantityChange(item.pizza.name, Number(e.target.value))}
                                    inputProps={{ min: 1 }}
                                    style={{ width: '60px', marginLeft: '16px' }}
                                />
                            </ListItem>
                        ))}
                    </List>
                )}
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose} color="primary">
                    Close
                </Button>
                <Button onClick={handleOrder} color="primary" disabled={loading || cart.length === 0}>
                    {loading ? 'Ordering...' : 'Order'}
                </Button>
            </DialogActions>
        </Dialog>
    );
};

export default Cart;