
import { Link } from "react-router-dom";
import {
  ShoppingBag,
  Target,
  Heart,
  ShieldCheck,
  Truck,
  Headphones,
} from "lucide-react";

const AboutPage = () => {
  const features = [
    {
      icon: ShieldCheck,
      title: "Trusted Quality",
      description: "We focus on providing quality products you can rely on.",
    },
    {
      icon: Truck,
      title: "Fast Delivery",
      description: "We aim to make your shopping experience simple and convenient.",
    },
    {
      icon: Headphones,
      title: "Customer Support",
      description: "Our team is here to help whenever you need assistance.",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-gray-900 px-6 py-20 text-center text-white">
        <ShoppingBag className="mx-auto mb-5 h-12 w-12" />
        <h1 className="text-4xl font-bold md:text-5xl">
          About ShopEase
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-gray-300">
          Making online shopping simple, enjoyable, and accessible
          for everyone.
        </p>
      </section>

      {/* Introduction */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">
            Who We Are
          </h2>
          <p className="mt-5 leading-8 text-gray-600">
            ShopEase is an online shopping platform designed to make
            discovering and purchasing products easier. From electronics
            and fashion to home essentials and accessories, we bring
            different product categories together in one place.
          </p>
          <p className="mt-4 leading-8 text-gray-600">
            Our goal is to create a smooth and convenient shopping
            experience where customers can explore products and find
            what they need.
          </p>
        </div>

        <div className="flex min-h-72 items-center justify-center rounded-2xl bg-gray-100 p-10">
          <ShoppingBag className="h-32 w-32 text-gray-300" />
        </div>
      </section>

      {/* Mission */}
      <section className="bg-gray-50 px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <Target className="mx-auto h-12 w-12 text-gray-800" />
          <h2 className="mt-5 text-3xl font-bold text-gray-900">
            Our Mission
          </h2>
          <p className="mt-5 leading-8 text-gray-600">
            Our mission is to make online shopping easier by bringing
            useful products, simple navigation, and a user-friendly
            experience together.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Why Choose ShopEase?
          </h2>
          <p className="mt-3 text-gray-600">
            We focus on the things that make shopping better.
          </p>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-gray-200 p-8 text-center"
              >
                <Icon className="mx-auto h-10 w-10 text-gray-800" />
                <h3 className="mt-5 text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>
                <p className="mt-3 leading-7 text-gray-600">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50 px-6 py-16 text-center">
        <Heart className="mx-auto h-10 w-10 text-gray-800" />
        <h2 className="mt-4 text-3xl font-bold text-gray-900">
          Shopping Made Simple
        </h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-gray-600">
          We believe a great shopping experience should be simple,
          clear, and enjoyable from beginning to end.
        </p>

        <Link
          to="/products"
          className="mt-8 inline-block rounded-lg bg-gray-900 px-8 py-3 font-semibold text-white transition hover:bg-gray-700"
        >
          Explore Products
        </Link>
      </section>
    </div>
  );
};

export default AboutPage;
