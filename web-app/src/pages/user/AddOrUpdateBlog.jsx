import React from 'react'
import Header from '../../components/common/Header'
import BlogGrid from '../../components/common/BlogGrid'
import { Box, Button, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import TextEditor from '../../components/common/TextEditor';

export default function AddOrUpdateBlog() {
   const navigate = useNavigate()

  return (
   <div>
   <Header/>
   <Container sx={{ mt: 5 }}>
   <Box dir="rtl" marginY={3}>
   <Button onClick={()=>navigate('/create-blog')} variant="outlined">Save</Button>
      </Box>
      <TextEditor/>
   </Container>
   </div>
  )
}
