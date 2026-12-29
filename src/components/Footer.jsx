import React from "react";
import { Coffee, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-cocoa-dark text-cream pt-14 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-cream/15">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-pinkbrand text-cocoa-dark flex items-center justify-center">
                <Coffee className="w-4 h-4" />
              </div>
              <span className="font-serif text-lg font-bold">
                The Pink Cafe Kelmscott
              </span>
            </div>
            <p className="text-sm text-cream/75 leading-relaxed">
              All day brunch, cafe favourites, and catering in Kelmscott,
              Western Australia.
            </p>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold mb-3">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-sm text-cream/75">
              <li><a href="#home" className="hover:text-pinkbrand">Home</a></li>
              <li><a href="#about" className="hover:text-pinkbrand">About</a></li>
              <li><a href="#menu" className="hover:text-pinkbrand">Menu</a></li>
              <li><a href="#catering" className="hover:text-pinkbrand">Catering</a></li>
              <li><a href="#gallery" className="hover:text-pinkbrand">Gallery</a></li>
              <li><a href="#contact" className="hover:text-pinkbrand">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold mb-3">Contact</h4>
            <a
              href="mailto:thepinkcafe@hotmail.com"
              className="text-sm text-cream/80 hover:text-pinkbrand break-all"
            >
              thepinkcafe@hotmail.com
            </a>
          </div>

          <div>
            <h4 className="font-serif text-base font-semibold mb-3">Social</h4>
            <div className="flex flex-wrap gap-2.5">
              <a
                href="https://www.facebook.com/thepinkcafekelmscott/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cream/10 hover:bg-cream/20 text-xs font-semibold"
              >
                Facebook
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href="https://www.instagram.com/thepinkcafekelmscott/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-cream/10 hover:bg-cream/20 text-xs font-semibold"
              >
                Instagram
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/65">
          <span>© 2026 The Pink Cafe Kelmscott. All rights reserved.</span>
          <span>Prototype by Dixio for The Pink Cafe Kelmscott</span>
        </div>
      </div>
    </footer>
  );
}