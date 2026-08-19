import React, { useState } from 'react';
import { Heart, Sparkles, Send, CheckCircle, ShieldCheck, HelpCircle, Building2 } from 'lucide-react';

export const AboutUs: React.FC = () => {
  const [committeeName, setCommitteeName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [theme, setTheme] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!committeeName || !phone) return;
    setSubmitted(true);
  };

  return (
    <div className="section-wrapper" style={{ paddingTop: '2.5rem' }}>
      <div className="app-container">
        {/* Story Banner */}
        <div
          style={{
            background: 'linear-gradient(135deg, #4A0E17 0%, #2A060C 100%)',
            border: '2px solid var(--color-gold)',
            borderRadius: 'var(--radius-xl)',
            padding: '3rem 1.5rem',
            color: '#FFF',
            textAlign: 'center',
            marginBottom: '3.5rem',
            boxShadow: 'var(--shadow-lg)'
          }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#FFE082', fontWeight: '700', marginBottom: '0.75rem' }}>
            <Sparkles size={18} color="#FFE082" />
            <span>বাঙালির শ্রেষ্ঠ উৎসবের ডিজিটাল দলিল</span>
          </div>

          <h1 className="font-bengali-title" style={{ fontSize: '2.6rem', color: '#FFF', marginBottom: '1rem' }}>
            আমাদের কথা ও পুজো পরিক্রমা ২০২৬ এর ভাবনা
          </h1>

          <p style={{ color: '#F4E29F', fontSize: '1.2rem', maxWidth: '780px', margin: '0 auto 1.5rem', lineHeight: '1.7' }}>
            “শারদীয়ার রঙে, প্যান্ডেলের টানে — এক ছাতার তলায় বাংলার সমস্ত ঐতিহ্য, সৃষ্টিশীলতা ও গণভোটের মহোৎসব।”
          </p>
        </div>

        {/* Narrative Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '2rem',
            marginBottom: '3.5rem'
          }}
        >
          <div
            style={{
              background: '#FFF',
              border: '1.5px solid var(--color-cream-border)',
              borderRadius: 'var(--radius-xl)',
              padding: '2.5rem 2rem',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <h2 className="font-bengali-title" style={{ fontSize: '1.8rem', color: 'var(--color-burgundy)', marginBottom: '1rem' }}>
              🌺 উৎসবের আলোয় নতুন দিগন্ত
            </h2>
            <p style={{ fontSize: '1.05rem', color: 'var(--color-text-primary)', lineHeight: '1.8', marginBottom: '1.25rem', textAlign: 'justify' }}>
              বাঙালির শারদোৎসব কেবল একটি ধর্মীয় আচার নয়, এটি বিশ্বের সর্ববৃহৎ উন্মুক্ত শিল্প প্রদর্শনী (UNESCO Intangible Cultural Heritage)। প্রতি বছর কলকাতা ও সংলগ্ন অঞ্চলের হাজার হাজার শিল্পী, কারিগর, মৃৎশিল্পী ও পূজা উদ্যোক্তারা নিজেদের কল্পনার সেরা রূপ মণ্ডপ ও প্রতিমায় ফুটিয়ে তোলেন।
            </p>
            <p style={{ fontSize: '1.05rem', color: 'var(--color-text-primary)', lineHeight: '1.8', textAlign: 'justify' }}>
              <strong>পুজো পরিক্রমা ২০২৬</strong> তৈরি করা হয়েছে যাতে দূর-দূরান্ত থেকে আসা দর্শনার্থী ও বিশ্বজুড়ে ছড়িয়ে থাকা প্রবাসী বাঙালিরা এক ক্লিকেই প্রতিটি প্যান্ডেলের ভাবনা, ইতিহাস, ছবি, যাওয়ার রুট এবং ভিড়ের খবর জানতে পারেন। পাশাপাশি, নিরপেক্ষ গণভোটের মাধ্যমে জনতার পছন্দের সেরা পুজোকে সম্মানিত করাই আমাদের মূল উদ্দেশ্য।
            </p>
          </div>
        </div>

        {/* 3 Value Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem',
            marginBottom: '4rem'
          }}
        >
          <div style={{ background: '#FFF', border: '1px solid var(--color-cream-border)', borderRadius: 'var(--radius-lg)', padding: '1.75rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🗳️</div>
            <h3 className="font-bengali-title" style={{ fontSize: '1.3rem', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}>
              স্বচ্ছ ও নিরপেক্ষ ভোট
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
              প্রতিটি ব্যবহারকারী প্রতিটি পুজোয় কেবল একটিমাত্র ভোট দিতে পারেন। কোনো বট বা ভুয়ো ভোট প্রবেশ করতে পারে না।
            </p>
          </div>

          <div style={{ background: '#FFF', border: '1px solid var(--color-cream-border)', borderRadius: 'var(--radius-lg)', padding: '1.75rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>📍</div>
            <h3 className="font-bengali-title" style={{ fontSize: '1.3rem', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}>
              লাইভ লোকেশন ও রুট
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
              নিকটবর্তী মেট্রো, ট্রাফিক পরিস্থিতি এবং গুগল ম্যাপস ডিরেকশনের সাহায্যে নিখুঁত পুজো পরিক্রমা সম্পন্ন করুন।
            </p>
          </div>

          <div style={{ background: '#FFF', border: '1px solid var(--color-cream-border)', borderRadius: 'var(--radius-lg)', padding: '1.75rem', textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>🎨</div>
            <h3 className="font-bengali-title" style={{ fontSize: '1.3rem', color: 'var(--color-burgundy)', marginBottom: '0.5rem' }}>
              শিল্প ও সংস্কৃতির সম্মান
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>
              থিম ও সাবেকি — উভয় ঘরানার সৃষ্টিশীল ভাবমূর্তিকে আলোকপাত করে ভবিষ্যৎ প্রজন্মের জন্য সংরক্ষণ করা।
            </p>
          </div>
        </div>

        {/* Puja Committee Registration Onboarding Form */}
        <div
          style={{
            background: '#FFF',
            border: '2px solid var(--color-gold)',
            borderRadius: 'var(--radius-xl)',
            padding: '2.5rem 1.5rem',
            boxShadow: 'var(--shadow-md)',
            maxWidth: '780px',
            margin: '0 auto'
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-crimson)', fontWeight: '700', fontSize: '0.9rem', marginBottom: '0.35rem' }}>
              <Building2 size={18} />
              <span>পুজো কমিটি নিবন্ধন ২০২৬</span>
            </div>
            <h2 className="font-bengali-title" style={{ fontSize: '1.8rem', color: 'var(--color-burgundy)' }}>
              আপনার ক্লাবের পুজো তালিকাভুক্ত করুন
            </h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
              আপনার পুজো মণ্ডপের বিবরণ ও ছবি পুজো পরিক্রমা প্ল্যাটফর্মে যুক্ত করতে নিচের ফর্মটি পূরণ করুন
            </p>
          </div>

          {submitted ? (
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <CheckCircle size={54} color="#2E7D32" style={{ margin: '0 auto 1rem' }} />
              <h3 className="font-bengali-title" style={{ fontSize: '1.5rem', color: '#2E7D32', marginBottom: '0.5rem' }}>
                ধন্যবাদ! আপনার আবেদনটি সফলভাবে গৃহীত হয়েছে
              </h3>
              <p style={{ color: 'var(--color-text-secondary)' }}>
                আমাদের পরিক্রমা প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করে প্যান্ডেলের বিশদ বিবরণ ও ছবি লাইভ করে দেবেন।
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.25rem' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                    পুজো কমিটি / ক্লাবের নাম *
                  </label>
                  <input
                    type="text"
                    required
                    value={committeeName}
                    onChange={(e) => setCommitteeName(e.target.value)}
                    placeholder="যেমন: সন্তোষপুর ত্রিকোণ পার্ক সর্বজনীন"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1.5px solid var(--color-cream-border)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-bengali-ui)',
                      outline: 'none'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                      যোগাযোগকারীর নাম *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactPerson}
                      onChange={(e) => setContactPerson(e.target.value)}
                      placeholder="আপনার পূর্ণ নাম"
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1.5px solid var(--color-cream-border)',
                        fontSize: '1rem',
                        fontFamily: 'var(--font-bengali-ui)',
                        outline: 'none'
                      }}
                    />
                  </div>

                  <div>
                    <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                      ফোন নম্বর / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius-md)',
                        border: '1.5px solid var(--color-cream-border)',
                        fontSize: '1rem',
                        outline: 'none'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '0.95rem', fontWeight: '700', color: 'var(--color-burgundy)', marginBottom: '0.35rem' }}>
                    ২০২৬ এর থিম বা বিশেষ ভাবনা (যদি নির্ধারিত হয়ে থাকে)
                  </label>
                  <input
                    type="text"
                    value={theme}
                    onChange={(e) => setTheme(e.target.value)}
                    placeholder="থিম ও প্রধান আকর্ষণসমূহ"
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-md)',
                      border: '1.5px solid var(--color-cream-border)',
                      fontSize: '1rem',
                      fontFamily: 'var(--font-bengali-ui)',
                      outline: 'none'
                    }}
                  />
                </div>

                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                  <button
                    type="submit"
                    className="btn-hero-primary"
                    style={{
                      display: 'inline-flex',
                      padding: '0.85rem 2.5rem',
                      fontSize: '1.1rem'
                    }}
                  >
                    <Send size={18} />
                    <span>আবেদন জমা দিন</span>
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
