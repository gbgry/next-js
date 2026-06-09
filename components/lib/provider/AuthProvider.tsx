"use client";
import { ReactNode, useState } from "react";
import AuthContext from "../context/AuthContext";
import { CredentialType, IUserDetail } from "../types/AuthType";
import axiosInstance from "../services/apiclient";

export default function AuthProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [loggedInUser, setLoggedInUser] = useState<undefined | IUserDetail>();
  const userLogin = async (
    credentials: CredentialType,
  ): Promise<void | IUserDetail> => {
    //LOGIN LOGIC
  try{
    // const response = await fetch(`https://dummyjson.com/auth/login`,{
    //     method:"POST",
    //     body: JSON.stringify(credentials),
    //     headers: {
    //         "Content-Type": "application/json"
    //     }

    // })
    // const loginResponse = await response.json()
    // console.log(loginResponse)

    const loginResponse = await axiosInstance.post('/auth/login',credentials) as unknown as {accessToken: string};
  } catch(exception){
    console.log(exception)
  }
  };

  const getLoggedInUser = async (): Promise<void | IUserDetail> => {
    //
  };
  return (
    <>
      <AuthContext.Provider
        value={{
          loggedInUser: loggedInUser,
          login: userLogin,
          getLoggedInUser: getLoggedInUser,
        }}
      ></AuthContext.Provider>
    </>
  );
}
