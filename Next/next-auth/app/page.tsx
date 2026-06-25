// "use client";
import { getServerSession } from "next-auth";
import { authOptions } from "./lib/auth";


export default async function Home() {
  const data = await getServerSession(authOptions);
  console.log("session -",data);
  return <div>{JSON.stringify(data)}</div>
}
