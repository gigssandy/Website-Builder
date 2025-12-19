import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Check, ArrowRight, FileText, UserCheck, Stethoscope, ClipboardCheck } from "lucide-react";
import { Link } from "wouter";
import hospitalImage from "@assets/stock_images/modern_hospital_buil_92e806d6.jpg";

export default function Process() {
  return (
    <Layout>
      <div className="bg-muted/30 py-12 md:py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-secondary mb-6">How It Works</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A simple, transparent, and secure process to get the medical answers you need.
          </p>
        </div>
      </div>

      <section className="py-16 md:py-24 relative bg-cover bg-center before:absolute before:inset-0 before:bg-white/90 before:z-0" style={{backgroundImage: `url(${hospitalImage})`}}>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
               <h2 className="text-3xl font-bold text-secondary mb-8">The 4-Step Journey</h2>
               <div className="space-y-12">
                 {[
                   { 
                     icon: FileText, 
                     title: "1. Upload Medical Records", 
                     desc: "Create an account and securely upload your existing prescriptions, reports, and scans. Our platform complies with medical data privacy standards." 
                   },
                   { 
                     icon: UserCheck, 
                     title: "2. Expert Matching", 
                     desc: "Our internal medical team reviews your case and matches you with the most appropriate super-specialist from our network of 100+ doctors." 
                   },
                   { 
                     icon: Stethoscope, 
                     title: "3. Specialist Review", 
                     desc: "The specialist reviews your case in detail, considering diagnosis, treatment options, and alternatives. They may request a video call if needed." 
                   },
                   { 
                     icon: ClipboardCheck, 
                     title: "4. Receive Detailed Report", 
                     desc: "Within 24-72 hours, receive a comprehensive report with clear recommendations, treatment pros/cons, and next steps." 
                   }
                 ].map((step, i) => (
                   <div key={i} className="flex gap-6 group cursor-pointer">
                     <div className="flex-shrink-0">
                       <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20 group-hover:bg-primary group-hover:text-white group-hover:scale-110 transition-all duration-300 shadow-lg shadow-primary/20">
                         <step.icon className="w-6 h-6" />
                       </div>
                       {i < 3 && <div className="w-0.5 h-full bg-gradient-to-b from-primary to-transparent mx-auto mt-4 min-h-[60px]"></div>}
                     </div>
                     <div>
                       <h3 className="text-xl font-bold text-secondary mb-2 group-hover:text-primary transition-colors">{step.title}</h3>
                       <p className="text-muted-foreground leading-relaxed">{step.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
            
            <div className="space-y-8">
              <Card className="border-primary/10 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader className="bg-primary/5 border-b border-primary/10 pb-6">
                  <CardTitle className="text-xl text-primary">What's Included in Your Report?</CardTitle>
                </CardHeader>
                <CardContent className="pt-6 space-y-4">
                  {[
                    "Diagnosis Confirmation or Clarification",
                    "Differential Diagnosis Analysis",
                    "All Treatment Options (with Pros & Cons)",
                    "Probability Assessment for Avoiding Surgery",
                    "Cost Estimates for Different Treatment Paths",
                    "Recommended Hospitals & Specialists for Treatment"
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 hover:translate-x-1 transition-transform">
                      <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                      <span className="text-secondary font-medium">{item}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <div className="bg-gradient-to-br from-gray-600 to-gray-800 text-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02]">
                <h3 className="text-2xl font-bold mb-4">Transparent Pricing</h3>
                <div className="mb-6">
                  <span className="text-5xl font-extrabold">₹1,500 - ₹4,000</span>
                  <span className="text-gray-300 block text-sm mt-1">depending on specialty complexity</span>
                </div>
                <p className="text-gray-300 mb-6">
                  One-time fee includes case review, specialist assignment, and final report. No hidden charges.
                </p>
                <Link href="/register">
                  <Button className="w-full bg-primary text-white hover:bg-red-600 font-bold h-12 text-base shadow-lg shadow-primary/30">
                    Start Your Consultation
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-muted/50">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <h2 className="text-3xl font-bold text-center text-secondary mb-12">Frequently Asked Questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {[
              { q: "Is this a replacement for in-person consultation?", a: "No. A second opinion is a supplementary service to help you make informed decisions. It provides clarity and confirms if your current treatment path is correct, but physical examination may still be needed for final treatment." },
              { q: "How do you ensure the quality of opinions?", a: "We only work with board-certified super-specialists with verifiable credentials and years of experience. Our internal medical board also reviews reports for quality assurance." },
              { q: "What if I need surgery after the opinion?", a: "We can guide you to the best hospitals and surgeons within our network and help you negotiate costs, but you are free to choose any provider you prefer." },
              { q: "Are my medical records safe?", a: "Absolutely. We use industry-standard encryption and comply with data privacy regulations. Your records are only shared with the assigned specialist." },
            ].map((faq, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="group">
                <AccordionTrigger className="text-left font-bold text-lg hover:text-primary transition-colors">{faq.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">{faq.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </Layout>
  );
}
