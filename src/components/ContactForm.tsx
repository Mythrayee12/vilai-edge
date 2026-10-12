import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, Shield, Mail, Phone, Building } from 'lucide-react';

interface ContactFormProps {
  initialConfig?: {
    birdCount?: string;
    shedCount?: string;
    cageTiers?: string;
    version?: string;
  };
  onOpenPrivacy: () => void;
}

export const ContactForm: React.FC<ContactFormProps> = ({ initialConfig, onOpenPrivacy }) => {
  const [formData, setFormData] = useState({
    name: '',
    farmCompany: '',
    email: '',
    phone: '',
    location: '',
    farmSize: '10,000 – 50,000 birds',
    productInterest: 'Feather Vision Basic (₹50,000)',
    enquiryType: 'Request a Demo',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  // Sync initialConfig if passed from FarmConfigurator or Pricing
  useEffect(() => {
    if (initialConfig) {
      setFormData((prev) => ({
        ...prev,
        farmSize: initialConfig.birdCount || prev.farmSize,
        productInterest: initialConfig.version || prev.productInterest,
        enquiryType: 'Farm Customisation Review',
        message: prev.message || (initialConfig.cageTiers 
          ? `Inquiring for: ${initialConfig.shedCount || 'multiple'} sheds, ${initialConfig.cageTiers}.`
          : prev.message),
      }));
    }
  }, [initialConfig]);

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full name is required';
    }
    if (!formData.farmCompany.trim()) {
      newErrors.farmCompany = 'Farm or company name is required';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.phone.trim()) {
      newErrors.phone = 'Contact phone number is required';
    } else if (formData.phone.replace(/[^0-9]/g, '').length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    if (!formData.location.trim()) {
      newErrors.location = 'Farm location / state is required';
    }
    if (!formData.message.trim()) {
      newErrors.message = 'Please provide details about your enquiry';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionSuccess(null);
    setSubmissionError(null);

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate verified submission pipeline and persist to localStorage
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const refCode = `VE-${Date.now().toString().slice(-6)}`;
      const savedInquiries = JSON.parse(localStorage.getItem('vilai_edge_inquiries') || '[]');
      savedInquiries.push({
        refCode,
        timestamp: new Date().toISOString(),
        ...formData,
      });
      localStorage.setItem('vilai_edge_inquiries', JSON.stringify(savedInquiries));

      setSubmissionSuccess(refCode);
      setFormData({
        name: '',
        farmCompany: '',
        email: '',
        phone: '',
        location: '',
        farmSize: '10,000 – 50,000 birds',
        productInterest: 'Feather Vision Basic (₹50,000)',
        enquiryType: 'Request a Demo',
        message: '',
      });
    } catch (err) {
      setSubmissionError('Unable to record your enquiry right now. Please verify your connection or email mythrayee@example.com directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white border-t border-brand-mint relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Guidelines */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-mint border border-brand-leaf/20 text-xs font-semibold text-brand-forest shadow-xs">
              <Mail className="w-3.5 h-3.5 text-brand-leaf" />
              <span>Direct Commercial Enquiry</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-forest">
              Connect with the Vilai Edge Team
            </h2>

            <p className="text-charcoal-700 text-base leading-relaxed">
              Whether you are planning a pilot deployment for a single layer house or standardising autonomous monitoring across an integrator network, our deployment specialists are ready to help.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-pale border border-brand-mint">
                <Building className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-brand-forest uppercase">Vilai Edge Headquarters</div>
                  <div className="text-sm text-charcoal-700">Commercial AgTech Robotics Division</div>
                  <div className="text-xs text-charcoal-500 mt-0.5">Focusing on South Indian Commercial Layer Belts & Pan-India Integrators</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-pale border border-brand-mint">
                <Phone className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-brand-forest uppercase">Direct Consultation Line</div>
                  <div className="text-sm text-charcoal-700 font-mono font-semibold">+91 (Contact Available Upon Farm Request)</div>
                  <div className="text-xs text-charcoal-500 mt-0.5">Mon – Sat • 9:00 AM to 6:00 PM IST</div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 p-4 rounded-xl bg-brand-pale border border-brand-mint">
                <Shield className="w-5 h-5 text-brand-forest shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-brand-forest uppercase">Customer Privacy Commitment</div>
                  <div className="text-xs text-charcoal-600 mt-0.5 leading-relaxed">
                    Your flock population and shed dimensions remain strictly confidential. We never share farmer contact details with third parties.
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-brand-mint/60 border border-brand-leaf/30 text-xs text-brand-dark">
              <strong>Need a site feasibility check?</strong> Note down your aisle width (between cages) and floor surface type in the message field.
            </div>
          </div>

          {/* Right Column: Full Accessible Contact Form */}
          <div className="lg:col-span-7 bg-brand-pale/50 rounded-3xl p-8 sm:p-10 border border-brand-mint shadow-card">
            
            {submissionSuccess ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-brand-mint text-brand-forest mx-auto flex items-center justify-center border-2 border-brand-leaf/40">
                  <CheckCircle2 className="w-10 h-10 text-brand-fresh" />
                </div>
                <h3 className="text-2xl font-bold text-brand-forest">
                  Enquiry Received Successfully!
                </h3>
                <p className="text-sm text-charcoal-700 max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out to Vilai Edge. Your enquiry has been registered with reference code:
                </p>
                <div className="inline-block px-4 py-2 bg-white rounded-xl border border-brand-leaf font-mono font-bold text-brand-forest text-base shadow-xs">
                  Reference: #{submissionSuccess}
                </div>
                <p className="text-xs text-charcoal-500">
                  Our deployment engineer will review your shed configuration and follow up within 1 business day.
                </p>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmissionSuccess(null)}
                    className="px-6 py-2.5 rounded-xl text-xs font-semibold text-brand-forest bg-white border border-brand-leaf hover:bg-brand-pale transition-colors"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                
                {submissionError && (
                  <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submissionError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-1.5">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      aria-required="true"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-charcoal-800 bg-white focus:outline-none focus:ring-1 ${
                        errors.name ? 'border-red-500 focus:ring-red-500' : 'border-brand-mint focus:border-brand-leaf focus:ring-brand-leaf'
                      }`}
                    />
                    {errors.name && <p className="text-[11px] text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  {/* Farm or Company */}
                  <div>
                    <label htmlFor="farmCompany" className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-1.5">
                      Farm or Company Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="farmCompany"
                      type="text"
                      value={formData.farmCompany}
                      onChange={(e) => setFormData({ ...formData, farmCompany: e.target.value })}
                      placeholder="e.g. Sri Balaji Poultry Farm"
                      aria-required="true"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-charcoal-800 bg-white focus:outline-none focus:ring-1 ${
                        errors.farmCompany ? 'border-red-500 focus:ring-red-500' : 'border-brand-mint focus:border-brand-leaf focus:ring-brand-leaf'
                      }`}
                    />
                    {errors.farmCompany && <p className="text-[11px] text-red-600 mt-1">{errors.farmCompany}</p>}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="ramesh@poultry.com"
                      aria-required="true"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-charcoal-800 bg-white focus:outline-none focus:ring-1 ${
                        errors.email ? 'border-red-500 focus:ring-red-500' : 'border-brand-mint focus:border-brand-leaf focus:ring-brand-leaf'
                      }`}
                    />
                    {errors.email && <p className="text-[11px] text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      aria-required="true"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-charcoal-800 bg-white focus:outline-none focus:ring-1 ${
                        errors.phone ? 'border-red-500 focus:ring-red-500' : 'border-brand-mint focus:border-brand-leaf focus:ring-brand-leaf'
                      }`}
                    />
                    {errors.phone && <p className="text-[11px] text-red-600 mt-1">{errors.phone}</p>}
                  </div>

                  {/* Location */}
                  <div>
                    <label htmlFor="location" className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-1.5">
                      Farm Location / Region <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="location"
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Namakkal, Tamil Nadu"
                      aria-required="true"
                      className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-charcoal-800 bg-white focus:outline-none focus:ring-1 ${
                        errors.location ? 'border-red-500 focus:ring-red-500' : 'border-brand-mint focus:border-brand-leaf focus:ring-brand-leaf'
                      }`}
                    />
                    {errors.location && <p className="text-[11px] text-red-600 mt-1">{errors.location}</p>}
                  </div>

                  {/* Farm Size */}
                  <div>
                    <label htmlFor="farmSize" className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-1.5">
                      Farm Capacity / Bird Count
                    </label>
                    <select
                      id="farmSize"
                      value={formData.farmSize}
                      onChange={(e) => setFormData({ ...formData, farmSize: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-brand-mint text-sm text-charcoal-800 bg-white focus:outline-none focus:border-brand-leaf focus:ring-1 focus:ring-brand-leaf"
                    >
                      <option value="Under 10,000 birds">Under 10,000 birds</option>
                      <option value="10,000 – 50,000 birds">10,000 – 50,000 birds</option>
                      <option value="50,000 – 100,000 birds">50,000 – 100,000 birds</option>
                      <option value="Over 100,000 birds">Over 100,000 birds (Enterprise)</option>
                    </select>
                  </div>

                  {/* Product Interest */}
                  <div>
                    <label htmlFor="productInterest" className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-1.5">
                      Product Interest
                    </label>
                    <select
                      id="productInterest"
                      value={formData.productInterest}
                      onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-brand-mint text-sm text-charcoal-800 bg-white focus:outline-none focus:border-brand-leaf focus:ring-1 focus:ring-brand-leaf"
                    >
                      <option value="Feather Vision Basic (₹50,000)">Feather Vision Basic (₹50,000)</option>
                      <option value="Feather Vision Advanced (₹80,000)">Feather Vision Advanced (₹80,000)</option>
                      <option value="Monitoring Subscription (₹2,499 - ₹8,299)">Monitoring Subscription (₹2,499 - ₹8,299)</option>
                      <option value="Multi-Shed Rover Fleet Deployment">Multi-Shed Rover Fleet Deployment</option>
                    </select>
                  </div>

                  {/* Enquiry Type */}
                  <div>
                    <label htmlFor="enquiryType" className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-1.5">
                      Enquiry Purpose
                    </label>
                    <select
                      id="enquiryType"
                      value={formData.enquiryType}
                      onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-brand-mint text-sm text-charcoal-800 bg-white focus:outline-none focus:border-brand-leaf focus:ring-1 focus:ring-brand-leaf"
                    >
                      <option value="Request a Demo">Request a Live On-Farm Demo</option>
                      <option value="Hardware Quote">Request Hardware Quote</option>
                      <option value="Farm Customisation Review">Farm Customisation Review</option>
                      <option value="Integrator Partnership">Poultry Integrator Partnership</option>
                      <option value="Technical Maintenance Inquiry">Technical Maintenance Inquiry</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-bold text-brand-forest uppercase tracking-wider mb-1.5">
                    Your Requirements / Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details about your shed dimensions, cage tiers, aisle width, or specific monitoring objectives..."
                    aria-required="true"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-charcoal-800 bg-white focus:outline-none focus:ring-1 ${
                      errors.message ? 'border-red-500 focus:ring-red-500' : 'border-brand-mint focus:border-brand-leaf focus:ring-brand-leaf'
                    }`}
                  ></textarea>
                  {errors.message && <p className="text-[11px] text-red-600 mt-1">{errors.message}</p>}
                </div>

                {/* Privacy checkbox note */}
                <div className="pt-2 flex items-start gap-2 text-xs text-charcoal-600">
                  <Shield className="w-4 h-4 text-brand-leaf shrink-0 mt-0.5" />
                  <span>
                    By submitting this form, you acknowledge that Vilai Edge will process your contact details solely for responding to this farm deployment request. View our{' '}
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="text-brand-forest font-semibold underline underline-offset-2 hover:text-brand-leaf"
                    >
                      Privacy Information
                    </button>.
                  </span>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-xl font-bold text-sm text-white bg-brand-forest hover:bg-brand-dark transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      <span>Submitting Enquiry...</span>
                    </div>
                  ) : (
                    <>
                      <span>Submit Farm Enquiry</span>
                      <Send className="w-4 h-4 text-brand-lime" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
