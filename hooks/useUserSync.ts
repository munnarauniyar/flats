import { useUser } from "@clerk/expo"

export const useUserSync = ()=>{
    const {user} = useUser();
}