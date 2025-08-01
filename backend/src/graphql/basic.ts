import { ApolloServer } from "@apollo/server";
import {startStandaloneServer} from"@apollo/server/standalone";
import {GraphQLError} from 'graphql'

const typeDefs = `#graphql
type User {
  id: String
  name: String
  email: String
  phone:String,
  address:String
  }

  type Query {
    users: [User]
    user(id:String!):User
  }
  
  type Mutation{
  addUser(name: String!, email: String!,phone:String,address:String): String
  updateUser(id:String!,name:String,email:String,phone:String,address:String):String
  deleteUser(id:String!):String
  }
`;
    

const userList:{id:String,name:String,email:String,address:String,phone:String}[]=[]

const resolvers = {
  Query: {
    users: () => userList,
    user:(parent:Object,args:Object,context:Object,info:Object)=>{
      const {id} = args as{id:String}
      console.log("context",context)
      let user = userList?.find((user,index:Number)=>user.id==id)
      if(user){
        return user
      }
      throw new GraphQLError('You are not authorized to perform this action.', {
        extensions: {
          code: 'FORBIDDEN',
          status:403
        },
      });
    }
  },
  Mutation:{
    addUser:(obj:Object, args:Object, context:Object, info:Object)=>{
      const {name,email,address,phone} = args as {name:String,email:String,address:String,phone:String}
      const id = String(userList?.length +1)
      userList.push({id,name,email,address:address,phone})
      return "User added successfully"
    },
    updateUser:(obj:Object, args:Object, context:Object, info:Object)=>{
      const {id,name,email,address,phone} = args as {id:String,name:String,email:String,address:String,phone:String}
      let user = userList?.find((user,index)=>user?.id==id)
      if(user){
        userList[userList?.indexOf(user)] = {id,name,email,address,phone}
        return "User added successfully"
      }
      return new Error ("User not found")
    },
    deleteUser:(obj:Object, args:Object, context:Object, info:Object)=>{
      const {id} = args as {id:String,}
      let user = userList?.find((user,index)=>user?.id==id)
      if(user){
        userList.splice(userList?.indexOf(user),1)
        return "User deleted successfully"
      }
      return new Error ("User not found")
    }

  }
};
const server = new ApolloServer({
  typeDefs,
  resolvers
})

const {url} = await startStandaloneServer(server,{
  listen:{port:4000},
  context:async({req})=>({
    token: req.headers.authorization || "",
    dbConnection:"mongodb://localhost:27017",
  })
})

console.log(`🚀  Server ready at: ${url}`,"love you all");