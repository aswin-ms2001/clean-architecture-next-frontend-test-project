const API_URL = process.env.NEXT_PUBLIC_API_URL;

export async function signup(data:{
    name:string,
    email:string,
    password:string
}) {
    const response = await fetch(
        `${API_URL}/auth/signup`,
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json",
            },
            body:JSON.stringify(data),
        }
    );

    return response.json();
};


export async function login(data:{email:string;password:string}) {
    const response = await fetch(
        `${API_URL}/auth/login`,
        {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials:"include",
        body: JSON.stringify(data),
        }
    );
    return response.json();
}


export async function logout() {
  const response = await fetch(
    `${API_URL}/auth/logout`,
    {
      method: "POST",
      credentials: "include",
    }
  );

  if (!response.ok) {
    throw new Error(
      "Logout failed"
    );
  }

  return response.json();
}