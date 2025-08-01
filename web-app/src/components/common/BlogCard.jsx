import { Card, CardMedia, CardContent, Typography, Box } from '@mui/material';

const BlogCard = ({ title, description, image, author }) => {
  return (
    <Card sx={{ height: '100%' }}>
      <CardMedia component="img" height="180" image={image} alt={title} />
      <CardContent>
        <Typography variant="h6">{title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {description}
        </Typography>
        <Box sx={{ fontSize: '0.875rem', fontStyle: 'italic', color: 'gray' }}>
          By {author}
        </Box>
      </CardContent>
    </Card>
  );
};

export default BlogCard;
