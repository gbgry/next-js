"use client";
import { ReactNode, useState } from "react";
import AuthContext from "../context/AuthContext";
import { CredentialType, IUserDetail } from "../types/AuthType";

export default function AuthProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [loggedInUser, setLoggedInUser] = useState<undefined | IUserDetail>();
  const userLogin = async (
    credentials: CredentialType,
  ): Promise<void | IUserDetail> => {
    //LOGIN LOGIC
    console.log("Context:", credentials);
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
