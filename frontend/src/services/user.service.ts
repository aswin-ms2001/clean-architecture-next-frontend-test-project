const API_URL =
  process.env.NEXT_PUBLIC_API_URL;

export async function getProfile() {
  const response = await fetch(
    `${API_URL}/users/profile`,
    {
      method: "GET",
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch profile"
    );
  }

  return response.json();
}