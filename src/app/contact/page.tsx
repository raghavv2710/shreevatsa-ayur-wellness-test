import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Home, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/contact/ContactForm";

export default function ContactPage() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold text-primary">
          Get In Touch
        </h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-muted-foreground">
          We'd love to hear from you! Whether you have a question about our products, our store, or anything else, our team is ready to answer all your questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Information Section */}
        <div className="space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6 text-muted-foreground">
              <div className="flex items-start gap-4">
                <MapPin className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Our Store</h3>
                  <p>SHREEVATSA AYUR WELLNESS (AUTHORIZED FRANCHISEE)</p>
                  <p>No.11, 2nd Cross, Papaiah Reddy Layout,</p>
                  <p>Manorayanapalya, R.T. Nagar Post,</p>
                  <p>Bengaluru - 560032</p>
                  <a href="https://maps.app.goo.gl/PvsHPZbGx5Efs1gVA" target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline mt-2 inline-block">
                    Get Directions
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Call Us</h3>
                  <a href="tel:9008335404" className="hover:text-primary">9008335404</a> / <a href="tel:9901031246" className="hover:text-primary">9901031246</a>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Mail className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Email Us</h3>
                  <a href="mailto:shreevatsaayurwellness@gmail.com" className="hover:text-primary">
                    shreevatsaayurwellness@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Home className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-foreground">Website</h3>
                  <a href="https://shreevatsaayurwellness.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                    shreevatsaayurwellness.com
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
           <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Store Timings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
                <div className="flex justify-between">
                    <span className="font-semibold">Monday - Saturday</span>
                    <span>10:00 AM - 8:00 PM</span>
                </div>
                 <div className="flex justify-between">
                    <span className="font-semibold">Sunday</span>
                    <span>Closed</span>
                </div>
            </CardContent>
          </Card>
        </div>

        {/* Contact Form Section */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">We'd love to hear from you!</CardTitle>
            </CardHeader>
            <CardContent>
              <ContactForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
