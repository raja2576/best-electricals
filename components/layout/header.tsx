// 'use client';

// import * as React from 'react';
// import Link from 'next/link';
// import { Menu } from 'lucide-react';
// import { Button } from '@/components/ui/button';
// import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
// import { ThemeToggle } from '@/components/theme-toggle';

// const navLinks = [
//   { href: '/', label: 'Home' },
//   { href: '/about', label: 'About Us' },
//   { href: '/service-request', label: 'Service Request' },
//   { href: '/spare-parts', label: 'Spare Parts' },
//   { href: '/contact', label: 'Contact' },
//   { href: '/job-application', label: 'Careers' },
// ];

// export function Header() {
//   const [isScrolled, setIsScrolled] = React.useState(false);

//   React.useEffect(() => {
//     const handleScroll = () => {
//       setIsScrolled(window.scrollY > 10);
//     };
//     window.addEventListener('scroll', handleScroll);
//     return () => window.removeEventListener('scroll', handleScroll);
//   }, []);

//   return (
//     <header
//       className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
//         isScrolled
//           ? 'bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'
//           : 'bg-background'
//       }`}
//     >
//       <div className="container mx-auto flex h-16 items-center justify-between px-4">
//         <Link href="/" className="flex items-center space-x-2">
//           <span className="text-2xl font-bold text-primary">
//             BEST ELECTRICALS
//           </span>
//         </Link>

//         <nav className="hidden md:flex items-center space-x-6">
//           {navLinks.map((link) => (
//             <Link
//               key={link.href}
//               href={link.href}
//               className="text-sm font-medium transition-colors hover:text-primary"
//             >
//               {link.label}
//             </Link>
//           ))}
//           <ThemeToggle />
//         </nav>

//         <div className="flex md:hidden items-center space-x-2">
//           <ThemeToggle />
//           <Sheet>
//             <SheetTrigger asChild>
//               <Button variant="ghost" size="icon">
//                 <Menu className="h-5 w-5" />
//                 <span className="sr-only">Toggle menu</span>
//               </Button>
//             </SheetTrigger>
//             <SheetContent side="right">
//               <nav className="flex flex-col space-y-4 mt-8">
//                 {navLinks.map((link) => (
//                   <Link
//                     key={link.href}
//                     href={link.href}
//                     className="text-lg font-medium transition-colors hover:text-primary"
//                   >
//                     {link.label}
//                   </Link>
//                 ))}
//               </nav>
//             </SheetContent>
//           </Sheet>
//         </div>
//       </div>
//     </header>
//   );
// }


'use client';

import * as React from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { ThemeToggle } from '@/components/theme-toggle';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/service-request', label: 'Service Request' },
  { href: '/spare-parts', label: 'Spare Parts' },
  { href: '/contact', label: 'Contact' },
  { href: '/job-application', label: 'Careers' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60'
          : 'bg-background'
      }`}
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        
        {/* LOGO + SUBTITLE */}
        <Link href="/" className="flex flex-col leading-tight">
          <span className="text-2xl font-bold text-primary">
            BEST ELECTRICALS
          </span>
          <span className="text-xs text-muted-foreground mt-[-2px] tracking-wide">
            CRI Authorized Service Centre
          </span>
        </Link>

        {/* NAVIGATION */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>

        {/* MOBILE MENU */}
        <div className="flex md:hidden items-center space-x-2">
          <ThemeToggle />
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <nav className="flex flex-col space-y-4 mt-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="text-lg font-medium transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
