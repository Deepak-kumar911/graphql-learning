import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Button, Box, Container, Card, CardContent, Typography } from '@mui/material';
import { useLazyQuery, useMutation } from '@apollo/client';
import { registerUserQl } from '../../utils/graphql/graphqlResolvers';
import {toast}  from 'react-hot-toast'
import { loginTokenKey, setToken } from '../../utils/helperFunction';
import { UseUserContext } from '../../context/mainContext';
import { Link, useNavigate } from 'react-router-dom';

const SignUpForm = () => {
  const {details,setDetails} = UseUserContext()
  const navigate = useNavigate()
  const [registerUserApi, { data, loading,error }] = useMutation(registerUserQl,
    {
    onError:(err)=>{toast.error(`Submission error! ${err.message}`)},
    onCompleted:handleOnComplete
  });

  function handleOnComplete(value){
    if(value?.registerUser?.status==201){
      toast.success(value?.registerUser?.message)
      setToken(loginTokenKey,value?.registerUser?.data?.token)
      setDetails({...details,login:true})
      navigate("/profile")
    }
  }

  const formik = useFormik({
    initialValues: { name: '', email: '', password: '', confirmPassword: '' },
    validationSchema: Yup.object({
      name: Yup.string().required('Required'),
      email: Yup.string().email('Invalid email').required('Required'),
      password: Yup.string().min(6, 'Minimum 6 characters').required('Required'),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Required'),
    }),
    onSubmit: (values)=> registerUserApi({variables:values}),
  });


  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
    <Card>
      <CardContent>
        <Typography variant="h5" align="center" gutterBottom>
          Sign Up
        </Typography>
        <Box component="form" onSubmit={formik.handleSubmit} noValidate sx={{ mt: 1 }}>
      <TextField
        fullWidth
        margin="normal"
        label="Name"
        name="name"
        {...formik.getFieldProps('name')}
        error={formik.touched.name && Boolean(formik.errors.name)}
        helperText={formik.touched.name && formik.errors.name}
      />

      <TextField
        fullWidth
        margin="normal"
        label="Email"
        name="email"
        {...formik.getFieldProps('email')}
        error={formik.touched.email && Boolean(formik.errors.email)}
        helperText={formik.touched.email && formik.errors.email}
      />

      <TextField
        fullWidth
        margin="normal"
        label="Password"
        type="password"
        name="password"
        {...formik.getFieldProps('password')}
        error={formik.touched.password && Boolean(formik.errors.password)}
        helperText={formik.touched.password && formik.errors.password}
      />

      <TextField
        fullWidth
        margin="normal"
        label="Confirm Password"
        type="password"
        name="confirmPassword"
        {...formik.getFieldProps('confirmPassword')}
        error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
        helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
      />

     <p className='py-2'>Already have an account? <Link to="/">login</Link></p>
      <Button type="submit" loading={loading} disabled={loading} fullWidth variant="contained" color="success" sx={{ mt: 2 }}>
       Sign Up
      </Button>
    </Box>
      </CardContent>
    </Card>
  </Container>

  );
};

export default SignUpForm;
