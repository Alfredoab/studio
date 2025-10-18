import { ProteinWiseIcon } from "./icons";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export function Header() {
  return (
    <header className="bg-card border-b shadow-sm">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center gap-3">
            <ProteinWiseIcon className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold font-headline tracking-tight text-foreground">
              ProteinWise
            </h1>
          </div>
          <Avatar>
            <AvatarImage src="https://picsum.photos/seed/user/100/100" alt="User avatar" data-ai-hint="profile picture" />
            <AvatarFallback>PW</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>
  );
}
