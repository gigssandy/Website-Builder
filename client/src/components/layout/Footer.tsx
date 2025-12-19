import { Link } from "wouter";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8 border-t border-primary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/">
              <a className="block">
                <span className="font-heading text-2xl font-extrabold text-white tracking-tight">
                  SecondOpinion<span className="text-primary">24</span>
                </span>
              </a>
            </Link>
            <p className="text-gray-300 text-sm leading-relaxed">
              Your 24/7 Gateway to Expert Medical Insights. Connecting you with board-certified specialists for rapid, evidence-based consultations.
            </p>
            
            <div className="bg-white/5 border border-white/10 rounded-lg p-3 mt-4">
              <div className="flex items-center gap-2 mb-1">
                <Heart className="w-4 h-4 text-primary fill-primary" />
                <span className="font-bold text-sm">Trusted by 12,000+ Patients</span>
              </div>
              <p className="text-xs text-gray-400">Rated 4.8/5 on Google Reviews</p>
            </div>

            <div className="flex gap-4 pt-2">
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-white transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about">
                  <a className="text-gray-300 hover:text-white transition-colors text-sm">About Us</a>
                </Link>
              </li>
              <li>
                <Link href="/services">
                  <a className="text-gray-300 hover:text-white transition-colors text-sm">Our Services</a>
                </Link>
              </li>
              <li>
                <Link href="/process">
                  <a className="text-gray-300 hover:text-white transition-colors text-sm">How It Works</a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-gray-300 hover:text-white transition-colors text-sm">Contact Support</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg">Our Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-300 text-sm">Medical Second Opinions</li>
              <li className="text-gray-300 text-sm">Surgical Consultation</li>
              <li className="text-gray-300 text-sm">ICU Transfer Advice</li>
              <li className="text-gray-300 text-sm">Insurance Guidance</li>
              <li className="text-gray-300 text-sm">Diagnostics & Pharmacy</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-lg">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-gray-300 text-sm">
                <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                <span>Mumbai, India</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 text-sm">
                <Phone className="h-5 w-5 text-primary shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-gray-300 text-sm">
                <Mail className="h-5 w-5 text-primary shrink-0" />
                <span>support@secondopinion24.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} SecondOpinion24. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-400">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
