"use client";

import { useEffect } from "react";

import { getProfile } from "@/services/user.service";

import {
  setUser,
  setLoading,
} from "@/features/auth/authSlice";

import { useAppDispatch } from "@/store/hooks";

export default function AuthInitializer() {
  const dispatch =
    useAppDispatch();

  useEffect(() => {
    const initializeAuth =
      async () => {
        try {
          const response =
            await getProfile();

          dispatch(
            setUser({
              userId:
                response.userId,
            })
          );
        } catch (error) {
          console.error(error);
        } finally {
          dispatch(
            setLoading(false)
          );
        }
      };

    initializeAuth();
  }, [dispatch]);

  return null;
}