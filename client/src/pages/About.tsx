import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import { Check, Lock, Clock, DollarSign } from "lucide-react";
import doctorImage from "@assets/stock_images/doctor_explaining_to_279d872a.jpg";
import professionalImage from "@assets/stock_images/professional_doctors_c81a5a77.jpg";
import labImage from "@assets/stock_images/medical_laboratory_m_742f827e.jpg";

export default function About() {
  return (
    <Layout>
      {/* Hero */}
      <div className="bg-muted/30 py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-6">About Us</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                We are bridging the gap between confusion and clarity in healthcare. SecondOpinion24 exists to empower patients with knowledge, access, and ethical guidance.
              </p>
            </div>
             <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-xl border-4 border-white hover:shadow-2xl transition-shadow">
               <img src={doctorImage} alt="About Us" className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500" />
             </div>
          </div>
        </div>
      </div>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-secondary mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground leading-relaxed">
              To democratize access to top-tier medical expertise. We believe that every patient deserves to be 100% sure about their diagnosis and treatment plan before proceeding. We stand for transparency, ethics, and patient advocacy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
            <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-primary hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <h3 className="text-2xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">Dr. Satyajeet P. Pattnaik</h3>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">Co-Founder | Clinical Quality</p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                With over 15 years in clinical practice and hospital administration, Dr. Pattnaik leads our medical board. He ensures that every opinion delivered on our platform meets the highest global standards of medical evidence.
              </p>
              <p className="text-secondary font-bold italic text-sm">"Medicine is not just about treating the disease, but treating the patient with the right advice."</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border-l-4 border-red-500 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
              <h3 className="text-2xl font-bold text-primary mb-2 group-hover:text-secondary transition-colors">Mr. Ganesh Kandalkar</h3>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">Co-Founder | Patient Advocacy</p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                An expert in healthcare insurance and operations, Mr. Kandalkar ensures that patients don't just get medical advice, but also the financial guidance to make treatment affordable.
              </p>
              <p className="text-secondary font-bold italic text-sm">"Healthcare shouldn't bankrupt you. We fight for transparency in billing and insurance."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Ethical Promise */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-12 text-center text-secondary">Our Ethical Promise</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-white border-2 border-primary/20 hover:border-primary hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white group-hover:scale-125 transition-all duration-300">
                <Lock className="w-7 h-7 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-secondary group-hover:text-primary transition-colors">No Commissions</h3>
              <p className="text-muted-foreground">We do not take cuts from doctors or hospitals for referrals. Our advice is unbiased and patient-centered.</p>
            </div>
            <div className="p-8 rounded-2xl bg-white border-2 border-primary/20 hover:border-primary hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white group-hover:scale-125 transition-all duration-300">
                <Check className="w-7 h-7 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-secondary group-hover:text-primary transition-colors">Patient First</h3>
              <p className="text-muted-foreground">Your health outcome is our only KPI. We advocate for what's best for you, not the system.</p>
            </div>
            <div className="p-8 rounded-2xl bg-white border-2 border-primary/20 hover:border-primary hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group cursor-pointer">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white group-hover:scale-125 transition-all duration-300">
                <Lock className="w-7 h-7 text-primary group-hover:text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-secondary group-hover:text-primary transition-colors">Data Privacy</h3>
              <p className="text-muted-foreground">We adhere to strict data protection protocols. Your medical history is safe with us.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-4xl font-bold text-center text-secondary mb-6">Why Choose Us</h2>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-16 text-lg">
            Our commitment is to your peace of mind and well-being.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-none shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group bg-gradient-to-br from-white to-blue-50">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white group-hover:scale-125 transition-all duration-300">
                  <HeartPulse className="w-8 h-8 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">Expert Care, Anywhere</h3>
                <p className="text-muted-foreground">Access medical opinions from a vast network of renowned specialists, no matter where you live.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group bg-gradient-to-br from-white to-blue-50">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white group-hover:scale-125 transition-all duration-300">
                  <Clock className="w-8 h-8 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">Fast and Reliable</h3>
                <p className="text-muted-foreground">Skip the wait times and travel hassles. Our online consultations are designed to offer efficient and reliable healthcare opinions within 2–5 days.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group bg-gradient-to-br from-white to-blue-50">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white group-hover:scale-125 transition-all duration-300">
                  <Lock className="w-8 h-8 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">Confidential and Caring</h3>
                <p className="text-muted-foreground">Your privacy and comfort are important to us. We make sure you have a supportive environment for open and honest consultation.</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group bg-gradient-to-br from-white to-blue-50">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white group-hover:scale-125 transition-all duration-300">
                  <DollarSign className="w-8 h-8 text-primary group-hover:text-white" />
                </div>
                <h3 className="text-2xl font-bold text-secondary mb-3 group-hover:text-primary transition-colors">Saves Time and Money</h3>
                <p className="text-muted-foreground">Our online consultations offer a cost-effective and efficient solution for quality healthcare opinions.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Thousands of Satisfied Patients</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Take the first step towards confident healthcare decisions today.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-gray-100 font-bold px-10 h-14 text-lg shadow-lg">
              Get Your Second Opinion Now
            </Button>
          </Link>
        </div>
      </section>
    </Layout>
  );
}

import { HeartPulse } from "lucide-react";
