import gql from 'graphql-tag'

export const blogTypeDefs = gql`
 type User {
 id:ID!
 img:String
 name:String
 email:String
 phone:String
 city:String
 address:String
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

 type Query {
 getAllBlogs:[Blog]
 getBlogById(id:ID!):Blog
 }
`