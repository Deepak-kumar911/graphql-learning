import { useFormik } from 'formik';
import * as Yup from 'yup';
import { TextField, Button, Box, Container, Card, CardContent, Typography } from '@mui/material';
import { useMutation } from '@apollo/client';
import { loginTokenKey, setToken } from '../../utils/helperFunction';
import toast from 'react-hot-toast';
import { loginUserQl } from '../../utils/graphql/graphqlResolvers';
import { UseUserContext } from '../../context/mainContext';
import { Link, useNavigate } from 'react-router-dom';

const SignInForm = () => {
  const { details, setDetails } = UseUserContext()
  const navigate = useNavigate()
  const [loginUserApi, { data, loading, error }] = useMutation(loginUserQl,
    {
      onError: (err) => { toast.error(`Submission error! ${err.message}`) },
      onCompleted: handleOnComplete
    });

  function handleOnComplete(value) {

    if (value?.loginUser?.status == 201) {
      toast.success(value?.loginUser?.message)
      setToken(loginTokenKey, value?.loginUser?.data?.token)
      setDetails({ ...details, login: true })
      navigate("/profile")
    }
  }
  const formik = useFormik({
    initialValues: { email: '', password: '' },
    validationSchema: Yup.object({
      email: Yup.string().email('Invalid email').required('Required'),
      password: Yup.string().min(6, 'Minimum 6 characters').required('Required'),
    }),
    onSubmit: (values) => loginUserApi({ variables: values }),
  });

  return (
    <Container maxWidth="sm" sx={{ mt: 8 }}>
      <Card>
        <CardContent>
          <Typography variant="h5" align="center" gutterBottom>
            Sign In
          </Typography>
          <Box component="form" onSubmit={formik.handleSubmit} noValidate sx={{ mt: 1 }}>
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
            <p className='py-2'>Don't have an account? <Link to="/register">register</Link></p>
            <Button type="submit" loading={loading} disabled={loading} fullWidth variant="contained" color="primary" sx={{ mt: 2 }}>
              Sign In
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Container>

  );
};

export default SignInForm;
