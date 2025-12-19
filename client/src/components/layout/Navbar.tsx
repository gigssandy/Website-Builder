import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, Phone, User, Stethoscope, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navigation = [
    { name: "Home", href: "/" },
    { name: "Process", href: "/process" },
    { name: "Services", href: "/services" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2">
              <span className="font-heading md:text-3xl font-extrabold text-secondary tracking-tight">
                SecondOpinion<span className="text-primary text-4xl md:text-5xl font-black">24</span>
              </span>
            </a>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <a
                  className={`text-base font-bold transition-colors hover:text-primary ${
                    location === item.href
                      ? "text-primary font-extrabold"
                      : "text-gray-700"
                  }`}
                >
                  {item.name}
                </a>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="font-bold text-base">
                Log In
              </Button>
            </Link>
            <Link href="/register">
              <Button size="sm" className="font-bold text-base h-10 px-6">
                Get Your Second Opinion
              </Button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col gap-6 pt-10">
                <Link href="/">
                  <a className="font-heading text-2xl font-bold text-primary" onClick={() => setIsOpen(false)}>
                    SecondOpinion24
                  </a>
                </Link>
                <nav className="flex flex-col gap-4">
                  {navigation.map((item) => (
                    <Link key={item.name} href={item.href}>
                      <a
                        className={`text-lg font-medium transition-colors hover:text-primary ${
                          location === item.href
                            ? "text-primary font-bold"
                            : "text-gray-600"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {item.name}
                      </a>
                    </Link>
                  ))}
                </nav>
                <div className="flex flex-col gap-4 mt-4">
                  <Link href="/login">
                    <Button variant="outline" className="w-full" onClick={() => setIsOpen(false)}>
                      Log In
                    </Button>
                  </Link>
                  <Link href="/register">
                    <Button className="w-full" onClick={() => setIsOpen(false)}>
                      Get Started
                    </Button>
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
