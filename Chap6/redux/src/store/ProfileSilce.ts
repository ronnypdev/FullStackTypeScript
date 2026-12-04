import { createSlice, PayloadAction } from '@reduxjs/toolkit';
export type Profile = {
  id: string;
  userName: string;
  fullName: string;
  email: string;
  description: string;
} | null;
