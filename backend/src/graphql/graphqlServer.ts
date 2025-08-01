import { userTypeDefs } from "./typeDefs/user";
import { userResolvers } from "./resolvers/user";
import { mergeTypeDefs, mergeResolvers } from "@graphql-tools/merge";
import { ApolloServer } from "@apollo/server";
 
export const typeDefs = mergeTypeDefs([userTypeDefs]);
export const resolvers = mergeResolvers([userResolvers]);

export const createApolloServer = () => {
  const server = new ApolloServer({
    typeDefs,
    resolvers,
  });
  return server;
};
