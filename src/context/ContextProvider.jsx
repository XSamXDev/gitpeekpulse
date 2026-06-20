import  { useState } from 'react'
import UserContext from './Context'

function ContextProvider({children}) {
    const [data,setData] = useState({})
    const [error, setError] = useState("")
    
  return (
   <UserContext.Provider  value={{data,setData,error,setError}}>
    {children}
   </UserContext.Provider>
  )
}

export default ContextProvider