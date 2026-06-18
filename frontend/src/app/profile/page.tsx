"use client";

import { useEffect, useState } from "react";

import { getProfile } from "@/services/user.service";
import { logout } from "@/services/auth.service";
import ProtectedRoute from "@/components/ProtectedRoutes";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Button } from "@/components/ui/button";

import { toast } from "sonner";
import { useRouter } from "next/navigation";

import { setUser } from "@/features/auth/authSlice";
import {
  useAppDispatch,
  useAppSelector,
} from "@/store/hooks";

export default function ProfilePage() {
  const router = useRouter();

  const dispatch =
    useAppDispatch();

  const userId =
    useAppSelector(
      (state) => state.auth.userId
    );

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response =
          await getProfile();

        dispatch(
          setUser({
            userId: response.userId,
          })
        );
      } catch (error) {
        toast.error(
          "Unauthorized"
        );

        router.push("/login");

        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, [dispatch, router]);

  const handleLogout = async () => {
    try {
      await logout();

      toast.success(
        "Logged out successfully"
      );

      router.push("/login");
    } catch (error) {
      toast.error(
        "Logout failed"
      );

      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

 return (
  <ProtectedRoute>
    <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>
            Profile
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p>
            User ID:
          </p>

          <p className="font-mono text-sm">
            {userId}
          </p>

          <Button
            onClick={handleLogout}
            className="w-full mt-4"
          >
            Logout
          </Button>
        </CardContent>
      </Card>
    </div>
  </ProtectedRoute>
);
}