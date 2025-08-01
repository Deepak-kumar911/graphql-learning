import { getUserProfileById, loginUser, registerUser } from "../../controller/user"
import GraphQLJSON, { GraphQLJSONObject } from 'graphql-type-json';


export const userResolvers = {
   JSON:GraphQLJSON,
   JSONObject: GraphQLJSONObject,
   
   Query:{
    getUserById:getUserProfileById
   },

   Mutation: {
      registerUser,
      loginUser
   }
}