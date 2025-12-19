import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, MessageSquare } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  concern: z.string().min(1, "Please select a concern"),
  message: z.string().optional(),
  terms: z.boolean().refine(val => val === true, "You must accept the terms"),
});

export default function Contact() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      concern: "",
      message: "",
      terms: false,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Request Sent",
      description: "We have received your message and will contact you shortly.",
    });
    form.reset();
  }

  return (
    <Layout>
      <div className="bg-muted/30 py-12">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl font-heading font-bold text-secondary mb-4">Contact Us</h1>
          <p className="text-muted-foreground">We are here to help you 24/7. Reach out to us through any channel.</p>
        </div>
      </div>

      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="space-y-10">
              <div>
                <h2 className="text-2xl font-bold text-secondary mb-6">Get in Touch</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-secondary">Phone Support</h3>
                      <p className="text-muted-foreground">+91 98765 43210</p>
                      <p className="text-xs text-muted-foreground">Available 24/7 for emergencies</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-secondary">Email</h3>
                      <p className="text-muted-foreground">support@secondopinion24.com</p>
                      <p className="text-xs text-muted-foreground">Response within 2 hours</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-secondary">Office</h3>
                      <p className="text-muted-foreground">Mumbai, Maharashtra, India</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-secondary">Live Chat</h3>
                      <p className="text-muted-foreground">Available on website</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-secondary text-white p-6 rounded-xl">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="w-5 h-5" />
                  <h3 className="font-bold">Response Time Promise</h3>
                </div>
                <p className="text-gray-300 text-sm">
                  We respond to all medical queries within 2 hours during business hours (9 AM - 9 PM).
                </p>
              </div>

              {/* Map Placeholder */}
              <div className="h-64 bg-gray-100 rounded-xl overflow-hidden border relative flex items-center justify-center">
                 <div className="absolute inset-0 bg-[url('https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fwww.google.com%2Fmaps%2Fvt%2Fdata%3D8ie-F8y2_uW-1y-3y5y-5y8y-8y-8&f=1&nofb=1')] bg-cover opacity-50 grayscale"></div>
                 <div className="relative bg-white p-4 rounded-lg shadow-lg flex flex-col items-center">
                    <MapPin className="w-8 h-8 text-primary mb-2" />
                    <span className="font-bold text-secondary">Visit Our Office</span>
                    <span className="text-xs text-muted-foreground">Mumbai, India</span>
                 </div>
              </div>
            </div>

            {/* Form */}
            <Card className="shadow-lg border-t-4 border-t-primary">
              <CardContent className="pt-8">
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-secondary">Send us a Message</h2>
                  <p className="text-muted-foreground text-sm">Fill out the form below and our coordinator will get back to you.</p>
                </div>
                
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <FormField
                        control={form.control}
                        name="phone"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                              <Input placeholder="+91..." {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                              <Input placeholder="john@example.com" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>

                    <FormField
                      control={form.control}
                      name="concern"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Type of Concern</FormLabel>
                          <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl>
                              <SelectTrigger>
                                <SelectValue placeholder="Select a category" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="medical">Medical Second Opinion</SelectItem>
                              <SelectItem value="surgical">Surgical Advice</SelectItem>
                              <SelectItem value="insurance">Insurance Support</SelectItem>
                              <SelectItem value="hospital">Hospital Cost/Transfer</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Message (Optional)</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Briefly describe your medical issue..." className="min-h-[100px]" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="terms"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel>
                              I agree to the privacy policy and terms of service.
                            </FormLabel>
                          </div>
                        </FormItem>
                      )}
                    />

                    <Button type="submit" className="w-full h-12 text-lg font-bold">Submit Request</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
}
