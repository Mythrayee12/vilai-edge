import React, { useState, useEffect } from 'react';
import { Send, CheckCircle2, AlertCircle, Shield } from 'lucide-react';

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
    enquiryType: 'Discuss Farm Requirements',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState<string | null>(null);
  const [submissionError, setSubmissionError] = useState<string | null>(null);

  useEffect(() => {
    if (initialConfig) {
      setFormData((prev) => ({
        ...prev,
        farmSize: initialConfig.birdCount || prev.farmSize,
        productInterest: initialConfig.version || prev.productInterest,
        enquiryType: 'Discuss Farm Requirements',
        message: prev.message || (initialConfig.cageTiers
          ? `Inquiry for ${initialConfig.shedCount || 'multiple'} sheds, ${initialConfig.cageTiers}.`
          : prev.message),
      }));
    }
  }, [initialConfig]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Full name is required';
    if (!formData.farmCompany.trim()) newErrors.farmCompany = 'Farm or company name is required';
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Valid business email is required';
    }
    if (!formData.phone.trim() || formData.phone.replace(/[^0-9]/g, '').length < 10) {
      newErrors.phone = 'Valid 10-digit phone number is required';
    }
    if (!formData.location.trim()) newErrors.location = 'Farm location is required';
    if (!formData.message.trim()) newErrors.message = 'Please share your inquiry details';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmissionSuccess(null);
    setSubmissionError(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 800));
      const refCode = `VE-${Date.now().toString().slice(-6)}`;
      
      const stored = JSON.parse(localStorage.getItem('vilai_edge_inquiries') || '[]');
      stored.push({
        refCode,
        timestamp: new Date().toISOString(),
        ...formData,
      });
      localStorage.setItem('vilai_edge_inquiries', JSON.stringify(stored));

      setSubmissionSuccess(refCode);
      setFormData({
        name: '',
        farmCompany: '',
        email: '',
        phone: '',
        location: '',
        farmSize: '10,000 – 50,000 birds',
        productInterest: 'Feather Vision Basic (₹50,000)',
        enquiryType: 'Discuss Farm Requirements',
        message: '',
      });
    } catch {
      setSubmissionError('Unable to record enquiry. Please contact us directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-agrid-warm/30 border-t border-agrid-border/80 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Direct Outreach Context */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-[11px] font-sans uppercase tracking-widest text-agrid-leaf font-semibold">
                08 / Direct Contact
              </span>
              <span className="h-px w-12 bg-agrid-border"></span>
              <span className="text-[11px] font-sans text-agrid-secondary">
                Commercial Inquiry
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl font-normal text-agrid-forest leading-[1.12]">
              Connect with Team Vilai Edge.
            </h2>

            <p className="font-sans text-sm sm:text-base text-agrid-secondary leading-relaxed">
              We discuss shed dimensions, cage heights, and aisle configurations directly with poultry farm owners and integrators.
            </p>

            <div className="pt-4 border-t border-agrid-border/60 space-y-4 text-xs font-sans text-agrid-secondary">
              <div>
                <strong className="text-agrid-text block font-medium">Commercial Poultry Belts</strong>
                <span>South India layer belts & Pan-India poultry integrators.</span>
              </div>
              <div>
                <strong className="text-agrid-text block font-medium">Response Schedule</strong>
                <span>Direct review by deployment engineers within 1–2 business days.</span>
              </div>
            </div>

            <div className="p-4 rounded-xl border border-agrid-border bg-white text-xs font-sans text-agrid-secondary flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-agrid-leaf shrink-0 mt-0.5" />
              <span>
                Your farm layout data and bird population figures remain strictly confidential.
              </span>
            </div>
          </div>

          {/* Right Column: Clean Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-agrid-border p-8 sm:p-10 shadow-subtle">
            
            {submissionSuccess ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full border border-agrid-border bg-agrid-warm text-agrid-forest mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-agrid-leaf" />
                </div>
                <h3 className="font-serif text-2xl text-agrid-forest">
                  Enquiry Registered
                </h3>
                <p className="text-xs font-sans text-agrid-secondary max-w-sm mx-auto">
                  Your deployment inquiry has been saved. Your reference number is:
                </p>
                <div className="inline-block px-4 py-1.5 rounded border border-agrid-border font-mono text-sm text-agrid-forest font-semibold">
                  #{submissionSuccess}
                </div>
                <div className="pt-4">
                  <button
                    onClick={() => setSubmissionSuccess(null)}
                    className="px-5 py-2 rounded-full text-xs font-sans text-agrid-forest bg-agrid-warm border border-agrid-border hover:bg-agrid-sage/50"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5 font-sans">
                
                {submissionError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{submissionError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs">
                  <div>
                    <label className="block uppercase tracking-wider text-agrid-text font-semibold mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Ramesh Kumar"
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-agrid-text focus:outline-none ${
                        errors.name ? 'border-red-500' : 'border-agrid-border focus:border-agrid-leaf'
                      }`}
                    />
                    {errors.name && <p className="text-[10px] text-red-600 mt-1">{errors.name}</p>}
                  </div>

                  <div>
                    <label className="block uppercase tracking-wider text-agrid-text font-semibold mb-1.5">
                      Farm or Company Name *
                    </label>
                    <input
                      type="text"
                      value={formData.farmCompany}
                      onChange={(e) => setFormData({ ...formData, farmCompany: e.target.value })}
                      placeholder="e.g. Sri Balaji Poultry"
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-agrid-text focus:outline-none ${
                        errors.farmCompany ? 'border-red-500' : 'border-agrid-border focus:border-agrid-leaf'
                      }`}
                    />
                    {errors.farmCompany && <p className="text-[10px] text-red-600 mt-1">{errors.farmCompany}</p>}
                  </div>

                  <div>
                    <label className="block uppercase tracking-wider text-agrid-text font-semibold mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@poultryfarm.in"
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-agrid-text focus:outline-none ${
                        errors.email ? 'border-red-500' : 'border-agrid-border focus:border-agrid-leaf'
                      }`}
                    />
                    {errors.email && <p className="text-[10px] text-red-600 mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label className="block uppercase tracking-wider text-agrid-text font-semibold mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-agrid-text focus:outline-none ${
                        errors.phone ? 'border-red-500' : 'border-agrid-border focus:border-agrid-leaf'
                      }`}
                    />
                    {errors.phone && <p className="text-[10px] text-red-600 mt-1">{errors.phone}</p>}
                  </div>

                  <div>
                    <label className="block uppercase tracking-wider text-agrid-text font-semibold mb-1.5">
                      Farm Location / Region *
                    </label>
                    <input
                      type="text"
                      value={formData.location}
                      onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                      placeholder="e.g. Namakkal, Tamil Nadu"
                      className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-agrid-text focus:outline-none ${
                        errors.location ? 'border-red-500' : 'border-agrid-border focus:border-agrid-leaf'
                      }`}
                    />
                    {errors.location && <p className="text-[10px] text-red-600 mt-1">{errors.location}</p>}
                  </div>

                  <div>
                    <label className="block uppercase tracking-wider text-agrid-text font-semibold mb-1.5">
                      Configuration Preference
                    </label>
                    <select
                      value={formData.productInterest}
                      onChange={(e) => setFormData({ ...formData, productInterest: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-agrid-border bg-white text-agrid-text focus:outline-none focus:border-agrid-leaf"
                    >
                      <option value="Feather Vision Basic (₹50,000)">Feather Vision Basic (₹50,000)</option>
                      <option value="Feather Vision Advanced (₹80,000)">Feather Vision Advanced (₹80,000)</option>
                      <option value="Multi-Rover Commercial Fleet">Multi-Rover Commercial Fleet</option>
                    </select>
                  </div>
                </div>

                <div className="text-xs">
                  <label className="block uppercase tracking-wider text-agrid-text font-semibold mb-1.5">
                    Your Farm Details & Inquiries *
                  </label>
                  <textarea
                    rows={3}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Provide details about your cage battery rows, aisle dimensions, or specific monitoring objectives..."
                    className={`w-full px-3.5 py-2.5 rounded-xl border bg-white text-agrid-text focus:outline-none ${
                      errors.message ? 'border-red-500' : 'border-agrid-border focus:border-agrid-leaf'
                    }`}
                  ></textarea>
                  {errors.message && <p className="text-[10px] text-red-600 mt-1">{errors.message}</p>}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="text-[11px] text-agrid-secondary hover:text-agrid-forest underline underline-offset-2"
                  >
                    Privacy Information
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 rounded-full text-xs font-sans font-medium text-white bg-agrid-forest hover:bg-agrid-deep transition-all flex items-center gap-2 shadow-subtle disabled:opacity-50"
                  >
                    <span>{isSubmitting ? 'Recording...' : 'Send Farm Inquiry'}</span>
                    <Send className="w-3.5 h-3.5 text-agrid-sage" />
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
};
