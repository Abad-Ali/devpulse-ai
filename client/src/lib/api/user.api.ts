import api from "./axios";

export const getMyProfile = async () => {
  const res = await api.get("/users/me");
  return res.data;
};

export const getProfile = async (username:string) => { 
  const res = await api.get(`/users/${username}`);
  return res.data; 
};

export const updateProfile = async (data: FormData) => { 
  const res = await api.patch('/users/me', data);
  return res.data; 
};

export const changePassword = async (data: payload) => {
  const res = await api.patch('/users/me/password', data);
  return res.data;
}

export const deleteAccount = async () => {
  const res = await api.delete('/users/me/delete-account');
  return res.data;
}