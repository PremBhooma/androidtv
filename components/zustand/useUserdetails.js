import { create } from 'zustand';

export const useUserdetails = create((set) => ({
  userInfo: null,
  isLogged: false,
  access_token: null,

  updateAuthDetails: (data, token) => {
    set({
      userInfo: data,
      isLogged: true,
      access_token: token,
    });
  },

  resetAuthdetails: () => {
    set({
      userInfo: null,
      isLogged: false,
      access_token: null,
    });
  },
}));
