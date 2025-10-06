'use client';

import Link from 'next/link';
import {
  ShoppingCart,
  LogIn,
  User as UserIcon,
  LogOut,
  Menu,
  X,
  LayoutDashboard,
} from 'lucide-react';
import Logo from './Logo';
import { Button } from './ui/button';
import { useAuth } from '@/context/AuthContext';
import { useCart } from '@/context/CartContext';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { Sheet, SheetTrigger, SheetContent, SheetClose } from './ui/sheet';
import CartSheet from './CartSheet';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const baseNavLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About Us' },
  { href: '/wellness-tips', label: 'Wellness AI' },
  { href: '/contact', label: 'Contact' },
];

const Header = () => {
  const { user, loading, logout } = useAuth();
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const pathname = usePathname();

  const isAdmin = user?.email === 'shreevatsaayurwellness@gmail.com';

  const navLinks = isAdmin
    ? [
        ...baseNavLinks.slice(0, 3),
        { href: '/admin', label: 'Dashboard' },
        ...baseNavLinks.slice(3),
      ]
    : baseNavLinks;

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Sheet>
      <header
        className={cn(
          'fixed top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md shadow-sm transition-transform duration-300',
          visible ? 'translate-y-0' : '-translate-y-full'
        )}
      >
        {/* Balanced Grid Layout */}
        <div className="grid grid-cols-3 items-center h-16 sm:h-20 lg:h-24 px-3 sm:px-6 md:px-10 lg:px-16 xl:px-20 2xl:px-28 w-full">
          
          {/* Left: Logo + Brand */}
          <div className="flex items-center min-w-0">
            <Link
              href="/"
              className="flex items-center space-x-2 sm:space-x-3 min-w-0"
            >
              <Logo className="w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 flex-shrink-0" />
              <span
                className="
                  font-bold font-headline text-gray-900 leading-tight 
                  text-sm sm:text-xl md:text-2xl lg:text-3xl 
                  break-words max-w-[130px] sm:max-w-[200px] md:max-w-[260px] lg:max-w-[320px] xl:max-w-[400px] 
                  line-clamp-2 text-balance
                "
              >
                Shreevatsa Ayur Wellness
              </span>
            </Link>
          </div>

          {/* Center: Nav Links */}
          <nav className="hidden md:flex justify-center items-center flex-wrap gap-x-4 lg:gap-x-8 text-sm sm:text-base lg:text-lg font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'transition-colors hover:text-primary duration-200 whitespace-nowrap',
                  pathname === link.href
                    ? 'text-primary font-semibold'
                    : 'text-gray-700'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right: Cart + Auth */}
          <div className="flex items-center justify-end space-x-1 sm:space-x-2 md:space-x-4 flex-shrink-0">
            {/* Cart */}
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="relative hover:bg-gray-100"
              >
                <ShoppingCart className="h-5 w-5 sm:h-6 sm:w-6 text-gray-800" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 sm:h-5 sm:w-5 items-center justify-center rounded-full bg-primary text-[10px] sm:text-xs text-primary-foreground">
                    {cartCount}
                  </span>
                )}
                <span className="sr-only">Open cart</span>
              </Button>
            </SheetTrigger>

            {/* Auth Section */}
            {loading ? (
              <div className="h-8 w-16 sm:w-20 animate-pulse rounded-md bg-muted" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-full"
                  >
                    <Avatar className="h-9 w-9 sm:h-10 sm:w-10">
                      <AvatarImage
                        src={user.photoURL ?? ''}
                        alt={user.displayName ?? 'User'}
                      />
                      <AvatarFallback>
                        {user.displayName?.charAt(0) ?? <UserIcon />}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent
                  className="w-52 sm:w-56"
                  align="end"
                  forceMount
                >
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">
                        {user.displayName ?? 'User'}
                      </p>
                      <p className="text-xs leading-none text-muted-foreground truncate">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin">
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem asChild>
                    <Link href="/profile">
                      <UserIcon className="mr-2 h-4 w-4" />
                      <span>My Profile</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/checkout">
                      <ShoppingCart className="mr-2 h-4 w-4" />
                      <span>My Cart</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>Log out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link href="/login">
                <Button className="hidden sm:flex text-xs sm:text-sm lg:text-base px-3 sm:px-4">
                  <LogIn className="mr-1 sm:mr-2 h-4 w-4" />
                  Login
                </Button>
              </Link>
            )}

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-6 w-6 text-gray-800" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between border-b px-4 py-3">
                    <Link
                      href="/"
                      className="flex items-center space-x-2"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <Logo className="w-10 h-10" />
                      <span className="font-bold font-headline text-lg">
                        Shreevatsa
                      </span>
                    </Link>
                    <SheetClose>
                      <X className="h-6 w-6 text-gray-800" />
                    </SheetClose>
                  </div>

                  <nav className="flex flex-col space-y-3 mt-5 px-4 text-base sm:text-lg">
                    {navLinks.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={cn(
                          'transition-colors hover:text-primary whitespace-nowrap',
                          pathname === link.href
                            ? 'text-primary font-semibold'
                            : 'text-gray-700'
                        )}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </nav>

                  <div className="mt-auto px-4 pb-6">
                    {!user && !loading && (
                      <Link href="/login">
                        <Button className="w-full text-sm sm:text-base">
                          <LogIn className="mr-2 h-4 w-4" />
                          Login
                        </Button>
                      </Link>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <CartSheet />
    </Sheet>
  );
};

export default Header;
