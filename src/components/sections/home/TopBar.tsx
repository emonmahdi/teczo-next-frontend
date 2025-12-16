import {
    Facebook,
    Twitter,
    Linkedin,
    Instagram,
    ChevronDown,
  } from "lucide-react";
  
  export function TopBar() {
    return (
      <div className="w-full bg-gradient-to-r from-slate-900 to-slate-800 text-slate-200 text-xs">
        {/* Inner wrapper = container behavior */}
        <div className="mx-auto px-12 sm:px-6 lg:px-8">
          <div className="flex h-10 items-center justify-between">
            {/* Left content */}
            <div className="flex items-center gap-2">
              <span className="opacity-80">🕒</span>
              <span>Monday - Friday : 8:30 AM to 6:30 PM</span>
            </div>
  
            {/* Right content */}
            <div className="flex items-center gap-4">
              {/* Language */}
              <button className="flex items-center gap-1 hover:text-white transition">
                English
                <ChevronDown className="h-3 w-3" />
              </button>
  
              {/* Social icons */}
              <div className="hidden sm:flex items-center gap-3">
                <a href="#" className="hover:text-white transition">
                  <Facebook className="h-4 w-4" />
                </a>
                <a href="#" className="hover:text-white transition">
                  <Twitter className="h-4 w-4" />
                </a>
                <a href="#" className="hover:text-white transition">
                  <Linkedin className="h-4 w-4" />
                </a>
                <a href="#" className="hover:text-white transition">
                  <Instagram className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
  