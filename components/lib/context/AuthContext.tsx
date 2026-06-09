import { createContext } from "react";
import { IAuthContext } from "../types/AuthType";

const AuthContext = createContext<IAuthContext>({
    loggedInUser: undefined,
    login: async() =>{},
    getLoggedInUser: async() => {}

})


export default AuthContext