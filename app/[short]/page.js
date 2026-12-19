 
 import clientpromise from "../lib/Mongodb";
 import { redirect , notFound } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "../api/auth/[...nextauth]/route";
 export default async function redirectpage({params}) {
 const session = await getServerSession(authOptions);
            if (!session?.user?.email) {
           redirect("/");
         }
         
const {short} = await params ;
 const client = await clientpromise;
    const db = client.db("UrlShortener");
    const collection = db.collection("url");
    
   

    const u = await collection.findOne({
        shorturl : short
    })
    if(!u){
       
         notFound();
    }
    redirect(u.url)
 }
