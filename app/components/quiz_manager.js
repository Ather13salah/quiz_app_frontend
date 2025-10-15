const handleRequest = async (url, options = {}) => {
  try {
    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    const req = await fetch(`${BASE_URL}${url}`, {
      credentials: "include",
      ...options,
    });

    const response = await req.json();

    return response;
  } catch {
    return { error: "The server is not working" };
  }
};

export class Auth {
  async signUp(name, email, password) {
    return handleRequest("/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        email: email,
        password: password,
      }),
    });
  }

  async logIn(name, password) {
    return handleRequest("/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        password: password,
      }),
    });
  }
  async logOut() {
    return handleRequest("/auth/logout", {
      method: "POST",
      
    });
  }
  async resetPassword(name, password) {
    return handleRequest("/auth/forget-passw", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name,
        password: password,
      }),
    });
  }
}
export class QuizManager {}

export const userInfo = async() =>{
  return handleRequest('/protected/profile',{method:"GET"})

} 
