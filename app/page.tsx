"use client";
import LoginButton from "@/components/LoginButton";
import { SessionProvider, signIn, signOut, useSession } from "next-auth/react";

export default function Home() {
 return(
  <SessionProvider>
    <LoginButton/>
  </SessionProvider>
 )
}