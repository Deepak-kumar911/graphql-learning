import React from 'react'
import Header from '../../components/common/Header'
import BlogGrid from '../../components/common/BlogGrid'
import { Box, Button, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function MyAllBlogs() {
   const navigate = useNavigate()
   const dummyBlogs = [
      {
        title: 'The Future of JavaScript',
        description: 'Exploring new trends in JS...',
        image: 'https://source.unsplash.com/random/400x200?code',
        author: 'John Doe',
        category: 'Technology',
      },
      {
        title: 'Travel Guide to Japan',
        description: 'Everything you need to know...',
        image: 'https://source.unsplash.com/random/400x200?travel',
        author: 'Jane Smith',
        category: 'Travel',
      },
      {
         title: 'Travel Guide to Japan',
         description: 'Everything you need to know...',
         image: 'https://source.unsplash.com/random/400x200?travel',
         author: 'Jane Smith',
         category: 'Travel',
       },
       {
         title: 'Travel Guide to Japan',
         description: 'Everything you need to know...',
         image: 'https://source.unsplash.com/random/400x200?travel',
         author: 'Jane Smith',
         category: 'Travel',
       },
      // add more...
    ];
    
  return (
    <div>
      <Header/>
      <Container sx={{ mt: 5 }}>
      <Box dir="rtl" marginY={3}>
      <Button onClick={()=>navigate('/create-blog')} variant="outlined">Add New</Button>
         </Box>
      <BlogGrid blogs={dummyBlogs}/>
      </Container>
      </div>
  )
}
