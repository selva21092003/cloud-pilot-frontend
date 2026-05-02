"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { Button } from "./ui/button";

export default function LoginButton() {
  const { data: session } = useSession();

  const handleLogout = async () => {
    await signOut({ redirect: false });

    // 2. Logout from Keycloak
    window.location.href =
      "http://localhost:8085/realms/cloudpilot/protocol/openid-connect/logout?redirect_uri=http://localhost:3000";
  };

  if (!session) {
    return <Button size="default" onClick={() => signIn("keycloak")}>Get Started</Button>;
  }

  return (
    <>
      <p>Welcome {session.user?.name}</p>
      <button onClick={() => handleLogout()}>Logout</button>
    </>
  );
}