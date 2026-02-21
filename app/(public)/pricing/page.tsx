'use client';

import React, { useEffect, useState } from 'react';

const PricingPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const pricingPlans = [
    {
      name: 'Starter',
      description: 'Perfect for small teams getting started',
      icon: '🚀',
      monthlyPrice: 2499,
      annualPrice: 24990,
      features: [
        '100 AI calls per month',
        'Basic analytics dashboard',
        'Email support',
        'Standard voice quality',
        '1 user account',
        'Basic call recording',
        'CSV export',
        'Community access'
      ],
      popular: false,
      gradient: 'from-blue-500/20 to-cyan-500/20',
      borderGradient: 'from-blue-500/30 to-cyan-500/30'
    },
    {
      name: 'Professional',
      description: 'For growing businesses with higher volume',
      icon: '⭐',
      monthlyPrice: 8499,
      annualPrice: 84990,
      features: [
        '500 AI calls per month',
        'Advanced analytics & insights',
        'Priority email & chat support',
        'Premium voice quality',
        '5 user accounts',
        'Advanced call recording',
        'Excel & API integration',
        'Custom voice options',
        'Call scheduling',
        'Multi-language support'
      ],
      popular: true,
      gradient: 'from-blue-500/20 to-blue-400/20',
      borderGradient: 'from-purple-500/50 to-pink-500/50'
    },
    {
      name: 'Enterprise',
      description: 'Unlimited power for large organizations',
      icon: '👑',
      monthlyPrice: 24999,
      annualPrice: 249990,
      features: [
        'Unlimited AI calls',
        'Real-time analytics & reporting',
        '24/7 dedicated support',
        'Ultra-premium voice quality',
        'Unlimited user accounts',
        'Full call recording & transcription',
        'Complete API access',
        'Custom AI training',
        'Advanced scheduling & automation',
        'All languages supported',
        'White-label options',
        'Dedicated account manager'
      ],
      popular: false,
      gradient: 'from-orange-500/20 to-red-500/20',
      borderGradient: 'from-orange-500/30 to-red-500/30'
    }
  ];

  const getPrice = (plan: typeof pricingPlans[0]) => {
    return billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
  };

  const getSavings = (plan: typeof pricingPlans[0]) => {
    const monthlyCost = plan.monthlyPrice * 12;
    const annualCost = plan.annualPrice;
    return Math.round(((monthlyCost - annualCost) / monthlyCost) * 100);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-white text-gray-900 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow-delayed"></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl animate-float"></div>
      </div>

      {/* Hero Section */}
      <div className={`relative z-10 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="container mx-auto px-6 pt-12 pb-8">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-4">
              <span className="px-4 py-1.5 bg-gradient-to-r from-blue-500/20 to-blue-400/20 backdrop-blur-sm border border-blue-500/30 rounded-full text-xs font-semibold animate-fade-in">
                💎 Simple, Transparent Pricing
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-gray-900 via-blue-600 to-blue-700 bg-clip-text text-gray-900 animate-gradient">
              Choose Your Plan
            </h1>
            <p className="text-base text-gray-600 mb-6 leading-relaxed">
              Scale your AI calling operations with flexible pricing. No hidden fees, cancel anytime.
            </p>

            {/* Billing Toggle */}
            <div className="flex items-center justify-center gap-4 mb-8">
              <span className={`text-sm font-semibold transition-all duration-300 ${billingCycle === 'monthly' ? 'text-gray-900' : 'text-gray-500'}`}>
                Monthly
              </span>
              <button
                onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
                className="relative w-14 h-7 bg-white backdrop-blur-sm border border-gray-300 rounded-full transition-all duration-300 hover:bg-white/20"
              >
                <div className={`absolute top-0.5 w-6 h-6 bg-gradient-to-r from-blue-500 to-blue-400 rounded-full transition-all duration-300 ${billingCycle === 'annual' ? 'left-7' : 'left-0.5'}`}></div>
              </button>
              <span className={`text-sm font-semibold transition-all duration-300 ${billingCycle === 'annual' ? 'text-gray-900' : 'text-gray-500'}`}>
                Annual
              </span>
              <span className="px-2 py-0.5 bg-green-500/20 border border-green-500/30 rounded-full text-xs font-semibold text-green-300">
                Save up to 17%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="relative z-10 container mx-auto px-6 pb-12">
        <div className="grid md:grid-cols-3 gap-4 max-w-7xl mx-auto">
          {pricingPlans.map((plan, index) => (
            <div
              key={index}
              className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <span className="px-4 py-1 bg-gradient-to-r from-blue-600 to-blue-500 rounded-full text-xs font-bold shadow-lg shadow-blue-500/50">
                    🔥 Most Popular
                  </span>
                </div>
              )}

              <div className={`group h-full bg-gradient-to-br ${plan.gradient} backdrop-blur-xl border-2 ${plan.popular ? 'border-emerald-500/50' : 'border-gray-200'} rounded-2xl p-5 hover:scale-105 transition-all duration-500 hover:shadow-2xl ${plan.popular ? 'hover:shadow-emerald-500/30 scale-105' : 'hover:shadow-white/10'}`}>
                {/* Plan Header */}
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2 transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                    {plan.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-1 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-gray-900">
                    {plan.name}
                  </h3>
                  <p className="text-gray-500 text-xs">
                    {plan.description}
                  </p>
                </div>

                {/* Pricing */}
                <div className="text-center mb-4 pb-4 border-b border-gray-200">
                  <div className="flex items-start justify-center gap-1 mb-1">
                    <span className="text-lg font-semibold mt-1">₹</span>
                    <span className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-gray-900">
                      {getPrice(plan)}
                    </span>
                    <span className="text-gray-500 mt-5 text-sm">
                      /{billingCycle === 'monthly' ? 'mo' : 'yr'}
                    </span>
                  </div>
                  {billingCycle === 'annual' && (
                    <p className="text-xs text-green-400 font-semibold">
                      Save {getSavings(plan)}% annually
                    </p>
                  )}
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-5">
                  {plan.features.slice(0, 6).map((feature, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-xs">
                      <span className="text-blue-600 mt-0.5 flex-shrink-0">✓</span>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                  {plan.features.length > 6 && (
                    <li className="text-xs text-gray-500 italic">
                      +{plan.features.length - 6} more features
                    </li>
                  )}
                </ul>

                {/* CTA Button */}
                <button className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${plan.popular
                  ? 'bg-gradient-to-r from-blue-600 to-blue-500 hover:from-purple-500 hover:to-pink-500 shadow-lg shadow-blue-500/50 hover:shadow-emerald-500/70'
                  : 'bg-white hover:bg-white/20 border border-gray-300'
                  } hover:scale-105`}>
                  Get Started
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ Section */}
      <div className="relative z-10 container mx-auto px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-gray-900">
            Frequently Asked Questions
          </h2>
          <div className="grid gap-6">
            {[
              {
                question: 'Can I change plans anytime?',
                answer: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we\'ll prorate the difference.'
              },
              {
                question: 'What happens if I exceed my call limit?',
                answer: 'We\'ll notify you when you\'re approaching your limit. You can either upgrade your plan or purchase additional calls at a discounted rate.'
              },
              {
                question: 'Is there a free trial?',
                answer: 'Yes! All plans come with a 14-day free trial. No credit card required to start.'
              },
              {
                question: 'Do you offer custom enterprise solutions?',
                answer: 'Absolutely! Contact our sales team for custom pricing and features tailored to your organization\'s needs.'
              }
            ].map((faq, index) => (
              <div
                key={index}
                className="bg-gray-50 backdrop-blur-xl border border-gray-200 rounded-2xl p-6 hover:bg-white transition-all duration-300"
              >
                <h3 className="text-xl font-semibold mb-3 text-gray-900">{faq.question}</h3>
                <p className="text-gray-500 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 container mx-auto px-6 pb-24">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-purple-500/10 to-blue-500/10 backdrop-blur-xl border border-gray-200 rounded-3xl p-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-blue-600 bg-clip-text text-gray-900">
            Still Have Questions?
          </h2>
          <p className="text-gray-500 mb-8 text-lg">
            Our team is here to help you find the perfect plan for your needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-purple-500 hover:to-blue-500 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/50">
              Contact Sales
            </button>
            <button className="px-8 py-4 bg-white hover:bg-white/20 border border-gray-300 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105">
              Schedule a Demo
            </button>
          </div>
        </div>
      </div>

      {/* Custom Styles */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% {
            opacity: 0.3;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.1);
          }
        }

        @keyframes pulse-slow-delayed {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 0.4;
            transform: scale(1.15);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          33% {
            transform: translate(30px, -30px);
          }
          66% {
            transform: translate(-20px, 20px);
          }
        }

        @keyframes gradient {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .animate-pulse-slow {
          animation: pulse-slow 8s ease-in-out infinite;
        }

        .animate-pulse-slow-delayed {
          animation: pulse-slow-delayed 10s ease-in-out infinite;
        }

        .animate-float {
          animation: float 20s ease-in-out infinite;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 8s ease infinite;
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }
      `}</style>
    </div>
  );
};

export default PricingPage;
