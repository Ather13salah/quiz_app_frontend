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
  async editProfile(name, email,user_id) {
    return handleRequest(`/auth/edit-profile?user_id=${user_id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: name,
        email: email,
      }),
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
  async checkAuth() {
    return handleRequest("/check-auth", {
      method: "GET",
    });
  }
}
export class QuizManager {
  async getQuestions(category,level) {
    return handleRequest(`/quiz/quiz-questions?category=${category}&level=${level}`, {
      method: "GET",
    });
  }
  async getHistory(user_id) {
    return handleRequest(`/profile/get-history?user_id=${user_id}`, {
      method: "GET",
    });
  }
  async submit(answers) {
    return handleRequest(`/quiz/submit`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(answers),
    });
  }
}

export const userInfo = async (user_id) => {
  return handleRequest(`/profile/user-info?user_id=${user_id}`, {
    method: "GET",
  });
};

export function getUserID() {
  const cookies = document.cookie.split(";");
  for (let cookie of cookies) {
    cookie = cookie.trim();
    if (cookie.startsWith("user_id")) {
      return cookie.split("=")[1];
    }
  }
  return null;
}
