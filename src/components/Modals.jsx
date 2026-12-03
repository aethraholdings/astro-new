import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  Play,
  QrCode,
  Loader2,
  ShieldCheck,
  RefreshCw,
  ArrowLeft,
} from 'lucide-react';
import { CONSULTATION_SERVICES, STORE_ITEMS } from '../data/siteData';

const ALL_OFFERINGS = [
  ...CONSULTATION_SERVICES.map((s) => ({
    id: s.id,
    title: s.title,
    price: s.price,
    needsBirthDetails: s.needsBirthDetails,
  })),
  ...STORE_ITEMS.map((item) => ({
    id: item.id,
    title: item.name,
    price: item.price,
    needsBirthDetails: false,
  })),
];

function resolveOffering(label) {
  const lower = (label || '').toLowerCase();
  const found = ALL_OFFERINGS.find(
    (o) =>
      lower.includes(o.title.toLowerCase()) ||
      o.title.toLowerCase().includes(lower)
  );
  return found || { title: label || '1-Year Kundli Analysis', price: 399, needsBirthDetails: true };
}

export function BookingModal({ open, initialService, onClose }) {
  const [step, setStep] = useState('details'); // 'details' | 'qr' | 'verified'
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [mode, setMode] = useState('Video Call (Online)');
  const [service, setService] = useState(initialService || '1-Year Kundli Analysis');
  const [dob, setDob] = useState('');
  const [tob, setTob] = useState('');
  const [pob, setPob] = useState('');
  const [loadingQr, setLoadingQr] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [qrSession, setQrSession] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [paymentReceipt, setPaymentReceipt] = useState(null);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  useEffect(() => {
    if (!open || step !== 'qr' || !qrSession?.closeBy) return;
    const tick = () => {
      const remaining = Math.max(0, qrSession.closeBy - Math.floor(Date.now() / 1000));
      setSecondsLeft(remaining);
    };
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [open, step, qrSession]);

  useEffect(() => {
    if (!open || step !== 'qr' || !qrSession?.qrId) return;

    const pollStatus = async () => {
      try {
        const res = await fetch(
          `/api/check-payment?qrId=${encodeURIComponent(qrSession.qrId)}`
        );
        if (!res.ok) return;
        const data = await res.json();
        if (data.paid) {
          setPaymentReceipt({
            paymentId: data.paymentId || 'Verified via UPI',
            amountInr: data.amountReceivedInr || qrSession.amountInr,
          });
          setStep('verified');
        }
      } catch {
        // Ignore transient network errors while polling
      }
    };

    const interval = setInterval(pollStatus, 3000);
    return () => clearInterval(interval);
  }, [open, step, qrSession]);

  if (!open) return null;

  const currentOffering = resolveOffering(service);
  const amountInr = currentOffering.price;

  const handleClose = () => {
    setStep('details');
    setErrorMsg('');
    setQrSession(null);
    setPaymentReceipt(null);
    onClose();
  };

  const generateDynamicQr = async (e) => {
    if (e) e.preventDefault();
    setLoadingQr(true);
    setErrorMsg('');

    try {
      const res = await fetch('/api/create-qr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amountInr,
          service,
          name,
          phone,
          mode,
          dob,
          tob,
          pob,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Could not generate UPI QR code');
      }

      setQrSession(data);
      setStep('qr');
    } catch (err) {
      setErrorMsg(err.message || 'Failed to initialize QR payment');
    } finally {
      setLoadingQr(false);
    }
  };

  const handleSimulateDemoPayment = async () => {
    if (!qrSession?.qrId) return;
    const res = await fetch(
      `/api/check-payment?qrId=${encodeURIComponent(qrSession.qrId)}&simulate=1`
    );
    const data = await res.json();
    if (data.paid) {
      setPaymentReceipt({
        paymentId: data.paymentId,
        amountInr: qrSession.amountInr,
      });
      setStep('verified');
    }
  };

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-md rounded-2xl bg-[#fbf4e7] border border-[#d6b384] p-6 text-[#2c1112] shadow-2xl my-auto">
        <button
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 text-[#6d3e34] hover:text-[#2c1112]"
        >
          <X className="w-5 h-5" />
        </button>

        {/* STEP 1: DETAILS */}
        {step === 'details' && (
          <form onSubmit={generateDynamicQr} className="space-y-3">
            <h3 className="font-serif text-2xl font-bold text-[#350d13]">
              Book a Consultation
            </h3>
            <p className="text-xs text-[#6b4d42]">
              In-Person (Howrah) or Online (Across India) with Swathi.
            </p>

            <div>
              <label className="block text-xs font-semibold mb-1">Select Offering</label>
              <select
                value={service}
                onChange={(e) => setService(e.target.value)}
                className="w-full rounded-lg border border-[#d6b384] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#5b0d1d]"
              >
                {!ALL_OFFERINGS.some((o) => o.title === service) && (
                  <option value={service}>{service}</option>
                )}
                {ALL_OFFERINGS.map((o) => (
                  <option key={o.id} value={o.title}>
                    {o.title} — ₹{o.price}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-lg border border-[#d6b384] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#5b0d1d]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">WhatsApp / Phone</label>
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="w-full rounded-lg border border-[#d6b384] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#5b0d1d]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">Consultation Mode</label>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value)}
                className="w-full rounded-lg border border-[#d6b384] bg-white px-3 py-2 text-sm focus:outline-none focus:border-[#5b0d1d]"
              >
                <option>Video Call (Online)</option>
                <option>Phone Call (All India)</option>
                <option>In-Person (Howrah)</option>
              </select>
            </div>

            {currentOffering.needsBirthDetails && (
              <div className="rounded-xl bg-[#f3e6cf]/70 border border-[#dfc398] p-3 space-y-2">
                <p className="text-[11px] font-semibold text-[#5b0d1d]">
                  Birth Details (Optional — can also share on WhatsApp)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10.5px] font-medium mb-0.5">Date of Birth</label>
                    <input
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="w-full rounded-lg border border-[#d6b384] bg-white px-2.5 py-1.5 text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10.5px] font-medium mb-0.5">Time of Birth</label>
                    <input
                      type="time"
                      value={tob}
                      onChange={(e) => setTob(e.target.value)}
                      className="w-full rounded-lg border border-[#d6b384] bg-white px-2.5 py-1.5 text-xs focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10.5px] font-medium mb-0.5">Place of Birth (City, State)</label>
                  <input
                    type="text"
                    value={pob}
                    onChange={(e) => setPob(e.target.value)}
                    placeholder="e.g., Howrah, West Bengal"
                    className="w-full rounded-lg border border-[#d6b384] bg-white px-2.5 py-1.5 text-xs focus:outline-none"
                  />
                </div>
              </div>
            )}

            {errorMsg && (
              <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              disabled={loadingQr}
              className="btn-maroon w-full rounded-full py-2.5 text-sm font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loadingQr ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Generating UPI QR...</span>
                </>
              ) : (
                <>
                  <QrCode className="w-4 h-4" />
                  <span>Generate UPI QR &amp; Pay ₹{amountInr} →</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* STEP 2: SCAN UPI QR & AUTO-VERIFY */}
        {step === 'qr' && qrSession && (
          <div className="space-y-3.5 text-center">
            <button
              type="button"
              onClick={() => setStep('details')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#6d3e34] hover:text-[#2c1112] float-left"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Edit Details
            </button>
            <div className="clear-both" />

            <div>
              <span className="inline-block rounded-full bg-[#5b0d1d] px-3 py-0.5 text-[11px] font-semibold text-gold-100">
                Amount Locked: ₹{qrSession.amountInr}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#350d13] mt-1">
                Scan with Any UPI App
              </h3>
              <p className="text-[11.5px] text-[#6b4d42]">
                Google Pay · PhonePe · Paytm · BHIM · Any Bank UPI
              </p>
            </div>

            <div className="mx-auto w-56 h-56 rounded-2xl bg-white p-3 border-2 border-[#d6b384] shadow-inner flex items-center justify-center">
              <img
                src={qrSession.imageUrl}
                alt="UPI Payment QR Code"
                className="w-full h-full object-contain"
              />
            </div>

            {secondsLeft > 0 ? (
              <div className="rounded-xl bg-[#f3e6cf] border border-[#dfc398] px-3.5 py-2.5 space-y-1">
                <div className="flex items-center justify-center gap-2 text-xs font-semibold text-[#3d0a15]">
                  <Loader2 className="w-4 h-4 animate-spin text-[#5b0d1d]" />
                  <span>Waiting for payment · Auto-verifying...</span>
                </div>
                <p className="text-[11px] text-[#6b4d42]">
                  Do not close this window. Expires in{' '}
                  <span className="font-mono font-bold">
                    {mins}:{secs}
                  </span>
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-red-700">QR Code Expired</p>
                <button
                  type="button"
                  onClick={() => generateDynamicQr()}
                  className="btn-maroon rounded-full px-5 py-2 text-xs font-semibold inline-flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" /> Regenerate New QR
                </button>
              </div>
            )}

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#5b3b31]">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              <span>Instant automatic confirmation upon UPI payment</span>
            </div>

            {qrSession.demo && (
              <div className="pt-1 border-t border-[#e2ccb0]">
                <p className="text-[10.5px] text-[#7a4b3a] mb-1.5">
                  Demo Mode active (connect <code>UPI_GATEWAY_URL</code> in Vercel for live UPI)
                </p>
                <button
                  type="button"
                  onClick={handleSimulateDemoPayment}
                  className="rounded-full border border-[#5b0d1d] px-4 py-1 text-xs font-semibold text-[#5b0d1d] hover:bg-[#5b0d1d] hover:text-white transition-colors"
                >
                  Simulate Successful UPI Payment
                </button>
              </div>
            )}
          </div>
        )}

        {/* STEP 3: VERIFIED */}
        {step === 'verified' && (
          <div className="py-5 text-center space-y-3">
            <CheckCircle2 className="w-14 h-14 text-emerald-700 mx-auto" />
            <span className="inline-block rounded-full bg-emerald-100 text-emerald-900 px-3 py-0.5 text-[11px] font-bold">
              Payment Auto-Verified
            </span>
            <h3 className="font-serif text-2xl font-bold text-[#350d13]">
              Booking Confirmed!
            </h3>
            <p className="text-xs text-[#5b3b31] leading-relaxed">
              Thank you, <span className="font-semibold">{name}</span>. We received{' '}
              <span className="font-semibold">₹{paymentReceipt?.amountInr}</span> for{' '}
              <span className="font-semibold">{service}</span> ({mode}). Swathi&apos;s team will message you on{' '}
              <span className="font-semibold">{phone}</span> shortly.
            </p>
            {paymentReceipt?.paymentId && (
              <div className="rounded-lg bg-white/80 border border-[#dfc398] px-3 py-2 text-[11px] font-mono text-[#4e2a23]">
                Transaction ID: {paymentReceipt.paymentId}
              </div>
            )}
            <button
              onClick={handleClose}
              className="btn-maroon rounded-full px-7 py-2.5 text-sm font-semibold mt-2"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function VideoModal({ open, onClose, onBook }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#1f050b] border border-gold-300/40 p-6 text-gold-100 shadow-2xl space-y-4">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gold-200/75 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>
        <h3 className="font-serif text-2xl text-gold-200">Introduction to ASTROSWATHI</h3>
        <div className="aspect-video rounded-xl bg-black/60 border border-gold-400/25 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <div className="h-14 w-14 rounded-full btn-gold flex items-center justify-center">
            <Play className="w-6 h-6 ml-0.5" />
          </div>
          <p className="text-xs text-[#e5d2b5]">
            Embed your YouTube or Vimeo introduction video URL inside <code>src/components/Modals.jsx</code>.
          </p>
        </div>
        <button
          onClick={() => {
            onClose();
            onBook('1-Year Kundli Analysis');
          }}
          className="btn-gold w-full rounded-full py-2.5 text-sm font-semibold"
        >
          Book Your Consultation →
        </button>
      </div>
    </div>
  );
}

export function BlogModal({ post, onClose, onBook }) {
  if (!post) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="relative w-full max-w-lg rounded-2xl bg-[#fbf4e7] border border-[#d6b384] p-6 text-[#2c1112] shadow-2xl space-y-4 my-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#6d3e34] hover:text-[#2c1112]"
        >
          <X className="w-5 h-5" />
        </button>
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-48 object-cover rounded-xl"
        />
        <div className="space-y-2">
          <span className="text-[11px] font-sans font-semibold uppercase tracking-wider text-[#8f5d32]">
            {post.category || 'Knowledge Centre'}
          </span>
          <h3 className="font-serif text-2xl font-bold text-[#350d13]">{post.title}</h3>
          {(post.content || [post.excerpt]).map((para, idx) => (
            <p key={idx} className="text-sm leading-relaxed text-[#4e2a23]">
              {para}
            </p>
          ))}
        </div>
        <button
          onClick={() => {
            onClose();
            onBook('1-Year Kundli Analysis');
          }}
          className="btn-maroon w-full rounded-full py-2.5 text-sm font-semibold"
        >
          Ask Swathi About This →
        </button>
      </div>
    </div>
  );
}
