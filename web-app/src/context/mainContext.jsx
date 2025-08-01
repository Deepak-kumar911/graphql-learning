import { createContext,useContext,useState } from "react";

export const userContext = createContext({
   profile:null,
   login:false
})

export const UserContextProvider = ({children})=>{
   const [details,setDetails] = useState(null)

   return (
   <userContext.Provider value={{details,setDetails}}>
      {children}
   </userContext.Provider>
   )
}

export const UseUserContext = ()=>{
   return useContext(userContext)
}