import { auth } from "../src/lib/auth";
import { client } from "../src/db";

// Crée un compte, ou change le mot de passe (et le rôle) d’un compte existant.
async function main() {
  const email = process.env.USER_EMAIL?.trim().toLowerCase();
  const password = process.env.USER_PASSWORD;
  const role = process.env.USER_ROLE || "gestionnaire";
  if (
    !email?.includes("@") ||
    !password ||
    password.length < 12 ||
    !["admin", "gestionnaire"].includes(role)
  ) {
    throw new Error(
      "USER_EMAIL, USER_PASSWORD (12 caractères min.) et USER_ROLE (admin | gestionnaire) requis.",
    );
  }

  const ctx = await auth.$context;
  const hash = await ctx.password.hash(password);
  const found = await ctx.internalAdapter.findUserByEmail(email);

  if (found) {
    await ctx.internalAdapter.updateUser(found.user.id, { role });
    await ctx.internalAdapter.updatePassword(found.user.id, hash);
    await ctx.internalAdapter.deleteUserSessions(found.user.id); // déconnecte partout
  } else {
    const user = await ctx.internalAdapter.createUser(
      {
        email,
        name: process.env.USER_NAME || email.split("@")[0]!,
        emailVerified: true,
        role,
      },
      { method: "admin" },
    );
    await ctx.internalAdapter.linkAccount({
      userId: user.id,
      providerId: "credential",
      accountId: user.id,
      password: hash,
    });
  }
  console.log(
    `${found ? "Compte mis à jour" : "Compte créé"} : ${email} (${role})`,
  );
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => client.end());
