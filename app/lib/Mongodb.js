import { MongoClient } from "mongodb";
const uri = process.env.MONGODB_URI;

if(!uri) {
    throw new Error("Please add URI in process.env.MONGODB_UR")
}
const client = new MongoClient(uri);
const clientpromise = client.connect();
export default clientpromise