"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { BookOpen, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { registerStudent, type TeamProps } from "@/services/registerService";

interface RegisterProps {
  setStep: React.Dispatch<React.SetStateAction<number>>;
}

const Register = ({ setStep }: RegisterProps) => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;

    const teamData: TeamProps = {
      firstName: (form.querySelector('#firstName') as HTMLInputElement)?.value ?? '',
      lastName: (form.querySelector('#lastName') as HTMLInputElement)?.value ?? '',
      email: (form.querySelector('#email') as HTMLInputElement)?.value ?? '',
      password: (form.querySelector('#password') as HTMLInputElement)?.value ?? '',
    };

    try {
      const user = await registerStudent(teamData);
      console.log("User registered:", user);
    } catch (error: any) {
      console.error(error.message);
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-primary/10 flex items-center justify-center p-4">
      <div className="w-full max-w-md lg:max-w-lg xl:max-w-xl">
        <Link
          href="/"
          className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to home
        </Link>

        <Card className="border-border/50 bg-card/80 backdrop-blur-sm shadow-lg">
          <CardHeader className="text-center pb-6">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
                <BookOpen className="w-8 h-8 text-primary" />
              </div>
            </div>
            <CardTitle className="text-2xl font-poppins font-semibold">Join GitLearn</CardTitle>
            <CardDescription className="text-base">Start your journey to mastering Git and GitHub</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6 lg:space-y-8 lg:p-8">
            <div className="flex justify-center mb-6">
              <img
                src="/friendly-flat-illustration-of-diverse-students-col.jpg"
                alt="Students learning illustration"
                className="w-40 h-30 lg:w-48 lg:h-36 opacity-80"
              />
            </div>

            <form className="space-y-4 lg:space-y-6" onSubmit={handleSubmit}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-sm font-medium">
                    First Name
                  </Label>
                  <Input id="firstName" placeholder="John" className="h-11 bg-background/50" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-sm font-medium">
                    Last Name
                  </Label>
                  <Input id="lastName" placeholder="Doe" className="h-11 bg-background/50" required />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-sm font-medium">
                  Email
                </Label>
                <Input id="email" type="email" placeholder="john@example.com" className="h-11 bg-background/50" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-sm font-medium">
                  Password
                </Label>
                <Input id="password" type="password" placeholder="Create a strong password" className="h-11 bg-background/50" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-sm font-medium">
                  Confirm Password
                </Label>
                <Input id="confirmPassword" type="password" placeholder="Confirm your password" className="h-11 bg-background/50" required />
              </div>

              <div className="flex items-center space-x-2">
                <Checkbox id="terms" required />
                <Label htmlFor="terms" className="text-sm text-muted-foreground">
                  I agree to the{" "}
                  <Link href="/terms" className="text-primary hover:text-primary/80 transition-colors">Terms of Service</Link> and{" "}
                  <Link href="/privacy" className="text-primary hover:text-primary/80 transition-colors">Privacy Policy</Link>
                </Label>
              </div>

              <Button type="submit" className="w-full h-11 lg:h-12 font-medium text-base lg:text-lg" size="lg" disabled={loading}>
                {loading ? "Creating Account..." : "Create Account"}
              </Button>
            </form>

            <div className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:text-primary/80 font-medium transition-colors">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Register;
