import {
   AppBar, Toolbar, Typography, InputBase, Box,
   IconButton, MenuItem, Select,
 } from '@mui/material';
 import { Search } from '@mui/icons-material';
 import { useState } from 'react'

export default function BlogSearch({ categories, selectedCategory, onCategoryChange, onSearch }) {
   const [anchorEl, setAnchorEl] = useState(null);
   const [searchQuery, setSearchQuery] = useState('');
 

 
   const handleSearch = (e) => {
     if (e.key === 'Enter') {
       onSearch(searchQuery);
     }
   };
   return (
      <div>
      <AppBar position="static" color="transparent">
       <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap' }}>

 
         <Select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            size="small"
            sx={{ mx: 2, color: 'black', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 1 }}
         >
            {categories.map((cat) => (
               <MenuItem key={cat} value={cat}>
                  {cat}
               </MenuItem>
            ))}
         </Select>

         <Box
            sx={{
               display: 'flex',
               alignItems: 'center',
               backgroundColor: 'rgba(255,255,255,0.15)',
               borderRadius: 1,
               px: 2,
               flex: 1,
               maxWidth: 400,
            }}
         >
            <Search sx={{ mr: 1 }} />
            <InputBase
               placeholder="Search blogs…"
               fullWidth
               value={searchQuery}
               onChange={(e) => setSearchQuery(e.target.value)}
               onKeyDown={handleSearch}
               sx={{ color: 'black' }}
            />
         </Box>
       </Toolbar>
     </AppBar>

      </div>
   )
}
