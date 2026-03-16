import { useState } from "react";
import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useSubmitMembership } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

const plans = [
  {
    id: "basic",
    name: "BASIC PLAN",
    price: 29,
    features: [
      { name: "Full Gym Access", included: true },
      { name: "Free Locker Usage", included: true },
      { name: "Basic Equipment", included: true },
      { name: "Group Classes", included: false },
      { name: "Nutrition Plan", included: false },
      { name: "Personal Training", included: false },
    ]
  },
  {
    id: "standard",
    name: "STANDARD PLAN",
    price: 59,
    popular: true,
    features: [
      { name: "Full Gym Access", included: true },
      { name: "Free Locker Usage", included: true },
      { name: "Premium Equipment", included: true },
      { name: "All Group Classes", included: true },
      { name: "Basic Nutrition Plan", included: true },
      { name: "1 PT Session/Month", included: true },
    ]
  },
  {
    id: "premium",
    name: "PREMIUM PLAN",
    price: 99,
    features: [
      { name: "24/7 Gym Access", included: true },
      { name: "VIP Locker & Towel Service", included: true },
      { name: "Priority Booking", included: true },
      { name: "Unlimited Group Classes", included: true },
      { name: "Custom Nutrition Plan", included: true },
      { name: "Unlimited PT Sessions", included: true },
      { name: "Sauna & Recovery Room", included: true },
      { name: "2 Guest Passes/Month", included: true },
    ]
  }
];

const formSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  plan: z.enum(["basic", "standard", "premium"]),
  goals: z.string().optional(),
});

export default function Membership() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<"basic" | "standard" | "premium">("standard");
  const { toast } = useToast();
  
  const submitMutation = useSubmitMembership();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      plan: "standard",
      goals: "",
    },
  });

  const openModal = (planId: "basic" | "standard" | "premium") => {
    setSelectedPlan(planId);
    form.setValue("plan", planId);
    setModalOpen(true);
  };

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    submitMutation.mutate({ data: values }, {
      onSuccess: () => {
        toast({
          title: "Registration Successful!",
          description: "Welcome to Iron Pulse. We've sent details to your email.",
        });
        setModalOpen(false);
        form.reset();
      },
      onError: (error) => {
        toast({
          title: "Registration Failed",
          description: error.error?.error || "Something went wrong. Please try again.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="bg-card py-16 border-b border-border text-center">
        <h1 className="text-5xl md:text-6xl font-display font-bold mb-4">MEMBERSHIPS</h1>
        <div className="flex items-center justify-center gap-2 text-muted-foreground font-display tracking-widest uppercase text-sm">
          <span>Home</span>
          <span className="w-1 h-1 rounded-full bg-primary" />
          <span className="text-primary">Pricing</span>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6 py-16">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-display tracking-widest mb-4 flex items-center justify-center gap-2">
            <span className="w-8 h-0.5 bg-primary block"></span>
            CHOOSE YOUR PATH
            <span className="w-8 h-0.5 bg-primary block"></span>
          </h2>
          <h3 className="text-3xl md:text-4xl font-display font-bold mb-4">SIMPLE, TRANSPARENT PRICING</h3>
          <p className="text-muted-foreground">
            No hidden fees, no complicated contracts. Choose the plan that fits your goals and commit to your transformation today.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-card rounded-2xl border p-8 flex flex-col ${
                plan.popular ? "border-primary shadow-[0_0_30px_rgba(255,0,64,0.15)] relative scale-105 z-10" : "border-border"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-white font-display text-sm tracking-widest uppercase px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-8">
                <h4 className="font-display text-xl tracking-wider mb-4">{plan.name}</h4>
                <div className="flex items-center justify-center">
                  <span className="text-3xl font-bold">$</span>
                  <span className="text-6xl font-display font-bold">{plan.price}</span>
                  <span className="text-muted-foreground ml-2">/mo</span>
                </div>
              </div>

              <div className="flex-1 space-y-4 mb-8">
                {plan.features.map((feature, fidx) => (
                  <div key={fidx} className="flex items-center gap-3">
                    {feature.included ? (
                      <Check size={20} className="text-primary shrink-0" />
                    ) : (
                      <X size={20} className="text-muted-foreground/50 shrink-0" />
                    )}
                    <span className={feature.included ? "text-gray-200" : "text-muted-foreground/50 line-through"}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>

              <Button 
                onClick={() => openModal(plan.id as any)}
                className={`w-full h-14 font-display text-lg tracking-widest uppercase ${
                  plan.popular ? "bg-primary text-white hover:bg-primary/90" : "bg-secondary text-white hover:bg-white hover:text-black"
                }`}
              >
                Join Now
              </Button>
            </motion.div>
          ))}
        </div>
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="sm:max-w-[500px] bg-card border-border">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl uppercase tracking-wider">Join Iron Pulse</DialogTitle>
            <DialogDescription>
              Complete your registration for the <span className="text-primary font-bold uppercase">{selectedPlan}</span> plan.
            </DialogDescription>
          </DialogHeader>
          
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 mt-4">
              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>First Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John" className="bg-background border-border" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Last Name</FormLabel>
                      <FormControl>
                        <Input placeholder="Doe" className="bg-background border-border" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="john@example.com" className="bg-background border-border" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="grid grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone</FormLabel>
                      <FormControl>
                        <Input placeholder="(555) 000-0000" className="bg-background border-border" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="plan"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Selected Plan</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="bg-background border-border capitalize">
                            <SelectValue placeholder="Select a plan" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="basic">Basic Plan ($29)</SelectItem>
                          <SelectItem value="standard">Standard Plan ($59)</SelectItem>
                          <SelectItem value="premium">Premium Plan ($99)</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="goals"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fitness Goals (Optional)</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="What do you want to achieve?" 
                        className="bg-background border-border resize-none" 
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button 
                type="submit" 
                className="w-full h-12 mt-6 font-display uppercase tracking-widest bg-primary hover:bg-primary/90 text-white"
                disabled={submitMutation.isPending}
              >
                {submitMutation.isPending ? "Processing..." : "Confirm Registration"}
              </Button>
            </form>
          </Form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
