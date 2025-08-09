import { useGenericMutation } from "./useGenericMutation";

export const useSignupMutation = () =>{
    return useGenericMutation("/api/auth/signup/")
}