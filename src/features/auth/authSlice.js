import { createSlice } from '@reduxjs/toolkit';
import { login, register } from '../../services/api/authApi';

const token = localStorage.getItem('token');
const username = localStorage.getItem('username');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    token: token || null,
    username: username || null,
    error: null,
  },
  reducers: {
    loginSuccess: (state, action) => {
      state.token = action.payload.token;
      state.username = action.payload.username;
      state.error = null;
      localStorage.setItem('token', state.token);
      localStorage.setItem('username', state.username);
    },
    loginFailure: (state, action) => {
      state.error = action.payload;
    },
    logout: (state) => {
      state.token = null;
      state.username = null;
      state.error = null;
      localStorage.removeItem('token');
      localStorage.removeItem('username');
    },
    registerSuccess: (state, action) => {
      state.token = action.payload.token;
      state.username = action.payload.username;
      state.error = null;
      localStorage.setItem('token', state.token);
      localStorage.setItem('username', state.username);
    },
    registerFailure: (state, action) => {
      state.error = action.payload;
    }
  }
});

export const { loginSuccess, loginFailure, logout, registerSuccess, registerFailure } = authSlice.actions;

export const loginUser = (username, password) => (dispatch) => {
  try {
    const result = login(username, password);
    dispatch(loginSuccess(result));
  } catch (err) {
    dispatch(loginFailure(err.message));
  }
};

export const registerUser = (username, password) => (dispatch) => {
  try {
    const result = register(username, password);
    dispatch(registerSuccess(result));
  } catch (err) {
    dispatch(registerFailure(err.message));
  }
};

export default authSlice.reducer;
