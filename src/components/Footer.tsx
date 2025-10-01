import Link from 'next/link';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center space-x-2">
              <Logo className="text-primary h-10 w-10" />
              <span className="font-bold font-headline text-xl">
                Shreevatsa Ayur Wellness
              </span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              Your trusted partner in holistic health and natural well-being.
            </p>
          </div>
          <div className="grid grid-cols-2 md:col-span-3 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold tracking-wider uppercase">Shop</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/products" className="text-sm text-muted-foreground hover:text-primary">All Products</Link></li>
                <li><Link href="/wellness-tips" className="text-sm text-muted-foreground hover:text-primary">Wellness AI</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold tracking-wider uppercase">About</h3>
              <ul className="mt-4 space-y-2">
                <li><Link href="/about" className="text-sm text-muted-foreground hover:text-primary">Our Story</Link></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Careers</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Press</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold tracking-wider uppercase">Support</h3>
              <ul className="mt-4 space-y-2">
                <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Contact Us</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">FAQs</a></li>
                <li><a href="#" className="text-sm text-muted-foreground hover:text-primary">Shipping & Returns</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm text-muted-foreground">
                &copy; {new Date().getFullYear()} Shreevatsa Ayur Wellness. All rights reserved.
            </p>
            <div className="flex space-x-4 mt-4 sm:mt-0">
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
                <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
