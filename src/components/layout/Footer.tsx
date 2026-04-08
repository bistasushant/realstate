import { Home } from "lucide-react";

const Footer = () => (
  <footer className="border-t bg-secondary/50 py-16">
    <div className="container mx-auto px-4">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <Home className="h-5 w-5 text-primary" />
            <span className="font-heading text-xl font-bold text-foreground">
              Mahel Real Estate
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Helping expats, families, and professionals find their perfect
            rental home in Dubai.
          </p>
        </div>
        <div>
          <h4 className="font-heading text-lg font-semibold text-foreground">
            Popular Areas
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Dubai Marina</li>
            <li>Downtown Dubai</li>
            <li>JBR</li>
            <li>Business Bay</li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading text-lg font-semibold text-foreground">
            Company
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>About Us</li>
            <li>Careers</li>
            <li>Contact</li>
            <li>Blog</li>
          </ul>
        </div>
        <div>
          <h4 className="font-heading text-lg font-semibold text-foreground">
            Support
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>Help Center</li>
            <li>Tenant Guide</li>
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
        © 2026 DubaiNest. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
