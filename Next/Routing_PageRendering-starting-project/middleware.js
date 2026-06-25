import { NextResponse } from "next/server"

export function middleware(request){
    console.log("--------GET Call",request);
    
    return NextResponse.next()
}

export const config={
    matcher: '/news'
}