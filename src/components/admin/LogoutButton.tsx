"use client";
import { createAuthClient } from "better-auth/react";

const authClient = createAuthClient();

export default function LogoutButton() {
  return (
    <button
      type="button"
      onClick={async () => {
        await authClient.signOut();
        location.assign("/admin/login");
      }}
      className="eyebrow link-u pb-1"
    >
      Déconnexion
    </button>
  );
}
