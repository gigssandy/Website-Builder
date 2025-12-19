import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  ShieldCheck, 
  Users, 
  FileCheck, 
  Activity, 
  Stethoscope, 
  Building2, 
  ArrowRight,
  Clock,
  HeartPulse
} from "lucide-react";
import { Link } from "wouter";
import heroImage from "@assets/stock_images/professional_doctors_c81a5a77.jpg";
import doctorImage from "@assets/stock_images/doctor_explaining_to_279d872a.jpg";

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative bg-muted/30 pt-10 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
              <Badge variant="outline" className="border-primary/20 text-primary bg-primary/5 px-4 py-1.5 text-sm rounded-full font-medium">
                Ethical Medical Second Opinions
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold text-secondary leading-tight">
                Clarity before treatment. <br />
                <span className="text-primary">Confidence before action.</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
                Get expert medical advice, transparent treatment options, and insurance guidance - all in one place. Connect with 100+ verified super-specialists.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link href="/register">
                  <Button size="lg" className="h-14 px-8 text-lg shadow-lg shadow-primary/25 rounded-full transition-transform hover:scale-105 font-bold">
                    Get Your Second Opinion Now
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-2 transition-transform hover:scale-105 font-bold">
                    Speak to Coordinator
                  </Button>
                </Link>
              </div>
              
              <div className="flex items-center gap-6 pt-8 text-sm font-bold text-muted-foreground">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  <span>Verified Specialists</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
            <div className="relative animate-in fade-in slide-in-from-right-8 duration-1000 delay-200">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white">
                <img 
                  src={heroImage} 
                  alt="Medical Team" 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100 hidden md:block animate-in fade-in zoom-in duration-500 delay-700">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <ShieldCheck className="w-8 h-8 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Insurance Claim Success</p>
                    <p className="text-2xl font-bold text-secondary">94%</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-red-50 to-transparent -z-10 opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-1/4 h-1/2 bg-blue-50 rounded-tr-[100px] -z-10 opacity-60"></div>
      </section>

      {/* Trust Indicators */}
      <section className="py-12 bg-white border-b">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-gray-100">
            <div className="space-y-2 animate-in fade-in duration-700 delay-100">
              <h3 className="text-3xl md:text-4xl font-bold text-primary animate-pulse-count">100+</h3>
              <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide">Verified Super-specialists</p>
            </div>
            <div className="space-y-2 animate-in fade-in duration-700 delay-200">
              <h3 className="text-3xl md:text-4xl font-bold text-primary">24/7</h3>
              <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide">Expert Access</p>
            </div>
            <div className="space-y-2 animate-in fade-in duration-700 delay-300">
              <h3 className="text-3xl md:text-4xl font-bold text-primary animate-pulse">100%</h3>
              <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide">Transparent Pricing</p>
            </div>
            <div className="space-y-2 animate-in fade-in duration-700 delay-400">
              <h3 className="text-3xl md:text-4xl font-bold text-primary">Zero</h3>
              <p className="text-sm text-muted-foreground font-bold uppercase tracking-wide">Hidden Charges</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Simple 4-Step Process</h2>
            <p className="text-lg text-muted-foreground">We've simplified the journey to getting expert medical advice. No waiting rooms, just clarity.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: FileCheck, title: "1. Upload Records", desc: "Share your medical reports and query securely." },
              { icon: Users, title: "2. Expert Matching", desc: "We assign the best super-specialist for your case." },
              { icon: Activity, title: "3. Detailed Report", desc: "Receive a comprehensive second opinion report." },
              { icon: Stethoscope, title: "4. Next Steps", desc: "Get guidance on treatment and insurance." },
            ].map((step, i) => (
              <Card key={i} className="border-none shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group cursor-pointer">
                <CardContent className="pt-6 pb-8 px-6 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-300">
                    <step.icon className="w-8 h-8 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-bold text-xl text-secondary group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-muted-foreground">{step.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Comprehensive Healthcare Services</h2>
              <p className="text-lg text-muted-foreground">From diagnosis verification to insurance claims, we cover your entire healthcare journey.</p>
            </div>
            <Link href="/services">
              <Button variant="outline" className="group font-bold">
                View All Services <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Medical Second Opinions", icon: HeartPulse, items: ["Cancer Care", "Cardiac Issues", "Neurology", "Orthopedics"] },
              { title: "Hospital Guidance", icon: Building2, items: ["Cost Comparison", "Hospital Network", "Transfer Assistance", "Treatment Planning"] },
              { title: "Insurance Support", icon: ShieldCheck, items: ["Policy Selection", "Claim Support", "Rejection Dispute", "Cashless Guidance"] }
            ].map((service, i) => (
              <div key={i} className="group p-8 rounded-2xl border border-gray-100 bg-white hover:border-primary/20 hover:shadow-lg hover:bg-gradient-to-br hover:from-red-50/50 to-blue-50/30 transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white group-hover:scale-125 transition-all duration-300">
                  <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-4 group-hover:text-primary transition-colors">{service.title}</h3>
                <ul className="space-y-3 mb-8">
                  {service.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-muted-foreground group-hover:text-secondary transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors"></div>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/services">
                  <span className="text-primary font-bold text-sm flex items-center cursor-pointer hover:underline">
                    Learn more <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="py-20 bg-secondary text-white overflow-hidden relative">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
               <div className="absolute -inset-4 bg-primary/20 rounded-full blur-3xl"></div>
               <img 
                 src={doctorImage} 
                 alt="Founders" 
                 className="relative rounded-2xl shadow-2xl border-4 border-white/10 w-full max-w-md mx-auto lg:mx-0 transform hover:scale-[1.02] transition-transform duration-500"
               />
            </div>
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Founded by Experts</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  SecondOpinion24 was born from a vision to make ethical, transparent healthcare accessible to everyone. Led by medical and insurance veterans.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex gap-4 items-start p-4 rounded-xl hover:bg-white/5 transition-all duration-300 transform hover:scale-105">
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 font-bold text-xl shadow-lg shadow-primary/30">SP</div>
                  <div>
                    <h4 className="text-xl font-bold">Dr. Satyajeet P. Pattnaik</h4>
                    <p className="text-primary-foreground/80 mb-2">Clinical Quality & Doctor Network</p>
                    <p className="text-sm text-gray-400">Ensures global standards of medical evidence for every patient.</p>
                  </div>
                </div>
                <div className="flex gap-4 items-start p-4 rounded-xl hover:bg-white/5 transition-all duration-300 transform hover:scale-105">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 font-bold text-xl border border-white/20">GK</div>
                  <div>
                    <h4 className="text-xl font-bold">Mr. Ganesh Kandalkar</h4>
                    <p className="text-primary-foreground/80 mb-2">Patient Advocacy & Insurance Operations</p>
                    <p className="text-sm text-gray-400">Expert in navigating insurance complexities for affordable care.</p>
                  </div>
                </div>
              </div>
              
              <Link href="/about">
                <Button variant="secondary" className="bg-white text-secondary hover:bg-gray-100 mt-4 h-12 px-8 font-bold">
                  Read Our Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-secondary">Patient Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {[
               { text: "The second opinion saved me from an unnecessary surgery. The team was incredibly supportive throughout the process.", author: "Rajesh K.", location: "Mumbai", initials: "RK" },
               { text: "Navigating my insurance claim was a nightmare until I found SecondOpinion24. They handled everything perfectly.", author: "Priya M.", location: "Pune", initials: "PM" },
               { text: "Detailed report within 24 hours. Gave us the confidence to proceed with the treatment for my father.", author: "Amit S.", location: "Delhi", initials: "AS" }
             ].map((t, i) => (
               <Card key={i} className="bg-white border-none shadow-sm hover:shadow-lg hover:-translate-y-2 transition-all duration-300 group">
                 <CardContent className="p-8">
                   <div className="flex items-center gap-3 mb-4">
                     <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                       {t.initials}
                     </div>
                     <div>
                       <p className="font-bold text-secondary text-sm">{t.author}</p>
                       <p className="text-xs text-muted-foreground">{t.location}</p>
                     </div>
                   </div>
                   <div className="flex gap-1 mb-4">
                     {[1,2,3,4,5].map(star => <div key={star} className="w-4 h-4 bg-yellow-400 rounded-sm"></div>)}
                   </div>
                   <p className="text-muted-foreground italic leading-relaxed">"{t.text}"</p>
                 </CardContent>
               </Card>
             ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Need Clarity on a Medical Decision?</h2>
          <p className="text-white/90 text-lg mb-8">
            Don't leave your health to chance. Get a verified second opinion from India's top specialists today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100 font-bold px-8 h-12 shadow-lg">
                Get Your Second Opinion Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 font-bold px-8 h-12">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
