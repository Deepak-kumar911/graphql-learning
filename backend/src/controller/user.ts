import { Blog } from "../model/blog";
import { User } from "../model/user";
import { GraphQLError } from "graphql";
import { Message } from "../utils/constant";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'


export const getUserProfileById =async(_:any,args:object)=>{
   const {id} = args as {id:String}
   try {
      const user = await User.findById(id).select('-password -__v')
      if(!user){
         throw new GraphQLError('User not found',{
            extensions:{
               code:'BAD_USER_INPUT',
               statusCode:404
            }
         })
      }
      return user
   } catch (error) {
      throw new GraphQLError('Something went wrong',{
         extensions:{
            code:'INTERNAL_SERVER_ERROR',
            statusCode:500
         }
      })
   }

}

export const registerUser = async(_:any,args:object)=>{
   const {name,email,password} = args as {name:string,email:string,password:string}
   try {
      let user = await User.findOne({email:{$regex:email,$options:'i'},isActive:true})
      if(user){
         return new GraphQLError(Message.USER_ALREADY_EXISTS, {
            extensions: {
              code: 'INVAILD_INPUT',
            },
          });
          
      }
      let passwordEncrypt = await bcrypt.hash(password,12)
      user = new User({name,email,password:passwordEncrypt })
      await user.save()
      const token = jwt.sign({_id:user?._id},process.env.SECREAT_KEY as string )
     return { status:201,message:Message.USER_REGISTER_SUCCESSFULLY, data:{token}}
   } catch (error) {
      throw new GraphQLError(Message.SOMETHING_WENT_WRONG, {
         extensions: {
           code: 'INTERNAL_SERVER_ERROR',
         },
       });
   }
}

export const loginUser = async(_:any,args:Object)=>{
   const {email,password} = args as {email:string,password:string}
   try {
      let user = await User.findOne({email:{$regex:email,$options:'i'},isActive:true})
      if(!user){
         return new GraphQLError(Message.USER_NOT_FOUND, {
            extensions: {
              code: 'INVAILD_INPUT',
            },
          });
          
      }
      let isVerify = await bcrypt.compare(password,user?.password as string)
      if(isVerify){
         const token = jwt.sign({_id:user?._id},process.env.SECREAT_KEY as string )
        return { status:201,message:Message.USER_LOGIN_SUCCESSFULLY, data:{token}}
      }
      return new GraphQLError(Message.INVALID_CREDENTIALS, {
         extensions: {
           code: 'AUNTHORIZED',
         },
       });
   } catch (error) {
      throw new GraphQLError(Message.SOMETHING_WENT_WRONG, {
         extensions: {
           code: 'INTERNAL_SERVER_ERROR',
         },
       });
   }
}