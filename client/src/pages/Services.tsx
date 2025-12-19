import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Link } from "wouter";
import { HeartPulse, Brain, Bone, Activity, Building2, ShieldCheck, FileText, Truck, Calendar } from "lucide-react";
import hospitalImage from "@assets/stock_images/modern_hospital_buil_92e806d6.jpg";

export default function Services() {
  const services = [
    {
      category: "Medical Second Opinions",
      description: "Expert validation of diagnosis and treatment plans for complex conditions.",
      items: [
        { name: "Oncology (Cancer Care)", icon: Activity },
        { name: "Cardiology (Heart)", icon: HeartPulse },
        { name: "Neurology & Neurosurgery", icon: Brain },
        { name: "Orthopedics & Joint Replacement", icon: Bone },
        { name: "Gastroenterology", icon: Activity },
        { name: "Nephrology (Kidney)", icon: Activity },
      ]
    },
    {
      category: "Healthcare Navigation",
      description: "Logistical and financial support to make your treatment journey smoother.",
      items: [
        { name: "Hospital Cost Comparison", icon: Building2 },
        { name: "Insurance Claim Support", icon: ShieldCheck },
        { name: "Diagnostics Booking", icon: FileText },
        { name: "Medicine Delivery", icon: Truck },
        { name: "Appointment Scheduling", icon: Calendar },
      ]
    }
  ];

  return (
    <Layout>
      <div className="bg-secondary text-white py-16 relative bg-cover bg-center before:absolute before:inset-0 before:bg-black/50" style={{backgroundImage: `url(${hospitalImage})`}}>
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-200 max-w-2xl mx-auto">
            Comprehensive healthcare support designed to give you peace of mind and the best possible outcomes.
          </p>
        </div>
      </div>

      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-20">
            {services.map((section, idx) => (
              <div key={idx}>
                <div className="mb-10 border-b pb-4">
                  <h2 className="text-3xl font-bold text-secondary">{section.category}</h2>
                  <p className="text-muted-foreground mt-2 text-lg">{section.description}</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {section.items.map((item, i) => (
                    <Card key={i} className="hover:border-primary/50 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 group cursor-pointer border-gray-200">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center mb-2 group-hover:bg-primary group-hover:text-white group-hover:scale-125 transition-all duration-300">
                          <item.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                        </div>
                        <CardTitle className="text-xl group-hover:text-primary transition-colors">{item.name}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <CardDescription className="mb-4">
                          Get verified expert advice and guidance for {item.name.toLowerCase()}.
                        </CardDescription>
                        <Link href="/register">
                          <span className="text-primary font-bold text-sm flex items-center cursor-pointer hover:underline">
                            Get Consulted &rarr;
                          </span>
                        </Link>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-20 bg-gradient-to-r from-blue-50 to-red-50 rounded-2xl p-8 md:p-12 border border-primary/10">
            <h2 className="text-3xl font-bold text-center text-secondary mb-8">Special Programs</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-8 text-center">
              We also offer specialized care programs for chronic condition management and post-operative recovery monitoring.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="outline" className="h-12 px-6 font-bold border-primary/30 hover:bg-primary hover:text-white hover:scale-105 transition-all duration-300">Cancer Care Navigation</Button>
              <Button variant="outline" className="h-12 px-6 font-bold border-primary/30 hover:bg-primary hover:text-white hover:scale-105 transition-all duration-300">Cardiac Opinion Program</Button>
              <Button variant="outline" className="h-12 px-6 font-bold border-primary/30 hover:bg-primary hover:text-white hover:scale-105 transition-all duration-300">Orthopedic Decision Support</Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="text-3xl font-bold mb-6">Ready to get started?</h2>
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
