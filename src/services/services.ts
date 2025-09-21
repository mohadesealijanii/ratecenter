import Cookies from "js-cookie";

// Login and save token in cookies
export const login = async (data: { username: string; password: string }) => {
  const res = await fetch(
    "http://173.208.241.149:8888/IS/api/v1/BaseLogin/Token",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) {
    throw new Error("Login request failed");
  }

  const response = await res.json();
  console.log("Login response:", response);

  if (response.access_token) {
    // Save token in cookies
    Cookies.set("authToken", response.access_token, {
      expires: response.expires_in / 86400, // convert seconds to days
      sameSite: "strict",
    });
  }

  return response;
};

// Helper to get the token from cookies
const getToken = () => {
  const token = Cookies.get("authToken");
  if (!token) throw new Error("No auth token found");
  return token;
};

export const baserCurrency = async (data: any) => {
  const token = Cookies.get("authToken"); // token from login
  const res = await fetch(
    "http://173.208.241.149:8888/IS/api/v1/BaseCurrency/FilterCurrency",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data), // object, not a string
    }
  );

  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || "Failed to fetch currencies");
  }

  return res.json();
};

// Get rates using token from cookies
export const getRateFrom = async (id: number) => {
  const token = getToken();
  const res = await fetch(
    `http://173.208.241.149:8888/IS/api/v1/BaseCurrencyRate/GetRateFrom/${id}`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("Failed to fetch rates");

  const response = await res.json();
  return response;
};

//adminGetRate
export const getRateByCompetitor = async (id: number) => {
  const token = getToken();
  const res = await fetch(
    `http://173.208.241.149:8888/IS/api/v1/AdminGetRage/getRateByCompetitorId/${id}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(id),
    }
  );

  if (!res.ok) throw new Error("Failed to fetch rates");

  const response = await res.json();
  return response;
};
export const myCompetitor = async () => {
  const token = getToken();
  const res = await fetch(
    `http://173.208.241.149:8888/IS/api/v1/AdminGetRage/MyCompetitor`,
    {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );

  if (!res.ok) throw new Error("Failed to fetch rates");

  const response = await res.json();
  return response;
};


//adminUsers
export const filterUser = async (data: Object) => {
  const token = getToken();
  const res = await fetch(
    `http://173.208.241.149:8888/IS/api/v1/AdminUsers/Filter`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) throw new Error("Failed to fetch rates");

  const response = await res.json();
  return response;
};

export const createUser = async (data: Object) => {
  const token = getToken();
  const res = await fetch(
    `http://173.208.241.149:8888/IS/api/v1/AdminUsers/Create`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) throw new Error("Failed to fetch rates");

  const response = await res.json();
  return response;
}

export const updateUser = async (data: Object) => {
  const token = getToken();
  const res = await fetch(
    `http://173.208.241.149:8888/IS/api/v1/AdminUsers/Update`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) throw new Error("Failed to fetch rates");

  const response = await res.json();
  return response;
};

export const deleteUser = async (data: Object) => {
  const token = getToken();
  const res = await fetch(
    `http://173.208.241.149:8888/IS/api/v1/AdminUsers/Delete/${id}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) throw new Error("Failed to fetch rates");

  const response = await res.json();
  return response;
};

export const changeActivate = async (data: Object) => {
  const token = getToken();
  const res = await fetch(
    `http://173.208.241.149:8888/IS/api/v1/AdminUsers/ChangeActivate/${id}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) throw new Error("Failed to fetch rates");

  const response = await res.json();
  return response;
};

