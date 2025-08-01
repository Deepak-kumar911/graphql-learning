import {
   AppBar, Toolbar, Typography, 
   IconButton, MenuItem, Menu, Avatar
 } from '@mui/material';
 import { useState } from 'react';
import { Link } from 'react-router-dom';
 
 const Header = () => {
   const [anchorEl, setAnchorEl] = useState(null);

   const handleProfileClick = (event) => {
     setAnchorEl(event.currentTarget);
   };
 
   const handleMenuClose = () => setAnchorEl(null);
 
 
   return (
     <AppBar position="static" color="primary">
       <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>
         <Typography variant="h6" sx={{ flex: 1 }}>
           BlogVerse
         </Typography>
 
 
         <IconButton onClick={handleProfileClick} sx={{ ml: 2 }}>
           <Avatar alt="User" src="/static/images/avatar/1.jpg" />
         </IconButton>
 
         <Menu
           anchorEl={anchorEl}
           open={Boolean(anchorEl)}
           onClose={handleMenuClose}
         >
           <MenuItem>Profile</MenuItem>
           <Link to={'/my-all-blog'} style={{textDecoration:'none'}}> <MenuItem>My blogs</MenuItem></Link>
           <MenuItem>Logout</MenuItem>
         </Menu>
       </Toolbar>
     </AppBar>
   );
 };
 
 export default Header;
 