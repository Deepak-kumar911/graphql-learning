import { gql, useMutation } from '@apollo/client';

export const registerUserQl = gql`
  mutation registerUser($email: String!,$password:String!,$name:String!) {
   registerUser(name: $name,email:$email,password:$password) {
    status
   message
   data
    }
  }
`;

export const loginUserQl = gql`
  mutation loginUser($email: String!,$password:String!) {
    loginUser(email:$email,password:$password) {
    status
   message
   data
    }
  }
`;
