import { useGenericMutation } from "."
export const useSigninMutation = () =>{
    return useGenericMutation("/api/auth/login/")
}