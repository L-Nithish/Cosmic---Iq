import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, ShieldCheck, Mail, Phone, MapPin } from 'lucide-react';
import PageTransition from '../components/PageTransition';

type FormType = 'demo' | 'sales' | 'partner' | 'support';

export default function Contact() {
  const [formType, setFormType] = useState<FormType>('demo');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    size: '100-500',
    interest: 'all',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <PageTransition>
      <section style={{ backgroundColor: 'var(--bg-canvas)', paddingTop: '6rem', paddingBottom: '8rem' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1.2fr 1fr',
              gap: '6rem',
              alignItems: 'flex-start',
            }}
            className="contact-layout"
          >
            {/* Form Section (Left) */}
            <div>
              <span className="label">Connect with Us</span>
              <h1 className="headline-lg" style={{ marginBottom: '1.5rem' }}>
                Initiate a <em>consultation</em>
              </h1>
              <p className="body-lg" style={{ marginBottom: '3rem' }}>
                Schedule a platform demonstration, discuss enterprise integrations, or consult with a workforce intelligence architect.
              </p>

              {/* Form Category Selectors */}
              <div
                style={{
                  display: 'flex',
                  gap: '0.5rem',
                  marginBottom: '2.5rem',
                  borderBottom: '1px solid var(--border-light)',
                  paddingBottom: '1rem',
                  flexWrap: 'wrap',
                }}
              >
                {(['demo', 'sales', 'partner', 'support'] as FormType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => {
                      setFormType(type);
                      setIsSubmitted(false);
                    }}
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '4px',
                      fontSize: '0.875rem',
                      fontWeight: 550,
                      border: 'none',
                      backgroundColor: formType === type ? 'var(--primary-light)' : 'transparent',
                      color: formType === type ? 'var(--primary)' : 'var(--text-muted)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease',
                    }}
                  >
                    {type === 'demo' ? 'Request Demo' : type === 'sales' ? 'Contact Sales' : type === 'partner' ? 'Partnerships' : 'Support'}
                  </button>
                ))}
              </div>

              {/* Form Body */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '3rem',
                  boxShadow: 'var(--shadow-md)',
                  position: 'relative',
                  minHeight: '400px',
                }}
                className="contact-form-card"
              >
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.form
                      key="contact-form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
                    >
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="contact-form-row">
                        <div>
                          <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', display: 'block', marginBottom: '0.5rem' }}>Full Name</label>
                          <input
                            required
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            placeholder="John Doe"
                            style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: '6px', outline: 'none', fontSize: '0.9rem' }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', display: 'block', marginBottom: '0.5rem' }}>Work Email</label>
                          <input
                            required
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            placeholder="john@company.com"
                            style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: '6px', outline: 'none', fontSize: '0.9rem' }}
                          />
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }} className="contact-form-row">
                        <div>
                          <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', display: 'block', marginBottom: '0.5rem' }}>Company / Organization</label>
                          <input
                            required
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            placeholder="Enterprise Inc."
                            style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: '6px', outline: 'none', fontSize: '0.9rem' }}
                          />
                        </div>
                        <div>
                          <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', display: 'block', marginBottom: '0.5rem' }}>Organization Size</label>
                          <select
                            name="size"
                            value={formData.size}
                            onChange={handleInputChange}
                            style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: '6px', outline: 'none', fontSize: '0.9rem', backgroundColor: '#ffffff' }}
                          >
                            <option value="1-99">1 - 99 employees</option>
                            <option value="100-500">100 - 500 employees</option>
                            <option value="500-2000">500 - 2,000 employees</option>
                            <option value="2000+">2,000+ employees</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', display: 'block', marginBottom: '0.5rem' }}>Area of Primary Interest</label>
                        <select
                          name="interest"
                          value={formData.interest}
                          onChange={handleInputChange}
                          style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: '6px', outline: 'none', fontSize: '0.9rem', backgroundColor: '#ffffff' }}
                        >
                          <option value="all">Complete Platform (Cosmic OS)</option>
                          <option value="assess">Assessment Engine Capabilities</option>
                          <option value="analytics">Analytics & Metric Correlations</option>
                          <option value="predict">Predictive Attrition Modeling</option>
                        </select>
                      </div>

                      <div>
                        <label style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-main)', display: 'block', marginBottom: '0.5rem' }}>Message / Inquiries</label>
                        <textarea
                          rows={4}
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          placeholder="Tell us about your workforce needs..."
                          style={{ width: '100%', padding: '0.75rem 1rem', border: '1px solid var(--border)', borderRadius: '6px', outline: 'none', fontSize: '0.9rem', resize: 'vertical' }}
                        />
                      </div>

                      <button
                        type="submit"
                        className="btn btn-primary"
                        style={{ padding: '1rem', marginTop: '1rem', width: '100%', justifyContent: 'center' }}
                      >
                        {formType === 'demo' ? 'Submit Demo Request' : 'Send Message'}
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success-form"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        bottom: 0,
                        padding: '3rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'center',
                        alignItems: 'center',
                        textAlign: 'center',
                        gap: '1.25rem',
                      }}
                    >
                      <div
                        style={{
                          width: '56px',
                          height: '56px',
                          borderRadius: '50%',
                          backgroundColor: 'var(--primary-light)',
                          color: 'var(--primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          marginBottom: '0.5rem',
                        }}
                      >
                        <ShieldCheck size={28} />
                      </div>

                      <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '1.75rem', fontWeight: 500, color: 'var(--text-main)' }}>
                        Inquiry Received
                      </h3>
                      
                      <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', maxWidth: '360px', lineHeight: '1.5' }}>
                        Thank you for reaching out, {formData.name}. A workforce intelligence architect will contact you at {formData.email} within 2 business hours.
                      </p>

                      <button
                        type="button"
                        onClick={() => setIsSubmitted(false)}
                        className="btn btn-secondary"
                        style={{ padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                      >
                        Reset Form
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Support Information Panels (Right) */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem', paddingLeft: '2rem' }} className="contact-details-col">
              {/* Process Card */}
              <div
                style={{
                  borderLeft: '2px solid var(--primary)',
                  paddingLeft: '1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.75rem',
                }}
              >
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem' }}>
                  <Calendar size={16} />
                  <span>The Process</span>
                </div>
                <h4 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-main)' }}>What happens next?</h4>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  1. Discovery call: We discuss your current HR stack (15 mins). <br />
                  2. Architecture mapping: We draft a custom signal-matching blueprint. <br />
                  3. Executive demonstration: We load sample metrics on your custom console.
                </p>
              </div>

              {/* Office Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', borderTop: '1px solid var(--border-light)', paddingTop: '2.5rem' }}>
                <h4 style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-muted)' }}>
                  Enterprise Support Contacts
                </h4>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Mail size={20} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '0.15rem' }} />
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Sales & Demos</span>
                    <span style={{ fontSize: '0.95rem', fontWeight: 550, color: 'var(--text-main)' }}>intelligence@cosmic-iq.com</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <Phone size={20} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '0.15rem' }} />
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Primary Toll-Free</span>
                    <span style={{ fontSize: '0.95rem', fontWeight: 550, color: 'var(--text-main)' }}>+1 (800) 555-0199</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                  <MapPin size={20} style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '0.15rem' }} />
                  <div>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Executive Offices</span>
                    <span style={{ fontSize: '0.95rem', fontWeight: 550, color: 'var(--text-main)' }}>100 Pine Street, Suite 2400, San Francisco, CA</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <style>{`
        @media (max-width: 900px) {
          .contact-layout {
            grid-template-columns: 1fr !important;
            gap: 4rem !important;
          }
          .contact-details-col {
            padding-left: 0 !important;
          }
        }
        @media (max-width: 600px) {
          .contact-form-row {
            grid-template-columns: 1fr !important;
            gap: 1.5rem !important;
          }
          .contact-form-card {
            padding: 2rem !important;
          }
        }
      `}</style>
    </PageTransition>
  );
}
