
export default function PrivacyPolicyPage() {
  const lastUpdatedDate = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="prose prose-lg mx-auto text-justify">
        <header className="text-center mb-10">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            Privacy Policy
          </h1>
          <p className="text-muted-foreground">
            Last Updated: {lastUpdatedDate}
          </p>
        </header>

        <section className="space-y-4">
          <p>
            Shreevatsa Ayur Wellness ("we", "us", "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, shreevatsaayurwellness.com (the "Platform"). Please read this policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-headline text-2xl text-primary mb-4">
            Collection of Your Information
          </h2>
          <p>We collect information about you in a variety of ways. The information we may collect on the Platform includes:</p>
          <h3 className="font-headline text-xl mt-4">Personal Data</h3>
          <p>
            Personally identifiable information, such as your name, shipping address, email address, and telephone number, that you voluntarily give to us when you register with the Platform or when you choose to participate in various activities related to the Platform, such as online chat and message boards.
          </p>
          <h3 className="font-headline text-xl mt-4">Financial Data</h3>
          <p>
            We do not collect or store any financial information. All financial information is provided directly to our payment processor, PhonePe, and is subject to their privacy policy. We encourage you to review their policy.
          </p>
          <h3 className="font-headline text-xl mt-4">Data from Third-Party Services</h3>
          <p>
            We use Firebase Authentication for user sign-up and login. We may collect information from this service, such as your name and email address, as permitted by the service.
          </p>
        </section>
        
        <section className="mt-10">
          <h2 className="font-headline text-2xl text-primary mb-4">
            Use of Your Information
          </h2>
          <p>Having accurate information about you permits us to provide you with a smooth, efficient, and customized experience. Specifically, we may use information collected about you via the Platform to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Create and manage your account.</li>
            <li>Process your orders and payments, and deliver the products you have ordered.</li>
            <li>Email you regarding your account or order.</li>
            <li>Respond to your product and customer service requests.</li>
            <li>Prevent fraudulent transactions and monitor against theft.</li>
          </ul>
        </section>
        
        <section className="mt-10">
          <h2 className="font-headline text-2xl text-primary mb-4">
            Disclosure of Your Information
          </h2>
          <p>We may share information we have collected about you in certain situations. Your information may be disclosed as follows:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
                <strong>By Law or to Protect Rights:</strong> If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others, we may share your information as permitted or required by any applicable law, rule, or regulation.
            </li>
            <li>
                <strong>Third-Party Service Providers:</strong> We may share your information with third parties that perform services for us or on our behalf, including payment processing (PhonePe), data analysis, email delivery, hosting services, customer service, and marketing assistance.
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-headline text-2xl text-primary mb-4">
            Tracking Technologies (Cookies)
          </h2>
          <p>
            We may use cookies, web beacons, tracking pixels, and other tracking technologies on the Platform to help customize the Platform and improve your experience. When you access the Platform, your personal information is not collected through the use of tracking technology. Most browsers are set to accept cookies by default. You can remove or reject cookies, but be aware that such action could affect the availability and functionality of the Platform.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-headline text-2xl text-primary mb-4">
            Security of Your Information
          </h2>
          <p>
            We use administrative, technical, and physical security measures to help protect your personal information. We leverage Firebase's robust security infrastructure to store your data. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.
          </p>
        </section>
        
        <section className="mt-10">
          <h2 className="font-headline text-2xl text-primary mb-4">
            Policy for Children
          </h2>
          <p>
            We do not knowingly solicit information from or market to children under the age of 13. If you become aware of any data we have collected from children under age 13, please contact us using the contact information provided below.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="font-headline text-2xl text-primary mb-4">
            Contact Us
          </h2>
          <p>
            If you have questions or comments about this Privacy Policy, please contact us at:
          </p>
          <address className="not-italic">
            Shreevatsa Ayur Wellness<br/>
            <a href="mailto:shreevatsaayurwellness@gmail.com" className="text-primary hover:underline">shreevatsaayurwellness@gmail.com</a>
          </address>
        </section>

      </article>
    </div>
  );
}
