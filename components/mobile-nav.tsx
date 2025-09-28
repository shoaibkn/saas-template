"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/theme-toggle";
import { NAVIGATION } from "@/lib/constants";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-[300px] sm:w-[400px]">
        <SheetHeader>
          <SheetTitle className="text-left">Menu</SheetTitle>
          <SheetDescription className="text-left">
            Navigate through our platform
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col space-y-4 mt-8">
          {NAVIGATION.links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-lg hover:text-primary transition-colors"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="flex items-center space-x-4 pt-4">
            <ThemeToggle />
            <Button variant="outline" className="flex-1">
              {NAVIGATION.cta.signIn}
            </Button>
            <Button className="flex-1">{NAVIGATION.cta.getStarted}</Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
