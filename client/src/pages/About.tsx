import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import doctorImage from "@assets/stock_images/doctor_explaining_to_279d872a.jpg";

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
             <div className="relative h-64 md:h-80 rounded-2xl overflow-hidden shadow-xl">
               <img src={doctorImage} alt="About Us" className="w-full h-full object-cover" />
             </div>
          </div>
        </div>
      </div>

      {/* Mission */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-bold text-secondary mb-6">Our Mission</h2>
            <p className="text-lg text-muted-foreground">
              To democratize access to top-tier medical expertise. We believe that every patient deserves to be 100% sure about their diagnosis and treatment plan before proceeding. We stand for transparency, ethics, and patient advocacy.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-primary mb-2">Dr. Satyajeet P. Pattnaik</h3>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">Co-Founder | Clinical Quality</p>
              <p className="text-muted-foreground mb-4">
                With over 15 years in clinical practice and hospital administration, Dr. Pattnaik leads our medical board. He ensures that every opinion delivered on our platform meets the highest global standards of medical evidence.
              </p>
              <p className="text-secondary font-medium italic">"Medicine is not just about treating the disease, but treating the patient with the right advice."</p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold text-primary mb-2">Mr. Ganesh Kandalkar</h3>
              <p className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">Co-Founder | Patient Advocacy</p>
              <p className="text-muted-foreground mb-4">
                An expert in healthcare insurance and operations, Mr. Kandalkar ensures that patients don't just get medical advice, but also the financial guidance to make treatment affordable.
              </p>
              <p className="text-secondary font-medium italic">"Healthcare shouldn't bankrupt you. We fight for transparency in billing and insurance."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-secondary text-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Ethical Promise</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="p-6 border border-white/10 rounded-xl bg-white/5">
              <h3 className="text-xl font-bold mb-3">No Commissions</h3>
              <p className="text-gray-300">We do not take cuts from doctors or hospitals for referrals. Our advice is unbiased.</p>
            </div>
            <div className="p-6 border border-white/10 rounded-xl bg-white/5">
              <h3 className="text-xl font-bold mb-3">Patient First</h3>
              <p className="text-gray-300">Your health outcome is our only KPI. We advocate for what's best for you, not the system.</p>
            </div>
            <div className="p-6 border border-white/10 rounded-xl bg-white/5">
              <h3 className="text-xl font-bold mb-3">Data Privacy</h3>
              <p className="text-gray-300">We adhere to strict data protection protocols. Your medical history is safe with us.</p>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
