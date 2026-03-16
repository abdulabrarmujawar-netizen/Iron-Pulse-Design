import { useEffect } from "react";
import { useLocation } from "wouter";
import { format } from "date-fns";
import { Users, Mail, Trash2, LogOut, Zap, LayoutDashboard, Crown, Shield } from "lucide-react";
import { 
  useAdminMe, 
  useAdminLogout, 
  useAdminGetStats, 
  useAdminGetContacts, 
  useAdminGetMemberships,
  useAdminDeleteContact,
  useAdminDeleteMembership
} from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Skeleton } from "@/components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Auth Check
  const { data: user, isLoading: authLoading, error: authError } = useAdminMe({
    query: { retry: false }
  });

  useEffect(() => {
    if ((!authLoading && !user) || authError) {
      setLocation("/admin/login");
    }
  }, [user, authLoading, authError, setLocation]);

  const logoutMutation = useAdminLogout();
  const handleLogout = () => {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        queryClient.clear();
        setLocation("/admin/login");
      }
    });
  };

  // Data Fetching
  const { data: stats, isLoading: statsLoading } = useAdminGetStats({ query: { enabled: !!user } });
  const { data: contacts, isLoading: contactsLoading } = useAdminGetContacts({ query: { enabled: !!user } });
  const { data: memberships, isLoading: membershipsLoading } = useAdminGetMemberships({ query: { enabled: !!user } });

  // Mutations
  const deleteContact = useAdminDeleteContact();
  const deleteMembership = useAdminDeleteMembership();

  const handleDeleteContact = (id: number) => {
    deleteContact.mutate({ id }, {
      onSuccess: () => {
        toast({ title: "Contact deleted" });
        queryClient.invalidateQueries({ queryKey: ["/api/admin/contacts"] });
        queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      }
    });
  };

  const handleDeleteMembership = (id: number) => {
    deleteMembership.mutate({ id }, {
      onSuccess: () => {
        toast({ title: "Registration deleted" });
        queryClient.invalidateQueries({ queryKey: ["/api/admin/memberships"] });
        queryClient.invalidateQueries({ queryKey: ["/api/admin/stats"] });
      }
    });
  };

  if (authLoading || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin text-primary">
          <Zap size={48} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Top Nav */}
      <header className="bg-card border-b border-border sticky top-0 z-30">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary p-1.5 rounded-md text-white">
              <Shield size={20} className="fill-current" />
            </div>
            <span className="font-display text-xl font-bold tracking-wider text-white">
              IRON<span className="text-primary">ADMIN</span>
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground hidden sm:inline-block">Logged in as {user.username}</span>
            <Button variant="outline" size="sm" onClick={handleLogout} className="border-border hover:bg-secondary">
              <LogOut size={16} className="mr-2" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8">
          <LayoutDashboard className="text-primary" size={28} />
          <h1 className="text-3xl font-display font-bold">DASHBOARD OVERVIEW</h1>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Registrations</CardTitle>
              <Users className="text-primary h-4 w-4" />
            </CardHeader>
            <CardContent>
              {statsLoading ? <Skeleton className="h-8 w-20 bg-muted" /> : (
                <div className="text-3xl font-bold">{stats?.totalMembers || 0}</div>
              )}
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Contact Messages</CardTitle>
              <Mail className="text-primary h-4 w-4" />
            </CardHeader>
            <CardContent>
              {statsLoading ? <Skeleton className="h-8 w-20 bg-muted" /> : (
                <div className="text-3xl font-bold">{stats?.totalContacts || 0}</div>
              )}
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Premium Members</CardTitle>
              <Crown className="text-primary h-4 w-4" />
            </CardHeader>
            <CardContent>
              {statsLoading ? <Skeleton className="h-8 w-20 bg-muted" /> : (
                <div className="text-3xl font-bold">{stats?.premiumMembers || 0}</div>
              )}
            </CardContent>
          </Card>
          <Card className="bg-card border-border">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">Standard Members</CardTitle>
              <Users className="text-primary h-4 w-4" />
            </CardHeader>
            <CardContent>
              {statsLoading ? <Skeleton className="h-8 w-20 bg-muted" /> : (
                <div className="text-3xl font-bold">{stats?.standardMembers || 0}</div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Data Tabs */}
        <Tabs defaultValue="memberships" className="w-full">
          <TabsList className="bg-card border border-border w-full justify-start h-12 mb-6">
            <TabsTrigger value="memberships" className="data-[state=active]:bg-primary data-[state=active]:text-white uppercase font-display tracking-widest px-6 h-full rounded-none">
              Membership Registrations
            </TabsTrigger>
            <TabsTrigger value="contacts" className="data-[state=active]:bg-primary data-[state=active]:text-white uppercase font-display tracking-widest px-6 h-full rounded-none">
              Contact Messages
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value="memberships" className="m-0">
            <Card className="bg-card border-border overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-secondary/50">
                    <TableRow className="border-border">
                      <TableHead>Date</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Contact Info</TableHead>
                      <TableHead>Plan</TableHead>
                      <TableHead>Goals</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {membershipsLoading ? (
                      <TableRow><TableCell colSpan={6} className="text-center py-8">Loading...</TableCell></TableRow>
                    ) : memberships?.length === 0 ? (
                      <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No membership registrations found.</TableCell></TableRow>
                    ) : (
                      memberships?.map((item) => (
                        <TableRow key={item.id} className="border-border">
                          <TableCell className="whitespace-nowrap">{format(new Date(item.createdAt), 'MMM dd, yyyy HH:mm')}</TableCell>
                          <TableCell className="font-medium">{item.firstName} {item.lastName}</TableCell>
                          <TableCell>
                            <div className="text-sm">{item.email}</div>
                            <div className="text-xs text-muted-foreground">{item.phone}</div>
                          </TableCell>
                          <TableCell>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium uppercase tracking-wider ${
                              item.plan === 'premium' ? 'bg-amber-500/20 text-amber-500' :
                              item.plan === 'standard' ? 'bg-blue-500/20 text-blue-500' :
                              'bg-green-500/20 text-green-500'
                            }`}>
                              {item.plan}
                            </span>
                          </TableCell>
                          <TableCell className="max-w-[200px] truncate" title={item.goals || ""}>{item.goals || "-"}</TableCell>
                          <TableCell className="text-right">
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/20 hover:text-destructive">
                                  <Trash2 size={18} />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent className="bg-card border-border">
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete Registration?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the registration record for {item.firstName}.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel className="bg-secondary text-white border-border">Cancel</AlertDialogCancel>
                                  <AlertDialogAction className="bg-destructive text-white hover:bg-destructive/90" onClick={() => handleDeleteMembership(item.id)}>
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
          
          <TabsContent value="contacts" className="m-0">
            <Card className="bg-card border-border overflow-hidden">
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader className="bg-secondary/50">
                    <TableRow className="border-border">
                      <TableHead>Date</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email/Phone</TableHead>
                      <TableHead>Subject</TableHead>
                      <TableHead>Message</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {contactsLoading ? (
                      <TableRow><TableCell colSpan={6} className="text-center py-8">Loading...</TableCell></TableRow>
                    ) : contacts?.length === 0 ? (
                      <TableRow><TableCell colSpan={6} className="text-center py-8 text-muted-foreground">No contact messages found.</TableCell></TableRow>
                    ) : (
                      contacts?.map((item) => (
                        <TableRow key={item.id} className="border-border">
                          <TableCell className="whitespace-nowrap">{format(new Date(item.createdAt), 'MMM dd, yyyy HH:mm')}</TableCell>
                          <TableCell className="font-medium">{item.name}</TableCell>
                          <TableCell>
                            <div className="text-sm">{item.email}</div>
                            <div className="text-xs text-muted-foreground">{item.phone || "-"}</div>
                          </TableCell>
                          <TableCell>{item.subject || "-"}</TableCell>
                          <TableCell className="max-w-[300px] truncate" title={item.message}>{item.message}</TableCell>
                          <TableCell className="text-right">
                            <AlertDialog>
                              <AlertDialogTrigger asChild>
                                <Button variant="ghost" size="icon" className="text-destructive hover:bg-destructive/20 hover:text-destructive">
                                  <Trash2 size={18} />
                                </Button>
                              </AlertDialogTrigger>
                              <AlertDialogContent className="bg-card border-border">
                                <AlertDialogHeader>
                                  <AlertDialogTitle>Delete Message?</AlertDialogTitle>
                                  <AlertDialogDescription>
                                    This action cannot be undone. This will permanently delete the message from {item.name}.
                                  </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                  <AlertDialogCancel className="bg-secondary text-white border-border">Cancel</AlertDialogCancel>
                                  <AlertDialogAction className="bg-destructive text-white hover:bg-destructive/90" onClick={() => handleDeleteContact(item.id)}>
                                    Delete
                                  </AlertDialogAction>
                                </AlertDialogFooter>
                              </AlertDialogContent>
                            </AlertDialog>
                          </TableCell>
                        </TableRow>
                      ))
                    )}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
