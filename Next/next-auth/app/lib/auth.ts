import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from  "next-auth/providers/google"

export const authOptions: NextAuthOptions = {
    providers: [CredentialsProvider({
        name: "Credentials",
        credentials: {
            email: {
                label: "Email",
                type: "email",
                placeholder: "Enter your Email"
            },
            password: {
                lable: "Password",
                type: "password",
            }
        },

        async authorize(credentials) {
            console.log("credentials - ", credentials);
            return {
                id: "1",
                name: "Akshay",
                email: "akshaytest@gmail.com"
            }
        },
    }),
    GoogleProvider({
        clientId :process.env.GOOGLE_CLIENT_ID!,
        clientSecret : process.env.GOOGLE_CLIENT_SECRET!,
        authorization:{
            params:{
                prompt : "consent",
                access_type : "offline",
                response_type: "code"
            }
        }
    })
    ],
    session: {
        strategy: "jwt"
    },
    secret: process.env.NEXTAUTH_SECRET,
    callbacks : {
        async jwt({token, user}){
            if(user){
                token.id=user.id;
            }
            return token;
        },
        async session({user, token, session}){
            console.log("user - ", user,"session -" ,session,"token - ", token);
                if(session.user){
                    // @ts-ignore
                    session.user.id = token.id;
                } 
                return session;
            }
    }
}
