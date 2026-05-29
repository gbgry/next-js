import { z } from "zod";

export const LoginDTO = z.object({
  username: z.string().nonempty("Username is required"),
  password: z.string().nonempty("Password is required"),
});

export type CredentialType = z.infer<typeof LoginDTO>;

export interface IUserDetail{
    id: number,
    firstname: string,
    maidenName: string,
    lastName: string,
    username: string,
    email: string,
    role: string,
    image: string
}

export interface IAuthContext {
    loggedInUser: null | IUserDetail,
    login(credential: CredentialType): Promise <void | IUserDetail>,
    getLoggedInUser(): Promise<void | IUserDetail>

}