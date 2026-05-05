import React, { useEffect, useState } from 'react';
// import { Container, Typography, Grid, Card, CardContent } from '@mui/material';

import { Container,Card, CardContent, Typography, Grid, Box, Avatar, SvgIcon, styled } from '@mui/material';
import Chart from '../components/Chart';

import axios from 'axios';



const AdminCard = styled(Card)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    // padding:'5px',
    // margin:'5px',
    // padding: theme.spacing(1), // Reduced padding
    borderRadius: 12, // Smaller border radius
    boxShadow: '0px 1px 3px rgba(0, 0, 0, 0.1)', // Reduced shadow
    transition: 'transform 0.2s ease-in-out',
    '&:hover': {
      transform: 'translateY(-2px)',
      boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.15)',
    },
    width: '100%', // Adjust width for 4 cards in a row
    // Add some margin to the right for spacing between cards
    marginRight: theme.spacing(1),
  }));
  
  const CardContentStyled = styled(CardContent)(({ theme }) => ({
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  }));
  
  const IconStyled = styled(SvgIcon)(({ theme }) => ({
    fontSize: 36, // Smaller icon size
    color: theme.palette.primary.main,
  }));
  
  const NumberStyled = styled(Typography)(({ theme }) => ({
    fontSize: 20, // Reduced font size for number
    fontWeight: 'bold',
    color: theme.palette.text.primary,
    marginTop: theme.spacing(0.5), // Reduced margin
  }));
  
  const LabelStyled = styled(Typography)(({ theme }) => ({
    fontSize: 14, // Reduced font size for label
    color: theme.palette.text.secondary,
  }));
  
  const AvatarStyled = styled(Avatar)(({ theme }) => ({
    width: 48, // Smaller avatar size
    height: 48, // Smaller avatar size
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.contrastText,
    marginBottom: theme.spacing(1), // Add some space between icon and text
  }));
  


const AdminDashboard = () => {
    const [statusCounts, setStatusCounts] = useState({
        queued: 0,
        preparing: 0,
        on_route: 0,
        delivered: 0,
    });


    const [roleCounts, setRoleCounts] = useState({
        totalCustomers: 0,
        totalAdmins: 0,
        totalChefs: 0,
        totalDeliveries: 0,
    });

    useEffect(() => {
        fetchOrderStatusCounts();
    }, []);

    const fetchOrderStatusCounts = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/admin/order-status-counts');
            setStatusCounts(response.data);
        } catch (error) {
            console.error('Error fetching order status counts:', error);
        }
    };






  

    useEffect(() => {
        fetchRoleCounts();
    }, []);

    const fetchRoleCounts = async () => {
        try {
            const response = await axios.get('http://localhost:5000/api/admin/role-counts');
            setRoleCounts(response.data);
        } catch (error) {
            console.error('Error fetching role counts:', error);
        }
    };






















    // return (
    //     <Container>
    //         <Typography variant="h2" align="center" gutterBottom>
    //             Admin Dashboard
    //         </Typography>
    //         <Grid container spacing={4} justifyContent="center">
    //             <Grid item xs={12} sm={6} md={3}>
    //                 <Card>
    //                     <CardContent>
    //                         <Typography variant="h5" align="center">Queued Foods</Typography>
    //                         <Typography variant="h4" align="center">{statusCounts.queued}</Typography>
    //                     </CardContent>
    //                 </Card>
    //             </Grid>
    //             <Grid item xs={12} sm={6} md={3}>
    //                 <Card>
    //                     <CardContent>
    //                         <Typography variant="h5" align="center">Preparing Foods</Typography>
    //                         <Typography variant="h4" align="center">{statusCounts.preparing}</Typography>
    //                     </CardContent>
    //                 </Card>
    //             </Grid>
    //             <Grid item xs={12} sm={6} md={3}>
    //                 <Card>
    //                     <CardContent>
    //                         <Typography variant="h5" align="center">On Route Foods</Typography>
    //                         <Typography variant="h4" align="center">{statusCounts.on_route}</Typography>
    //                     </CardContent>
    //                 </Card>
    //             </Grid>
    //             <Grid item xs={12} sm={6} md={3}>
    //                 <Card>
    //                     <CardContent>
    //                         <Typography variant="h5" align="center">Delivered Foods</Typography>
    //                         <Typography variant="h4" align="center">{statusCounts.delivered}</Typography>
    //                     </CardContent>
    //                 </Card>
    //             </Grid>
    //         </Grid>
    //     </Container>
    // );







    return (
        <Container sx={{ mt: 4, mb: 4 }}>
        
        <Typography variant="h4" align="center" gutterBottom>
                    admin dashboard
                </Typography>

        <div><h3>human resource</h3></div>
            <Grid container spacing={2} > {/* Reduced spacing between cards */}
            
           
              <Grid item xs={12} md={3} > {/* Adjust md to 3 for 4 cards in a row */}
                <AdminCard>
                  <AvatarStyled>
                    <IconStyled fontSize="large">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </IconStyled>
                  </AvatarStyled>
                  <CardContentStyled>
                    <LabelStyled variant="h6">Ordered</LabelStyled>
                    <NumberStyled variant="h4">{statusCounts.queued}</NumberStyled>
                  </CardContentStyled>
                </AdminCard>
              </Grid>
              <Grid item xs={12} md={3}>
                <AdminCard>
                  <AvatarStyled>
                    <IconStyled fontSize="large">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </IconStyled>
                  </AvatarStyled>
                  <CardContentStyled>
                    <LabelStyled variant="h6">Preparing</LabelStyled>
                    <NumberStyled variant="h4">{statusCounts.preparing}</NumberStyled>
                  </CardContentStyled>
                </AdminCard>
              </Grid>
              <Grid item xs={12} md={3}>
                <AdminCard>
                  <AvatarStyled>
                    <IconStyled fontSize="large">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </IconStyled>
                  </AvatarStyled>
                  <CardContentStyled>
                    <LabelStyled variant="h6">On Route</LabelStyled>
                    <NumberStyled variant="h4">{statusCounts.on_route}</NumberStyled>
                  </CardContentStyled>
                </AdminCard>
              </Grid>
              <Grid item xs={12} md={3}>
                <AdminCard>
                  <AvatarStyled>
                    <IconStyled fontSize="large">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </IconStyled>
                  </AvatarStyled>
                  <CardContentStyled>
                    <LabelStyled variant="h6">Delivered</LabelStyled>
                    <NumberStyled variant="h4">{statusCounts.delivered}</NumberStyled>
                  </CardContentStyled>
                </AdminCard>
              </Grid>
            </Grid>
        
        
        
        
        
            
            <Grid container spacing={2}  marginTop={10} >
              
              {/* Left Side: Cards */}
              <Grid item xs={12} md={6}>
              <div><h3>food</h3></div>
        
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <AdminCard>
                      <AvatarStyled>
                        <IconStyled fontSize="large">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </IconStyled>
                      </AvatarStyled>
                      <CardContentStyled>
                        <LabelStyled variant="h6">Adminstrators</LabelStyled>
                        <NumberStyled variant="h4">{roleCounts.totalAdmins}</NumberStyled>
                      </CardContentStyled>
                    </AdminCard>
                  </Grid>
                  <Grid item xs={6}>
                    <AdminCard>
                      <AvatarStyled>
                        <IconStyled fontSize="large">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </IconStyled>
                      </AvatarStyled>
                      <CardContentStyled>
                        <LabelStyled variant="h6">Customers</LabelStyled>
                        <NumberStyled variant="h4">{roleCounts.totalCustomers}</NumberStyled>
                      </CardContentStyled>
                    </AdminCard>
                  </Grid>
                  <Grid item xs={6}>
                    <AdminCard>
                      <AvatarStyled>
                        <IconStyled fontSize="large">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </IconStyled>
                      </AvatarStyled>
                      <CardContentStyled>
                        <LabelStyled variant="h6">Total Chefs</LabelStyled>
                        <NumberStyled variant="h4">{roleCounts.totalChefs}</NumberStyled>
                      </CardContentStyled>
                    </AdminCard>
                  </Grid>
                  <Grid item xs={6}>
                    <AdminCard>
                      <AvatarStyled>
                        <IconStyled fontSize="large">
                          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                        </IconStyled>
                      </AvatarStyled>
                      <CardContentStyled>
                        <LabelStyled variant="h6">Delivery Mans</LabelStyled>
                        <NumberStyled variant="h4">{roleCounts.totalDeliveries}</NumberStyled>
                      </CardContentStyled>
                    </AdminCard>
                  </Grid>
                </Grid>
              </Grid>
        
              {/* Right Side: Text Area */}
              <Grid item xs={12} md={6}>
                <Box p={2} bgcolor="background.default" borderRadius={1} boxShadow={1}>
                  <Typography variant="h5" gutterBottom>
                    Write Your Content Here
                  </Typography>
                  {/* <Typography variant="body1">
                    This area can be used for writing text, notes, or any other information you want to include in your layout.
                  </Typography> */}
                  <Chart/>
        
                  {/* Add a TextArea or any other content component as needed */}
                </Box>
              </Grid>
            </Grid>
        
        
        
        
        
        </Container>
          );






};

export default AdminDashboard;