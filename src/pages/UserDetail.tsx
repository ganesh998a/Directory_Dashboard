import { useParams, Link } from "react-router-dom";
import { useUser } from "@/hooks/useUsers";
import { ArrowLeft, Mail, Phone, Globe, Building2, MapPin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const InfoBlock = ({ icon: Icon, label, value }: { icon: any; label: string; value: string }) => (
  <div className="flex items-start gap-3">
    <div className="mt-0.5 rounded-lg bg-secondary p-2">
      <Icon className="h-4 w-4 text-muted-foreground" />
    </div>
    <div>
      <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
      <p className="text-sm font-medium text-foreground mt-0.5">{value}</p>
    </div>
  </div>
);

const UserDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user, isLoading } = useUser(id!);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    );
  }

  if (!user) return null;

  const initials = user.name.split(" ").map((n) => n[0]).join("");

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-6 py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors mb-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to directory
        </Link>

        <div className="flex items-center gap-5 mb-10">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary font-display text-xl font-bold text-primary-foreground">
            {initials}
          </div>
          <div>
            <h1 className="text-2xl font-bold font-display text-foreground">{user.name}</h1>
            <p className="text-muted-foreground text-sm">@{user.username}</p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Card>
            <CardContent className="p-5 space-y-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Contact</h2>
              <InfoBlock icon={Mail} label="Email" value={user.email} />
              <InfoBlock icon={Phone} label="Phone" value={user.phone} />
              <InfoBlock icon={Globe} label="Website" value={user.website} />
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-5 space-y-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Company</h2>
              <InfoBlock icon={Building2} label="Name" value={user.company.name} />
              <p className="text-sm text-muted-foreground italic">"{user.company.catchPhrase}"</p>
            </CardContent>
          </Card>

          <Card className="sm:col-span-2">
            <CardContent className="p-5 space-y-5">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Address</h2>
              <InfoBlock
                icon={MapPin}
                label="Location"
                value={`${user.address.street}, ${user.address.suite}, ${user.address.city} ${user.address.zipcode}`}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default UserDetail;
