'use client';

import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Zap,
  Users,
  Calendar,
  FileText,
  DollarSign,
  CreditCard,
  Sparkles,
  BarChart3
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Navigation */}
      <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">BuilderFlow</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors">Features</a>
              <a href="#workflow" className="text-slate-600 hover:text-slate-900 transition-colors">How it Works</a>
              <a href="#pricing" className="text-slate-600 hover:text-slate-900 transition-colors">Pricing</a>
              <Link href="/dashboard">
                <Button variant="outline" size="sm">Sign In</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                AI-Powered Platform
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                AI-Powered Operating System for Modern Contractors
              </h1>
              <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                Manage leads, generate estimates, track projects, and receive payments — all in one platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/dashboard?demo=estimate">
                  <Button size="lg" className="w-full sm:w-auto text-base">
                    Try AI Estimate
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button size="lg" variant="outline" className="w-full sm:w-auto text-base">
                    View Dashboard
                  </Button>
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-slate-600">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  No credit card required
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                  14-day free trial
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                <div className="bg-slate-900 px-4 py-3 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                  </div>
                  <div className="text-slate-400 text-xs ml-2">BuilderFlow Dashboard</div>
                </div>
                <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-6">
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-sm text-slate-600 mb-1">Total Leads</div>
                        <div className="text-2xl font-bold text-slate-900">24</div>
                        <div className="text-xs text-green-600 mt-1">+12% this week</div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-4">
                        <div className="text-sm text-slate-600 mb-1">Revenue</div>
                        <div className="text-2xl font-bold text-slate-900">$48.2K</div>
                        <div className="text-xs text-green-600 mt-1">+8% this month</div>
                      </CardContent>
                    </Card>
                  </div>
                  <Card>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-sm font-medium text-slate-900">Recent Projects</div>
                        <BarChart3 className="w-4 h-4 text-slate-400" />
                      </div>
                      <div className="space-y-2">
                        {['Kitchen Remodel', 'Bathroom Renovation', 'Deck Installation'].map((project, i) => (
                          <div key={i} className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0">
                            <span className="text-sm text-slate-700">{project}</span>
                            <span className="text-xs text-slate-500">In Progress</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-600 rounded-full blur-3xl opacity-20"></div>
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-purple-600 rounded-full blur-3xl opacity-20"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Everything You Need to Run Your Business</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Streamline your operations with powerful tools designed specifically for contractors.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Users,
                title: 'Lead Management',
                description: 'Capture, organize, and track leads from inquiry to close. Never miss an opportunity.',
                color: 'bg-blue-50 text-blue-600'
              },
              {
                icon: Sparkles,
                title: 'AI Estimates',
                description: 'Generate accurate project estimates in seconds using AI. Save hours of manual work.',
                color: 'bg-purple-50 text-purple-600'
              },
              {
                icon: Calendar,
                title: 'Scheduling',
                description: 'Coordinate crews, manage timelines, and keep projects on track with smart scheduling.',
                color: 'bg-green-50 text-green-600'
              },
              {
                icon: FileText,
                title: 'Proposal Builder',
                description: 'Create professional proposals with your branding. Send and track in real-time.',
                color: 'bg-orange-50 text-orange-600'
              },
              {
                icon: DollarSign,
                title: 'Invoicing',
                description: 'Send invoices, track payments, and manage your cash flow effortlessly.',
                color: 'bg-emerald-50 text-emerald-600'
              },
              {
                icon: CreditCard,
                title: 'Payments',
                description: 'Accept credit cards, ACH, and digital payments. Get paid faster.',
                color: 'bg-indigo-50 text-indigo-600'
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                  <CardContent className="p-6">
                    <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                      <feature.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">{feature.title}</h3>
                    <p className="text-slate-600 leading-relaxed">{feature.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow Section */}
      <section id="workflow" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple Workflow, Powerful Results</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                From first contact to final payment, BuilderFlow guides you through every step.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Capture Lead', description: 'Lead comes in from website, referral, or manual entry' },
              { step: '02', title: 'Generate Estimate', description: 'AI creates detailed estimate in seconds based on project details' },
              { step: '03', title: 'Send Proposal', description: 'Professional branded proposal sent to client for approval' },
              { step: '04', title: 'Get Paid', description: 'Accept payment and start the project with confidence' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 text-white text-xl font-bold mb-4">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-slate-600">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden md:block absolute top-8 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-blue-600 to-transparent"></div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-slate-900 mb-4">Simple, Transparent Pricing</h2>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                Choose the plan that fits your business. All plans include 14-day free trial.
              </p>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: 'Starter',
                price: '$99',
                description: 'Perfect for solo contractors',
                features: [
                  'Up to 50 leads/month',
                  'AI estimate generation',
                  'Basic proposal builder',
                  'Email support',
                  'Mobile app access'
                ]
              },
              {
                name: 'Pro',
                price: '$299',
                description: 'For growing businesses',
                features: [
                  'Unlimited leads',
                  'Advanced AI estimates',
                  'Custom proposal templates',
                  'Priority support',
                  'Team collaboration',
                  'Payment processing'
                ],
                popular: true
              },
              {
                name: 'Growth',
                price: '$599',
                description: 'For established contractors',
                features: [
                  'Everything in Pro',
                  'Multi-location support',
                  'Advanced analytics',
                  'API access',
                  'Dedicated account manager',
                  'Custom integrations'
                ]
              }
            ].map((plan, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card className={`h-full ${plan.popular ? 'border-blue-600 border-2 shadow-xl' : ''}`}>
                  <CardContent className="p-8">
                    {plan.popular && (
                      <div className="inline-block px-3 py-1 rounded-full bg-blue-600 text-white text-sm font-medium mb-4">
                        Most Popular
                      </div>
                    )}
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                    <div className="mb-4">
                      <span className="text-4xl font-bold text-slate-900">{plan.price}</span>
                      <span className="text-slate-600">/month</span>
                    </div>
                    <p className="text-slate-600 mb-6">{plan.description}</p>
                    <Button className="w-full mb-6" variant={plan.popular ? 'default' : 'outline'}>
                      Start Free Trial
                    </Button>
                    <ul className="space-y-3">
                      {plan.features.map((feature, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                          <span className="text-slate-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-blue-700">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold text-white mb-6">
              Start Managing Projects Smarter
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Join hundreds of contractors who are growing their business with BuilderFlow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard?demo=estimate">
                <Button size="lg" variant="secondary" className="text-base">
                  Try AI Estimate
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button size="lg" variant="outline" className="text-base bg-transparent text-white border-white hover:bg-white/10">
                  View Dashboard
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-white">BuilderFlow</span>
              </div>
              <p className="text-sm">
                The modern operating system for contractors and construction businesses.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#pricing" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Integrations</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-sm text-center">
            © 2026 BuilderFlow. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
