"use client";

import { useState } from "react";

import { signup } from "@/services/auth.service";
import GuestRoute from "@/components/GuestRoute";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { toast } from "sonner";

export default function SignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (
    event: React.SyntheticEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    try {
      setLoading(true);

      await signup({
        name,
        email,
        password,
      });

      toast.success(
        "Account created successfully"
      );

    } catch (error) {
      toast.error(
        "Signup failed"
      );

      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
  
    <GuestRoute>
 <div className="min-h-screen flex items-center justify-center">
      <Card className="w-full max-w-md">
        <CardHeader className="justify-center">
          <CardTitle>
            Create Account
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form
            onSubmit={handleSubmit}
            className="space-y-4"
          >
            <Input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <Input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
            />

            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />

            <Button
              type="submit"
              className="w-full"
              disabled={loading}
            >
              {loading
                ? "Creating Account..."
                : "Sign Up"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>

    </GuestRoute>

   
  );
}