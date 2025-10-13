
'use client';

import Link from 'next/link';
import Logo from './Logo';
import { useAuth } from '@/context/AuthContext';
import { Mail, Phone } from 'lucide-react';

export default function Footer() {
  const { user } = useAuth();
  const isAdmin = user?.email === 'shreevatsaayurwellness@gmail.com';

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="w-24 h-24" /> {/* Larger footer logo */}
              <span className="font-bold font-headline text-2xl">
                Shreevatsa Ayur Wellness
              </span>
            </Link>
            <p className="mt-4 text-base text-muted-foreground">
              Your trusted partner in holistic health and natural well-being.
            </p>
            <div className="mt-6 space-y-4 text-base">
               <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary"/>
                  <a href="tel:9008335404" className="text-secondary-foreground hover:text-primary font-medium">
                    9008335404
                  </a>
               </div>
               <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary"/>
                   <a href="mailto:shreevatsaayurwellness@gmail.com" className="text-secondary-foreground hover:text-primary font-medium">
                    shreevatsaayurwellness@gmail.com
                  </a>
               </div>
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold tracking-wider uppercase text-foreground">Shop</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/products" className="text-base text-secondary-foreground hover:text-primary">All Products</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold tracking-wider uppercase text-foreground">About</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/about" className="text-base text-secondary-foreground hover:text-primary">Our Story</Link></li>
                <li><a href="#" className="text-base text-secondary-foreground hover:text-primary">Careers</a></li>
                <li><a href="#" className="text-base text-secondary-foreground hover:text-primary">Press</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold tracking-wider uppercase text-foreground">Support</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/contact" className="text-base text-secondary-foreground hover:text-primary">Contact Us</Link></li>
                <li><a href="#" className="text-base text-secondary-foreground hover:text-primary">FAQs</a></li>
                <li><Link href="/shipping-and-returns" className="text-base text-secondary-foreground hover:text-primary">Shipping & Returns</Link></li>
                 {isAdmin && (
                  <li>
                    <Link href="/admin" className="text-base text-secondary-foreground hover:text-primary">
                      Admin
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-base text-muted-foreground">
            &copy; {new Date().getFullYear()} Shreevatsa Ayur Wellness. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 sm:mt-0">
            <Link href="/privacy-policy" className="text-base text-muted-foreground hover:text-primary">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="text-base text-muted-foreground hover:text-primary">Terms & Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
