import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";

export default function TimothyFordMobileNotary() {
  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans">
      {/* Header */}
      <header className="bg-burgundy text-white py-6 shadow-md">
        <div className="container mx-auto flex flex-col items-center justify-center text-center">
          <img
            src="/path/to/logo.png" // Replace with actual uploaded logo path
            alt="Timothy Ford Mobile Notary Logo"
            className="w-32 mb-4"
          />
          <h1 className="text-4xl font-bold tracking-wide">Timothy Ford Mobile Notary</h1>
          <p className="text-gold text-lg mt-2 font-medium">Your Trusted Mobile Notary</p>
        </div>
      </header>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto text-center max-w-3xl">
          <h2 className="text-3xl font-semibold text-burgundy mb-6">About Me</h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Welcome to <strong>Timothy Ford Mobile Notary</strong> — where convenience meets professionalism. Based in Anguilla, Mississippi, I provide prompt and reliable mobile notary services to individuals and businesses. Whether you need loan documents, real estate closings, power of attorney, or affidavits notarized, I come to you — saving time and ensuring accuracy every step of the way.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 bg-gold/10">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-semibold text-burgundy mb-10">Services Offered</h2>
          <div className="grid md:grid-cols-3 gap-8 px-4">
            {[
              { title: "General Notary Work", desc: "Affidavits, power of attorney, wills, and more." },
              { title: "Loan Signing Services", desc: "Certified signing for mortgage and real estate documents." },
              { title: "Business Documents", desc: "Contracts, agreements, and official business verifications." },
              { title: "Mobile Convenience", desc: "Available at your home, office, or any convenient location." },
              { title: "Evening & Weekend Availability", desc: "Flexible scheduling to meet your needs." },
              { title: "Certified & Insured", desc: "Professional service with full notarial certification and insurance." }
            ].map((service, i) => (
              <Card key={i} className="border-gold/30 shadow-md hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-burgundy mb-3">{service.title}</h3>
                  <p className="text-gray-700">{service.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto text-center max-w-2xl">
          <h2 className="text-3xl font-semibold text-burgundy mb-6">Contact Me</h2>
          <p className="text-lg text-gray-700 mb-10">
            Have questions or need a document notarized quickly? I’m here to help! Contact me today to schedule your appointment.
          </p>
          <div className="flex flex-col items-center space-y-4">
            <div className="flex items-center space-x-3 text-lg">
              <Phone className="text-gold" />
              <a href="tel:6629070676" className="text-burgundy hover:underline">(662) 907-0676</a>
            </div>
            <div className="flex items-center space-x-3 text-lg">
              <Mail className="text-gold" />
              <a href="mailto:lafenterprise2025@gmail.com" className="text-burgundy hover:underline">lafenterprise2025@gmail.com</a>
            </div>
            <div className="flex items-center space-x-3 text-lg">
              <MapPin className="text-gold" />
              <span className="text-burgundy">Anguilla, Mississippi</span>
            </div>
          </div>

          <Button className="mt-10 bg-burgundy text-white hover:bg-burgundy/90 px-6 py-3 text-lg rounded-2xl shadow-md">
            <a href="https://calendly.com/yourlink" target="_blank">Schedule an Appointment</a>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-burgundy text-white py-6 mt-10">
        <div className="container mx-auto text-center text-sm">
          <p>© {new Date().getFullYear()} Timothy Ford Mobile Notary. All rights reserved.</p>
          <p className="text-gold mt-2">Professional • Reliable • Confidential</p>
        </div>
      </footer>
    </div>
  );
}
