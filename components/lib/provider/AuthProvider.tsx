"use client";
import { ReactNode, useEffect, useState } from "react";
import AuthContext from "../context/AuthContext";
import { CredentialType, IUserDetail } from "../types/AuthType";
import axiosInstance from "../services/apiclient";
import Cookies from "js-cookie";

export default function AuthProvider({
  children,
}: Readonly<{ children: ReactNode }>) {
  const [loggedInUser, setLoggedInUser] = useState<undefined | IUserDetail>();
  const [loading, setLoading] = useState<boolean>(true);
  const userLogin = async (
    credentials: CredentialType,
  ): Promise<void | IUserDetail> => {
    //LOGIN LOGIC
    try {
      // const response = await fetch(`https://dummyjson.com/auth/login`,{
      //     method:"POST",
      //     body: JSON.stringify(credentials),
      //     headers: {
      //         "Content-Type": "application/json"
      //     }

      // })
      // const loginResponse = await response.json()
      // console.log(loginResponse)

      const loginResponse = (await axiosInstance.post(
        "/auth/login",
        credentials,
      )) as unknown as { accessToken: string };
      Cookies.set("auAc_59", loginResponse.accessToken, {
        secure: true,
        sameSite: "Lax",
        expires: 1,
      });
      return await getLoggedInUser();
    } catch (exception) {
      console.log("Get loggedInUser:", exception);
    } finally {
      setLoading(false);
    }
  };

  const getLoggedInUser = async (): Promise<void | IUserDetail> => {
    try {
      const token = Cookies.get("auAc_59");
      const response = (await axiosInstance.get("/auth/me", {
        headers: {
          Authorization: "Bearer" + token,
        },
      })) as unknown as IUserDetail;
      setLoggedInUser(response);
      return response;
    } catch (exception) {
      console.log("GetLoggedInUser:", exception);
    }
  };

  useEffect(() => {
    getLoggedInUser();
  }, []);
  return (
    <>
      {loading ? (
        <>Loading...</>
      ) : (
        <AuthContext.Provider
          value={{
            loggedInUser: loggedInUser,
            login: userLogin,
            getLoggedInUser: getLoggedInUser,
          }}
        ></AuthContext.Provider>
      )}
    </>
  );
}
