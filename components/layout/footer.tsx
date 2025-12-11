// import Link from 'next/link';
// import { MapPin, Phone, Mail } from 'lucide-react';

// export function Footer() {
//   return (
//     <footer className="bg-secondary border-t">
//       <div className="container mx-auto px-4 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           <div>
//             <h3 className="text-xl font-bold mb-4 text-primary">
//               BEST ELECTRICALS
//             </h3>
//             <p className="text-sm text-muted-foreground">
//               Your trusted partner for electric motor repairs, water pump services, and all electrical solutions in Ranchi.
//             </p>
//           </div>

//           <div>
//             <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
//             <nav className="flex flex-col space-y-2">
//               <Link
//                 href="/"
//                 className="text-sm text-muted-foreground hover:text-primary transition-colors"
//               >
//                 Home
//               </Link>
//               <Link
//                 href="/about"
//                 className="text-sm text-muted-foreground hover:text-primary transition-colors"
//               >
//                 About Us
//               </Link>
//               <Link
//                 href="/spare-parts"
//                 className="text-sm text-muted-foreground hover:text-primary transition-colors"
//               >
//                 Spare Parts
//               </Link>
//               <Link
//                 href="/service-request"
//                 className="text-sm text-muted-foreground hover:text-primary transition-colors"
//               >
//                 Service Request
//               </Link>
//               <Link
//                 href="/job-application"
//                 className="text-sm text-muted-foreground hover:text-primary transition-colors"
//               >
//                 Careers
//               </Link>
//             </nav>
//           </div>

//           <div>
//             <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
//             <div className="space-y-3">
//               <div className="flex items-start space-x-3">
//                 <MapPin className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
//                 <span className="text-sm text-muted-foreground">
//                   RS Complex, Beside Minakshi Cinema Hall, Ratu Road, Ranchi 834001
//                 </span>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Phone className="h-5 w-5 text-accent flex-shrink-0" />
//                 <div className="text-sm text-muted-foreground">
//                   <a href="tel:9304086993" className="hover:text-primary">9304086993</a> | <a href="tel:9771163926" className="hover:text-primary">9771163926</a>
//                 </div>
//               </div>
//               <div className="flex items-center space-x-3">
//                 <Mail className="h-5 w-5 text-accent flex-shrink-0" />
//                 <span className="text-sm text-muted-foreground">
//                   Hours: 10 AM - 7 PM
//                 </span>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="mt-8 pt-8 border-t border-border text-center">
//           <p className="text-sm text-muted-foreground">
//             &copy; {new Date().getFullYear()} BEST ELECTRICALS. All rights reserved.
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }

import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-secondary border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* ---------- LEFT SECTION WITH BIG QR ---------- */}
          <div>
            <h3 className="text-xl font-bold mb-2 text-primary">
              BEST ELECTRICALS
            </h3>

            <p className="text-sm text-muted-foreground mb-6">
              Your trusted partner for electric motor repairs, water pump
              services, and all electrical solutions in Ranchi.
            </p>

            {/* BIG QR UNDER BEST ELECTRICALS */}
            <div className="flex flex-col items-center mt-4">
              <Image
                src="/qrr.png"
                width={150}
                height={150}
                alt="Scan to rate us"
                className="rounded-lg shadow-lg border border-border bg-white"
              />

              <p className="text-sm text-muted-foreground mt-3 font-semibold">
                Scan to rate us
              </p>
            </div>
          </div>

          {/* ---------- QUICK LINKS ---------- */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col space-y-2">
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                About Us
              </Link>
              <Link
                href="/spare-parts"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Spare Parts
              </Link>
              <Link
                href="/service-request"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Service Request
              </Link>
              <Link
                href="/job-application"
                className="text-sm text-muted-foreground hover:text-primary transition-colors"
              >
                Careers
              </Link>
            </nav>
          </div>

          {/* ---------- CONTACT US ---------- */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-sm text-muted-foreground">
                  RS Complex, Beside Minakshi Cinema Hall, Ratu Road, Ranchi 834001
                </span>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-accent flex-shrink-0" />
                <div className="text-sm text-muted-foreground">
                  <a href="tel:9304086993" className="hover:text-primary">9304086993</a> |{" "}
                  <a href="tel:9771163926" className="hover:text-primary">9771163926</a>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                <span className="text-sm text-muted-foreground">
                  Hours: 10 AM - 7 PM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ---------- COPYRIGHT ---------- */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} BEST ELECTRICALS. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
