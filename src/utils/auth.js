const tokenStorageKey = "news-explorer-mock-token";
const userStorageKey = "news-explorer-mock-user";

export async function checkAuthToken() {
  await Promise.resolve();

  const token = localStorage.getItem(tokenStorageKey);
  const storedUser = localStorage.getItem(userStorageKey);
  if (!token || !storedUser) {
    return null;
  }

  return JSON.parse(storedUser);
}

export async function signInMock({ email, username }) {
  await Promise.resolve();

  const user = {
    email,
    name: username?.trim() || email.split("@")[0],
  };
  localStorage.setItem(tokenStorageKey, `mock-token-${Date.now()}`);
  localStorage.setItem(userStorageKey, JSON.stringify(user));
  return user;
}

export function signOutMock() {
  localStorage.removeItem(tokenStorageKey);
  localStorage.removeItem(userStorageKey);
}
