import express from 'express';
import cors from 'cors';
import { config } from 'dotenv';
import {connectDB} from './utils/dbConnection.ts';
import  {expressMiddleware} from '@apollo/server/express4'
import { createApolloServer } from './graphql/graphqlServer.ts';
import morgan from 'morgan'

config();
connectDB();

const app = express();
app.use(cors({origin:'*'}));
app.use(express.json());
app.use(morgan("dev"));

app.get('/', (_, res) => {
  res.send('Server running!');
});

const apolloServer = createApolloServer();
await apolloServer.start();

app.use('/graphql', expressMiddleware(apolloServer));


app.listen(process.env.PORT, () => {
  console.log('Server is listening on http://localhost:5000');
});
