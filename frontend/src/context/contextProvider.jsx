import { useState } from "react";
import { AuthContext } from "./authContext";
const ContextProvider=({children})=>{
    const [userName, setUserName]=useState();
    
    return(
        <AuthContext.Provider value={{userName, setUserName}}>
            {children}
        </AuthContext.Provider>
    )

}

export default ContextProvider;