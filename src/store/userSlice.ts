import { createSlice } from "@reduxjs/toolkit";

interface IUserSlice {
  users: [];
  userId: string;
  isLogin: boolean;
  role: string;
  currentUser: any;
  chooseUser: any;
  level: number;
  loading: boolean;
  avatarLoading: boolean;
  error: string | null;
}

const initialState: IUserSlice = {
  users: [],
  userId: "",
  isLogin: false,
  role: "",
  currentUser: {},
  chooseUser: {},
  level: 0,
  loading: false,
  avatarLoading: false, // 👈
  error: null, // 👈
};

const userSlice = createSlice({
  name: "userSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

  },
});

export default userSlice.reducer;
