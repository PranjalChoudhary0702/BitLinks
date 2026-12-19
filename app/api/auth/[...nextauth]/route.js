import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import clientpromise from "@/app/lib/Mongodb";
export const authOptions = {
    providers: [
        GoogleProvider({
            clientId: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        }),
    ],

 callbacks: {
    async signIn({ user }) {
      try {
       const client = await clientpromise;
    const db = client.db("UrlShortener");
    const collection = db.collection("user");
    

        const existingUser = await collection.findOne({
          email: user.email,
        });

        if (!existingUser) {
          await collection.insertOne({
            name: user.name,
            email: user.email,
            image: user.image,
            
          });
        }

        return true;
      } catch (error) {
        console.error("User database error:", error);

        return false ;
      }
    },
  },
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };