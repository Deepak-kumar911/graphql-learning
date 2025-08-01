import { Container, Typography } from '@mui/material';
import Header from '../../components/common/Header';
import BlogGrid from '../../components/common/BlogGrid';
import BlogSearch from '../../components/common/BlogSearch';
import { useState } from 'react';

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
  // add more...
];

const categories = ['All', 'Technology', 'Travel', 'Health', 'Lifestyle'];

const AllBlog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [search, setSearch] = useState('');

  const filteredBlogs = dummyBlogs.filter((blog) =>
    (selectedCategory === 'All' || blog.category === selectedCategory) &&
    blog.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onSearch={setSearch}
      />
      <Container sx={{ mt: 4 }}>
        <BlogSearch 
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            onSearch={setSearch}
        />
        <Typography variant="h5" sx={{ mb: 2 }}>
          Featured Blogs
        </Typography>
        <BlogGrid blogs={filteredBlogs} />
      </Container>
    </>
  );
};

export default AllBlog;
