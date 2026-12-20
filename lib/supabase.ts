import {createClient} from "@supabase/supabase-js"

const supabseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonkey = process.env.EXPO_PUBLIC_SUPABASE_KEY!;


export const supabase = createClient(supabseUrl, supabaseAnonkey);

export function createClerkSupabaseClient(
    getToken: ()=> Promise<string|null>,
){
    return createClient(supabseUrl, supabaseAnonkey,{
        async accessToken(){
            return getToken;
        },
    });
}