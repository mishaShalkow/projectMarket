import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { APP_LOGO, APP_TITLE } from "@/const";

interface NavigationProps {
  onSearch: (query: string) => void;
}

export function Navigation({ onSearch }: NavigationProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  return (
    <nav className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container py-4">
        <div className="flex items-center justify-between gap-4">
          {/*    Logo */}
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={APP_LOGO}
              alt={APP_TITLE}
              className="w-10 h-10 rounded-lg object-cover"
            />
            <h1 className="font-bold text-lg text-primary whitespace-nowrap">
              {APP_TITLE}
            </h1>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex-1 flex gap-2 min-w-0 max-w-md"
          >
            <Input
              type="text"
              placeholder="Поиск товаров..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="bg-secondary border-border"
            />
            <Button
              type="submit"
              size="icon"
              className="bg-primary hover:bg-primary/90 flex-shrink-0"
            >
              <Search size={20} />
            </Button>
          </form>
        </div>
      </div>
    </nav>
  );
}
