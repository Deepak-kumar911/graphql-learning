import { ApolloClient, InMemoryCache } from '@apollo/client';
import { apiUrl } from '../baseUrl';

export const apolloClient = new ApolloClient({
   uri: apiUrl+"/graphql",
   cache: new InMemoryCache(),
 });
 