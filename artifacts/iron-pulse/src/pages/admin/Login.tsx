import { useState } from "react";
import { useLocation } from "wouter";
import { Zap, Lock, User } from "lucide-react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAdminLogin } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const loginMutation = useAdminLogin();

  const form = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (values: z.infer<typeof loginSchema>) => {
    loginMutation.mutate({ data: values }, {
      onSuccess: () => {
        toast({ title: "Login successful" });
        setLocation("/admin");
      },
      onError: (error) => {
        toast({
          title: "Login failed",
          description: error.error?.error || "Invalid credentials",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-primary/5 z-10" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 blur-[150px] rounded-full" />
      </div>

      <div className="w-full max-w-md bg-card p-8 md:p-10 rounded-2xl border border-border relative z-10 shadow-2xl">
        <div className="flex flex-col items-center mb-10">
          <div className="bg-primary p-3 rounded-lg text-white mb-4">
            <Zap size={32} className="fill-current" />
          </div>
          <h1 className="font-display text-3xl font-bold tracking-widest uppercase">ADMIN ACCESS</h1>
          <p className="text-muted-foreground text-sm mt-2">Sign in to manage Iron Pulse portal</p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="username"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                      <Input 
                        placeholder="Username" 
                        className="pl-12 bg-background border-border h-14" 
                        {...field} 
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                      <Input 
                        type="password" 
                        placeholder="Password" 
                        className="pl-12 bg-background border-border h-14" 
                        {...field} 
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button 
              type="submit" 
              className="w-full h-14 font-display text-lg tracking-widest uppercase bg-primary hover:bg-primary/90 text-white shadow-[0_0_15px_rgba(255,0,64,0.3)] mt-4"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? "Authenticating..." : "Login"}
            </Button>
          </form>
        </Form>
        
        <div className="mt-8 text-center">
          <button 
            onClick={() => setLocation("/")}
            className="text-muted-foreground hover:text-white text-sm transition-colors"
          >
            ← Return to Website
          </button>
        </div>
      </div>
    </div>
  );
}
