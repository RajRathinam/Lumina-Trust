import { motion, AnimatePresence } from "framer-motion";
import { X, Bike } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const inputCls = "w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all text-sm";
const selectCls = inputCls;
const labelCls = "block text-xs font-semibold text-muted-foreground mb-1.5 ml-1";
const sectionHeadCls = "text-sm font-bold text-foreground border-b border-border pb-2 uppercase tracking-tighter flex items-center gap-2";

const SectionTitle = ({ num, title }) => (
  <h3 className={sectionHeadCls}>
    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-400 text-amber-950 text-[10px] font-black shrink-0">{num}</span>
    {title}
  </h3>
);

const defaultForm = {
  // Section 1
  full_name: "", gender: "", dob: "", age: "", phone: "", email: "", address: "",
  // Section 2
  own_bicycle: "", cycling_experience: "", distance_category: "",
  emergency_contact_name: "", emergency_contact_number: "",
  // Section 3
  medical_conditions: "", physically_fit: "",
  // Section 4
  consent_risk: false, consent_liability: false, consent_safety: false,
  // Section 5
  heard_from: "", why_participate: "",
};

const EventRegistrationModal = ({ isOpen, onClose }) => {
  const [data, setData] = useState(defaultForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setData({ ...data, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Consent validation
    if (!data.consent_risk || !data.consent_liability || !data.consent_safety) {
      toast.error("Please agree to all consent declarations to proceed.");
      return;
    }

    setIsSubmitting(true);
    try {
      const scriptURL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
      const formData = new URLSearchParams();
      formData.append("sheetName", "Event_Registration");
      formData.append("timestamp", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }));
      Object.keys(data).forEach((key) => formData.append(key, data[key]));

      await fetch(scriptURL, { method: "POST", body: formData, mode: "no-cors" });

      toast.success("Thank you for registering! Let's ride together for a greener tomorrow!");
      onClose();
      setData(defaultForm);
    } catch (err) {
      console.error(err);
      toast.error("Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] grid place-items-center p-3 md:p-10 overflow-y-auto"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-4xl bg-card rounded-2xl shadow-2xl z-[101] border border-border p-4 md:p-10 my-auto"
          >
            <button onClick={onClose} className="absolute right-6 top-6 p-2 rounded-full hover:bg-muted transition-colors">
              <X className="h-5 w-5" />
            </button>

            {/* Header */}
            <div className="mb-8 pr-10">
              <div className="inline-flex items-center gap-2 bg-amber-400/10 text-amber-600 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-3">
                <Bike className="h-3.5 w-3.5" /> Pedal for Planet
              </div>
              <h2 className="font-heading text-2xl md:text-3xl text-foreground mt-1">Participant Registration Form</h2>
              <p className="text-muted-foreground mt-2 text-sm leading-relaxed max-w-2xl">
                Join our community cycling event to raise awareness for climate change and promote sustainable living. Register now and be part of the movement for a greener future!
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">

              {/* ── SECTION 1: Personal Details ── */}
              <div className="space-y-4">
                <SectionTitle num="1" title="Personal Details" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className={labelCls}>Full Name *</label>
                    <input type="text" name="full_name" value={data.full_name} onChange={handleChange} required placeholder="Enter your full name" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Gender *</label>
                    <select name="gender" value={data.gender} onChange={handleChange} required className={selectCls}>
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Prefer not to say">Prefer not to say</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Date of Birth *</label>
                    <input type="date" name="dob" value={data.dob} onChange={handleChange} required className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Age *</label>
                    <input type="number" name="age" value={data.age} onChange={handleChange} required min="5" max="100" placeholder="Your age" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Contact Number *</label>
                    <input type="tel" name="phone" value={data.phone} onChange={handleChange} required placeholder="+91 00000 00000" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Email Address *</label>
                    <input type="email" name="email" value={data.email} onChange={handleChange} required placeholder="your@email.com" className={inputCls} />
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelCls}>Address *</label>
                    <textarea name="address" value={data.address} onChange={handleChange} required rows={2} placeholder="Enter your full address" className={`${inputCls} resize-none`} />
                  </div>
                </div>
              </div>

              {/* ── SECTION 2: Event Participation ── */}
              <div className="space-y-4">
                <SectionTitle num="2" title="Event Participation Details" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className={labelCls}>Are you bringing your own bicycle? *</label>
                    <select name="own_bicycle" value={data.own_bicycle} onChange={handleChange} required className={selectCls}>
                      <option value="">Select Option</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Cycling Experience Level *</label>
                    <select name="cycling_experience" value={data.cycling_experience} onChange={handleChange} required className={selectCls}>
                      <option value="">Select Level</option>
                      <option value="Beginner">Beginner</option>
                      <option value="Intermediate">Intermediate</option>
                      <option value="Advanced">Advanced</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Preferred Distance Category *</label>
                    <select name="distance_category" value={data.distance_category} onChange={handleChange} required className={selectCls}>
                      <option value="">Select Distance</option>
                      <option value="5 KM">5 KM</option>
                      <option value="10 KM">10 KM</option>
                      <option value="20 KM">20 KM</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelCls}>Emergency Contact Name *</label>
                    <input type="text" name="emergency_contact_name" value={data.emergency_contact_name} onChange={handleChange} required placeholder="Contact person name" className={inputCls} />
                  </div>
                  <div>
                    <label className={labelCls}>Emergency Contact Number *</label>
                    <input type="tel" name="emergency_contact_number" value={data.emergency_contact_number} onChange={handleChange} required placeholder="+91 00000 00000" className={inputCls} />
                  </div>
                </div>
              </div>

              {/* ── SECTION 3: Health & Safety ── */}
              <div className="space-y-4">
                <SectionTitle num="3" title="Health & Safety" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2">
                    <label className={labelCls}>Do you have any medical conditions we should be aware of? <span className="text-muted-foreground font-normal">(Optional)</span></label>
                    <textarea name="medical_conditions" value={data.medical_conditions} onChange={handleChange} rows={2} placeholder="Describe any relevant medical conditions..." className={`${inputCls} resize-none`} />
                  </div>
                  <div>
                    <label className={labelCls}>Are you physically fit to participate in this cycling event? *</label>
                    <select name="physically_fit" value={data.physically_fit} onChange={handleChange} required className={selectCls}>
                      <option value="">Select Option</option>
                      <option value="Yes">Yes</option>
                      <option value="No">No</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* ── SECTION 4: Consent & Agreement ── */}
              <div className="space-y-3">
                <SectionTitle num="4" title="Consent & Agreement" />
                <div className="bg-muted/30 rounded-2xl border border-border p-4 space-y-3">
                  {[
                    { name: "consent_risk", checked: data.consent_risk, label: "I agree to participate in the \"Pedal for Planet\" event at my own risk." },
                    { name: "consent_liability", checked: data.consent_liability, label: "I understand that the organizers are not responsible for any injuries or damages." },
                    { name: "consent_safety", checked: data.consent_safety, label: "I agree to follow all safety guidelines during the event." },
                  ].map((item) => (
                    <div key={item.name} className="flex items-start gap-3 bg-card p-3 rounded-xl border border-border">
                      <input
                        type="checkbox"
                        id={item.name}
                        name={item.name}
                        checked={item.checked}
                        onChange={handleChange}
                        className="mt-0.5 w-4 h-4 accent-amber-500 shrink-0 cursor-pointer"
                      />
                      <label htmlFor={item.name} className="text-xs text-foreground leading-relaxed cursor-pointer">{item.label}</label>
                    </div>
                  ))}
                </div>
              </div>

              {/* ── SECTION 5: Awareness & Engagement ── */}
              <div className="space-y-4">
                <SectionTitle num="5" title="Awareness & Engagement" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelCls}>How did you hear about this event?</label>
                    <select name="heard_from" value={data.heard_from} onChange={handleChange} className={selectCls}>
                      <option value="">Select Option</option>
                      <option value="Social Media">Social Media</option>
                      <option value="Friends/Family">Friends/Family</option>
                      <option value="College/Organization">College/Organization</option>
                      <option value="Posters/Flyers">Posters/Flyers</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label className={labelCls}>Why do you want to participate?</label>
                    <textarea name="why_participate" value={data.why_participate} onChange={handleChange} rows={3} placeholder="Share your motivation for joining this event..." className={`${inputCls} resize-none`} />
                  </div>
                </div>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
                className={`w-full bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 py-4 rounded-2xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${isSubmitting ? "opacity-70 cursor-not-allowed" : "shadow-lg shadow-amber-400/20 hover:shadow-amber-400/40"}`}
              >
                {isSubmitting ? "Submitting Registration..." : <><Bike className="h-4 w-4" /> Submit Registration</>}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EventRegistrationModal;
