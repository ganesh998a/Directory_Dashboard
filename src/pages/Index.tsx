import { useState } from "react";
import { useUsers } from "@/hooks/useUsers";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Search, ArrowUpDown, Users } from "lucide-react";

type SortKey = "name" | "company";
type SortDir = "asc" | "desc";

const Index = () => {
  const { users, isLoading } = useUsers();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const toggleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const q = search.toLowerCase();
  const filtered = users
    .filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q))
    .sort((a, b) => {
      const valA = sortKey === "name" ? a.name : a.company.name;
      const valB = sortKey === "name" ? b.name : b.company.name;
      return sortDir === "asc" ? valA.localeCompare(valB) : valB.localeCompare(valA);
    });

  const SortButton = ({ label, field }: { label: string; field: SortKey }) => (
    <button
      onClick={() => toggleSort(field)}
      className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
    >
      {label}
      <ArrowUpDown className={`h-3 w-3 ${sortKey === field ? "text-accent" : ""}`} />
    </button>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex items-center gap-3 mb-2">
          <div className="rounded-xl bg-primary p-2.5">
            <Users className="h-5 w-5 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold font-display text-foreground">User Directory</h1>
        </div>
        <p className="text-muted-foreground mb-8">Browse and search across {users.length} users</p>

        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or email…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 bg-card"
          />
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
          </div>
        ) : (
          <div className="rounded-xl border bg-card overflow-hidden">
            <div className="hidden sm:grid grid-cols-[1fr_1fr_1fr_1fr] gap-4 px-5 py-3 border-b bg-secondary/50">
              <SortButton label="Name" field="name" />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone</span>
              <SortButton label="Company" field="company" />
            </div>

            {filtered.length === 0 ? (
              <div className="py-16 text-center text-muted-foreground">No users found</div>
            ) : (
              filtered.map((user) => {
                const initials = user.name.split(" ").map((n) => n[0]).join("");
                return (
                  <div
                    key={user.id}
                    onClick={() => navigate(`/user/${user.id}`)}
                    className="grid sm:grid-cols-[1fr_1fr_1fr_1fr] gap-2 sm:gap-4 px-5 py-4 border-b last:border-0 cursor-pointer hover:bg-secondary/40 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground font-display">
                        {initials}
                      </div>
                      <span className="font-medium text-sm text-foreground">{user.name}</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground truncate">{user.email}</div>
                    <div className="flex items-center text-sm text-muted-foreground">{user.phone}</div>
                    <div className="flex items-center text-sm text-muted-foreground">{user.company.name}</div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Index;
