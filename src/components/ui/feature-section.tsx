
import { Check, Sprout, TrendingUp, Users, ShoppingBag, BarChart3 } from "lucide-react";

const FeatureSection = () => {
  return (
    <section className="py-20 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose AgriLink?</h2>
          <p className="text-lg text-muted-foreground">
            Our platform is designed to revolutionize the agricultural marketplace with innovative features and benefits.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            {
              icon: <Sprout />,
              title: "Direct Farm-to-Business",
              description: "Connect directly with farmers, eliminating intermediaries and ensuring fair prices for all parties.",
              benefits: ["Fresher produce", "Lower prices", "Support local farmers"]
            },
            {
              icon: <TrendingUp />,
              title: "Real-time Market Pricing",
              description: "Access up-to-date market prices refreshed every 30 minutes from local APMCs.",
              benefits: ["Make informed decisions", "Competitive pricing", "Market transparency"]
            },
            {
              icon: <Users />,
              title: "Verified Sellers & Buyers",
              description: "Our platform verifies all participants to ensure secure and reliable transactions.",
              benefits: ["Reduced risk", "Trusted network", "Quality assurance"]
            },
            {
              icon: <ShoppingBag />,
              title: "Streamlined Ordering",
              description: "Simple and efficient ordering process with transparent tracking and delivery estimates.",
              benefits: ["Easy checkout", "Order history", "Delivery tracking"]
            },
            {
              icon: <BarChart3 />,
              title: "Business Analytics",
              description: "Gain insights into your buying and selling patterns with detailed analytics.",
              benefits: ["Performance tracking", "Seasonal trends", "Price forecasting"]
            },
            {
              icon: <ShoppingBag />,
              title: "Diverse Product Categories",
              description: "Browse and list a wide range of agricultural products across multiple categories.",
              benefits: ["Food crops", "Cash crops", "Specialty products"]
            },
          ].map((feature, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-sm p-8 hover-lift"
            >
              <div className="inline-flex items-center justify-center bg-primary/10 rounded-xl p-3 mb-4">
                <div className="text-primary">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground mb-5">{feature.description}</p>
              <ul className="space-y-2">
                {feature.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start">
                    <Check className="h-5 w-5 text-primary shrink-0 mr-2" />
                    <span className="text-sm">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
