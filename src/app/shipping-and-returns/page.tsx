
export default function ShippingAndReturnsPage() {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <article className="prose prose-lg mx-auto text-justify">
        <header className="text-center mb-10">
          <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary mb-4">
            Shipping & Returns Policy
          </h1>
          <p className="text-muted-foreground">
            This page outlines our procedures for shipping, cancellations, returns, and refunds for products purchased through our website.
          </p>
        </header>

        {/* --- Shipping Policy --- */}
        <section className="mt-10">
          <h2 className="font-headline text-2xl text-primary mb-4">
            Shipping & Delivery
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Orders are shipped through registered domestic courier companies and/or speed post only.
            </li>
            <li>
              We strive to ship orders within <strong>3 to 5 business days</strong> from the date of payment confirmation, or as per the delivery date agreed upon at the time of order confirmation.
            </li>
            <li>
              The delivery of the shipment is subject to the norms of the courier company or postal authority. Shreevatsa Ayur Wellness shall not be liable for any delay in delivery caused by the courier company.
            </li>
            <li>
              Delivery of all orders will be made to the address provided by you at the time of purchase.
            </li>
            <li>
              Delivery confirmation will be sent to the email ID you specified during registration.
            </li>
            <li>
              Any shipping costs levied at the time of purchase are non-refundable.
            </li>
            <li>
              For any issues regarding your order or our services, please contact our helpdesk at <a href="mailto:shreevatsaayurwellness@gmail.com" className="text-primary hover:underline">shreevatsaayurwellness@gmail.com</a>.
            </li>
          </ul>
        </section>

        {/* --- Refund & Cancellation Policy --- */}
        <section className="mt-10">
          <h2 className="font-headline text-2xl text-primary mb-4">
            Order Cancellation
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Cancellation requests will only be considered if made within <strong>24 hours</strong> of placing the order.
            </li>
            <li>
              A cancellation request will not be entertained if the order has been processed and is out for delivery. In such cases, you may choose to reject the product at your doorstep.
            </li>
            <li>
              To cancel an order, please contact our customer service team immediately at <a href="mailto:shreevatsaayurwellness@gmail.com" className="text-primary hover:underline">shreevatsaayurwellness@gmail.com</a> with your order number.
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-headline text-2xl text-primary mb-4">
            Returns, Replacements, and Refunds
          </h2>
          <p>
            Due to the nature of our wellness products, we uphold strict quality and hygiene standards. Therefore:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Damaged or Defective Products:</strong> If you receive a product that is damaged, defective, or incorrect, please report it to our customer service team within <strong>7 days</strong> of receipt. We will arrange for a replacement or refund after our team has verified the issue. Please provide photos of the damaged product and packaging.
            </li>
            <li>
              <strong>Product Not as Expected:</strong> If you feel the product received does not match the description on our website, please bring it to our attention within <strong>7 days</strong> of receiving it. Our customer service team will review your complaint and take an appropriate decision.
            </li>
            <li>
              <strong>Non-Refundable Items:</strong> For hygiene and safety reasons, we cannot accept returns or offer refunds for products that have been opened, used, or have their seals broken. All our products are considered perishable in this context.
            </li>
             <li>
              A refund/replacement can be considered if the user establishes that the quality of the product delivered is not good, subject to verification by our team.
            </li>
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="font-headline text-2xl text-primary mb-4">
            Refund Process
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Once a refund is approved by Shreevatsa Ayur Wellness, it will be processed within <strong>7-10 business days</strong>.
            </li>
            <li>
              The refund will be credited back to the original payment method used during the purchase (e.g., credit card, bank account, or digital wallet).
            </li>
            <li>
              Please note that shipping charges are non-refundable.
            </li>
          </ul>
        </section>
        
        <section className="mt-10">
           <h2 className="font-headline text-2xl text-primary mb-4">
            Products with Manufacturer Warranty
          </h2>
          <p>
            In case of any complaints regarding products that come with a warranty from the manufacturers, please refer the issue directly to them as per the warranty terms. We will be happy to assist you in this process.
          </p>
        </section>
      </article>
    </div>
  );
}
