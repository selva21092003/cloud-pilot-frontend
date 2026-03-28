"use client";

import { useSession, signIn, signOut } from "next-auth/react";

export default function LoginButton() {
  const { data: session } = useSession();

  const handleLogout = async () => {
    // 1. Logout from NextAuth
    await signOut({ redirect: false });

    // 2. Logout from Keycloak
    window.location.href =
      "http://localhost:8085/realms/cloudpilot/protocol/openid-connect/logout?redirect_uri=http://localhost:3000";
  };

  if (!session) {
    return <button onClick={() => signIn("keycloak")}>Login</button>;
  }

  return (
    <>
      <p>Welcome {session.user?.name}</p>
      <button onClick={() => handleLogout()}>Logout</button>
    </>
  );
}