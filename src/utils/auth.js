const tokenStorageKey = "news-explorer-token";
const userStorageKey = "news-explorer-user";
const registeredUsersStorageKey = "news-explorer-users";

export async function checkAuthToken() {
  await Promise.resolve();

  const token = localStorage.getItem(tokenStorageKey);
  const storedUser = localStorage.getItem(userStorageKey);
  if (!token || !storedUser) {
    return null;
  }

  return JSON.parse(storedUser);
}

export async function signIn({ email, password }) {
  await Promise.resolve();

  const normalizedEmail = email.trim().toLowerCase();
  const storedUsers = JSON.parse(
    localStorage.getItem(registeredUsersStorageKey) || "[]",
  );
  const registeredUser = storedUsers.find(
    (user) => user.email.toLowerCase() === normalizedEmail,
  );

  if (!registeredUser) {
    throw new Error("INVALID_CREDENTIALS");
  }
  if (registeredUser.password !== password) {
    throw new Error("INVALID_PASSWORD");
  }

  const user = {
    email: normalizedEmail,
    name: registeredUser.name,
  };
  localStorage.setItem(tokenStorageKey, `news-explorer-token-${Date.now()}`);
  localStorage.setItem(userStorageKey, JSON.stringify(user));
  return user;
}

export async function signUp({ email, username, password }) {
  await Promise.resolve();

  const normalizedEmail = email.trim().toLowerCase();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(normalizedEmail)) {
    throw new Error("INVALID_EMAIL");
  }

  const storedUsers = JSON.parse(
    localStorage.getItem(registeredUsersStorageKey) || "[]",
  );
  if (
    storedUsers.some(
      (registeredUser) =>
        registeredUser.email.toLowerCase() === normalizedEmail,
    )
  ) {
    throw new Error("EMAIL_IN_USE");
  }

  const user = {
    email: normalizedEmail,
    name: username?.trim() || normalizedEmail.split("@")[0],
    password,
  };
  localStorage.setItem(
    registeredUsersStorageKey,
    JSON.stringify([...storedUsers, user]),
  );
  return user;
}

export function signOut() {
  localStorage.removeItem(tokenStorageKey);
  localStorage.removeItem(userStorageKey);
}
