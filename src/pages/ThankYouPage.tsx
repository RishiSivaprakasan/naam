import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { CheckCircle } from "lucide-react";

const ThankYouPage = () => {
    return (
        <Layout>
            <section className="py-24 text-center container-section">
                <CheckCircle className="mx-auto h-20 w-20 text-accent mb-6" />

                <h1 className="text-4xl font-display font-bold text-foreground mb-4">
                    Thank You!
                </h1>
                <p className="text-muted-foreground mb-8">
                    Your enquiry has been successfully submitted. Our team will contact you soon.
                </p>

                <Link to="/products" className="btn-primary">
                    Continue Shopping
                </Link>
            </section>
        </Layout>
    );
};

export default ThankYouPage;
