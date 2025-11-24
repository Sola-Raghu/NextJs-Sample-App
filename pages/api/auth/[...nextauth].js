import NextAuth from "next-auth";
import GithubProvider from "next-auth/providers/github";


export const authOptions = {
    providers: [
        GithubProvider({
            clientId: 'Ov23liE1oc3S6gVHunlK',
            clientSecret: '590e087583892b571631a21f6c2442efba5a2b16',
        })
    ]
}

export default NextAuth(authOptions);