import gql from 'graphql-tag';
import GraphQLJSON, { GraphQLJSONObject } from 'graphql-type-json';

export const userTypeDefs = gql`
scalar JSON
scalar JSONObject

 type User {
 id:ID!
 img:String
 name:String
 email:String
 phone:String
 city:String
 address:String
 isActive:Boolean
 createdAt:String
 updatedAt:String
 blogs:[Blog]
 }

 type Blog {
 id:ID!
 img:String
 heading:String
 title:String
 content:String
 userId:ID!
 createdAt:String
 updatedAt:String
 isActive:Boolean
 }

 type Response {
   status:String
   message:String
   data:JSON
 }

 type Query {
 getAllUserList:[User]
 getUserById(id:ID!):User
 getUserBlogs(id:ID!):[Blog]
 }

 type Mutation {
   registerUser(name:String!,email:String!,password:String!):Response
   loginUser(email:String!,password:String!):Response
 }
`