import clientpromise from "@/app/lib/Mongodb";
 
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

 export async function POST(request){
        const session = await getServerSession(authOptions);
            if (!session?.user?.email) {
           redirect("/");
         }
         
     const data = await request.formData();
    let url = data.get("url");
     const shorturl = data.get("shorturl")
         
  const client = await clientpromise;
    const db = client.db("UrlShortener");
    const collection = db.collection("url");
    if(!/^https?:\/\//i.test(url)){
       url = `https://${url}`;
    }
    // check if short url already exist ot not

    const u = await collection.findOne({
        shorturl : shorturl,
        user : session.user.email
    })
    if(!u) {
         await collection.insertOne({
            url: url,
            shorturl : shorturl, 
            user : session.user.email
         });
          const u = await collection.find({
            user : session?.user?.email
          }).toArray();
    if(u) {
return NextResponse.json({
        success : true ,
        body : u 
       })
    } else {
        return NextResponse.json({
            success : false
        })
    }
           
    } else{
          return NextResponse.json({
         success : false,
         error : true ,
         message : "Error"
       
         
    })
    }
     
     
    }
    export async function GET(request) {
         const session = await getServerSession(authOptions);
            if (!session?.user?.email) {
           redirect("/login");
         }
         
  
     
  const client = await clientpromise;
    const db = client.db("UrlShortener");
    const collection = db.collection("url");
     
    const u = await collection.find({
        user : session?.user?.email
    }).toArray();
    if(u) {
return NextResponse.json({
        success : true ,
        body : u 
       })
    } else {
        return NextResponse.json({
            success : false
        })
    }
       
    }