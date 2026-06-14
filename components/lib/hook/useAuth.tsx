import { useContext } from "react";
import AuthContext from "../context/AuthContext";


export const useAuth = () => {
    const { loggedInUser, login, getLoggedInUser } = useContext(AuthContext);
    return { loggedInUser, login, getLoggedInUser };
}
