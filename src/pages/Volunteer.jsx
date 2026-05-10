import { motion } from "framer-motion";
import { Heart, Users, Globe, BookOpen, Target } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { FloatingParticles, staggerContainer, staggerItem, GlowCard } from "@/components/AnimationEffects";
import { useState } from "react";
import { toast } from "sonner";
import heroBg from "@/assets/hero-bg.jpg";
import causeEducation from "@/assets/cause-education.jpg";
import causeHealth from "@/assets/cause-health.jpg";
import galleryWomen from "@/assets/gallery-women.jpg";
import galleryCommunity from "@/assets/gallery-community.jpg";
import galleryEnvironment from "@/assets/gallery-environment.jpg";

const benefits = [
  { icon: <Heart className="h-6 w-6" />, title: "Make a Real Impact", desc: "Make a real impact in people's lives.", gradient: "from-rose-400 to-pink-600" },
  { icon: <Globe className="h-6 w-6" />, title: "Gain Field Experience", desc: "Gain meaningful field experience.", gradient: "from-amber-400 to-orange-500" },
  { icon: <BookOpen className="h-6 w-6" />, title: "Develop New Skills", desc: "Develop new skills and leadership qualities.", gradient: "from-cyan-400 to-blue-600" },
  { icon: <Users className="h-6 w-6" />, title: "Join Our Team", desc: "Be part of a passionate and purpose-driven team.", gradient: "from-emerald-400 to-teal-600" },
];

const inputCls = "w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 transition-all text-sm";
const labelCls = "block text-xs font-semibold text-muted-foreground mb-1.5 ml-1";
const secHeadCls = "text-sm font-bold text-foreground border-b border-border pb-2 uppercase tracking-tighter flex items-center gap-2";

const SectionTitle = ({ num, title }) => (
  <h3 className={secHeadCls}>
    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-amber-400 text-amber-950 text-[10px] font-black shrink-0">{num}</span>
    {title}
  </h3>
);

const INTEREST_OPTIONS = [
  "Education Support", "Child Welfare", "Women Empowerment", "Community Development",
  "Environmental Activities", "Event Management", "Fundraising",
  "Social Media / Promotion", "Administrative Support", "Other",
];

const SKILL_OPTIONS = [
  "Teaching", "Communication", "Leadership", "Graphic Design",
  "Content Writing", "Event Coordination", "Technical Support", "Other",
];

const DAY_OPTIONS = ["Weekdays", "Weekends", "Flexible"];

const defaultForm = {
  // Section 1
  full_name: "", dob: "", gender: "", mobile: "", email: "", address: "", city: "", state: "", pin_code: "",
  // Section 2
  qualification: "", occupation: "", institution: "",
  // Section 3
  interests: [],
  // Section 4
  volunteering_mode: "", available_days: [], hours_per_week: "",
  // Section 5
  skills: [], previous_experience: "",
  // Section 6
  emergency_name: "", relationship: "", emergency_contact: "",
  // Section 7
  declaration: false,
};

const Volunteer = () => {
  const [data, setData] = useState(defaultForm);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === "checkbox") {
      if (name === "declaration") {
        setData({ ...data, declaration: checked });
      } else if (name === "interests") {
        setData({ ...data, interests: checked ? [...data.interests, value] : data.interests.filter(i => i !== value) });
      } else if (name === "available_days") {
        setData({ ...data, available_days: checked ? [...data.available_days, value] : data.available_days.filter(d => d !== value) });
      } else if (name === "skills") {
        setData({ ...data, skills: checked ? [...data.skills, value] : data.skills.filter(s => s !== value) });
      }
    } else {
      setData({ ...data, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!data.declaration) {
      toast.error("Please agree to the declaration to proceed.");
      return;
    }
    if (data.interests.length === 0) {
      toast.error("Please select at least one area of interest.");
      return;
    }
    if (data.available_days.length === 0) {
      toast.error("Please select your available days.");
      return;
    }

    setIsSubmitting(true);
    try {
      const scriptURL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;
      const formData = new URLSearchParams();
      formData.append("sheetName", "Volunteer");
      formData.append("timestamp", new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }));

      // Flatten arrays to comma-separated strings
      const payload = {
        ...data,
        interests: data.interests.join(", "),
        available_days: data.available_days.join(", "),
        skills: data.skills.join(", "),
      };
      Object.keys(payload).forEach(key => formData.append(key, payload[key]));

      await fetch(scriptURL, { method: "POST", body: formData, mode: "no-cors" });

      toast.success("Thank you for registering as a volunteer with Lumina Trust. We will get in touch with you soon!");
      setData(defaultForm);
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("Failed to submit. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="overflow-hidden">
      {/* ── HERO ── */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 grid grid-cols-4 md:grid-cols-6 gap-1 opacity-40">
          {[galleryCommunity, causeEducation, galleryWomen, causeHealth, heroBg, galleryEnvironment,
            galleryWomen, heroBg, galleryCommunity, causeEducation, galleryEnvironment, causeHealth,
            causeHealth, galleryWomen, heroBg, galleryCommunity, causeEducation, galleryEnvironment,
            galleryEnvironment, galleryCommunity, causeHealth, galleryWomen, heroBg, causeEducation
          ].map((img, i) => (
            <div key={i} className="aspect-square overflow-hidden">
              <img src={img} alt="" className="w-full h-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-hero" />
        <FloatingParticles />
        <div className="w-full px-6 md:px-10 text-center relative z-10 py-44 md:py-52">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <span className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 text-emerald-300 font-bold text-xs uppercase tracking-[0.2em] mb-6">Join Us</span>
            <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl text-white mt-4 leading-[1.1]">
              Volunteer With Us – <span className="text-amber-400">Be the Change</span>
            </h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="text-white/60 mt-6 max-w-2xl mx-auto text-lg italic">
              "Volunteering with Lumina Trust has been a life-changing experience. I was able to contribute while learning and growing personally."
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section className="py-28 bg-warm">
        <div className="w-full px-6 md:px-10 max-w-6xl mx-auto">
          <SectionHeading subtitle="Why Volunteer" title="Benefits of Joining Us" />
          <motion.div variants={staggerContainer} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <motion.div key={i} variants={staggerItem}>
                <GlowCard>
                  <motion.div whileHover={{ y: -8 }} className="bg-card rounded-2xl p-7 shadow-ngo text-center h-full hover:shadow-card-hover transition-all duration-500">
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br ${b.gradient} text-white mb-5 shadow-lg`}>{b.icon}</div>
                    <h4 className="font-heading text-xl text-foreground mb-2">{b.title}</h4>
                    <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
                  </motion.div>
                </GlowCard>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── OPPORTUNITIES & WHO CAN APPLY ── */}
      <section className="py-28">
        <div className="w-full px-6 md:px-10 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-heading text-3xl text-foreground mb-6">Volunteer Opportunities</h2>
              <ul className="space-y-4">
                {[
                  { title: "Education Support", desc: "Teach and mentor students" },
                  { title: "Skill Training", desc: "Assist in training programs" },
                  { title: "Community Outreach", desc: "Participate in awareness campaigns" },
                  { title: "Event Support", desc: "Help organize workshops and events" },
                  { title: "Digital & Admin Support", desc: "Content creation, data entry, social media" }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4 p-4 bg-card rounded-xl border border-border shadow-sm hover:shadow-md transition-all">
                    <div className="w-10 h-10 rounded-full bg-amber-400/20 flex items-center justify-center shrink-0">
                      <Target className="h-5 w-5 text-amber-500" />
                    </div>
                    <div>
                      <h4 className="font-heading text-lg text-foreground">{item.title}</h4>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="font-heading text-3xl text-foreground mb-6">Who Can Apply?</h2>
              <div className="bg-gradient-to-br from-amber-400/10 to-orange-500/10 p-8 rounded-2xl border border-amber-400/20 h-full flex flex-col justify-center">
                <ul className="space-y-6">
                  {[
                    { icon: <Users className="h-6 w-6 text-amber-950" />, text: "Students, professionals, and community members" },
                    { icon: <Heart className="h-6 w-6 text-amber-950" />, text: "Individuals passionate about social change" },
                    { icon: <BookOpen className="h-6 w-6 text-amber-950" />, text: "No prior experience required (training will be provided)" },
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-amber-400 flex items-center justify-center shadow-lg shrink-0">{item.icon}</div>
                      <span className="text-foreground font-medium text-lg">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── REGISTRATION FORM ── */}
      <section className="py-28 bg-warm">
        <div className="w-full px-6 md:px-10 max-w-4xl mx-auto">
          <SectionHeading subtitle="Registration" title="Volunteer Registration Form" description="Thank you for your interest in volunteering with Lumina Trust. Please fill out this form with accurate details. Our team will contact you shortly." />

          <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="space-y-8 bg-card p-5 md:p-10 rounded-2xl shadow-ngo border-t-4 border-amber-400 mt-12">

            {/* ── S1: Personal Information ── */}
            <div className="space-y-4">
              <SectionTitle num="1" title="Personal Information" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className={labelCls}>Full Name *</label>
                  <input type="text" name="full_name" value={data.full_name} onChange={handleChange} required placeholder="Enter your full name" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Date of Birth *</label>
                  <input type="date" name="dob" value={data.dob} onChange={handleChange} required className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Gender *</label>
                  <select name="gender" value={data.gender} onChange={handleChange} required className={inputCls}>
                    <option value="">Select Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                    <option>Prefer not to say</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Mobile Number *</label>
                  <input type="tel" name="mobile" value={data.mobile} onChange={handleChange} required placeholder="+91 00000 00000" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Email Address *</label>
                  <input type="email" name="email" value={data.email} onChange={handleChange} required placeholder="your@email.com" className={inputCls} />
                </div>
                <div className="md:col-span-2">
                  <label className={labelCls}>Residential Address *</label>
                  <textarea name="address" value={data.address} onChange={handleChange} required rows={2} placeholder="Enter your full address" className={`${inputCls} resize-none`} />
                </div>
                <div>
                  <label className={labelCls}>City *</label>
                  <input type="text" name="city" value={data.city} onChange={handleChange} required placeholder="City" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>State *</label>
                  <input type="text" name="state" value={data.state} onChange={handleChange} required placeholder="State" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>PIN Code *</label>
                  <input type="text" name="pin_code" value={data.pin_code} onChange={handleChange} required placeholder="6-digit PIN" maxLength={6} className={inputCls} />
                </div>
              </div>
            </div>

            {/* ── S2: Educational / Professional ── */}
            <div className="space-y-4">
              <SectionTitle num="2" title="Educational / Professional Details" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Highest Qualification *</label>
                  <select name="qualification" value={data.qualification} onChange={handleChange} required className={inputCls}>
                    <option value="">Select Qualification</option>
                    <option>School</option>
                    <option>Diploma</option>
                    <option>Undergraduate</option>
                    <option>Postgraduate</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Occupation / Profession *</label>
                  <input type="text" name="occupation" value={data.occupation} onChange={handleChange} required placeholder="E.g., Student, Engineer" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Institution / Company Name <span className="font-normal">(Optional)</span></label>
                  <input type="text" name="institution" value={data.institution} onChange={handleChange} placeholder="Optional" className={inputCls} />
                </div>
              </div>
            </div>

            {/* ── S3: Volunteer Interests ── */}
            <div className="space-y-4">
              <SectionTitle num="3" title="Volunteer Interests" />
              <div>
                <label className={labelCls}>Area(s) of Interest * <span className="font-normal">(Select all that apply)</span></label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 bg-muted/30 p-4 rounded-xl border border-border">
                  {INTEREST_OPTIONS.map(opt => (
                    <label key={opt} className="flex items-center gap-2.5 cursor-pointer text-sm text-foreground p-2 rounded-lg hover:bg-muted/50 transition-colors">
                      <input type="checkbox" name="interests" value={opt} checked={data.interests.includes(opt)} onChange={handleChange} className="w-4 h-4 accent-amber-500 shrink-0" />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* ── S4: Availability ── */}
            <div className="space-y-4">
              <SectionTitle num="4" title="Availability" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Preferred Volunteering Mode *</label>
                  <select name="volunteering_mode" value={data.volunteering_mode} onChange={handleChange} required className={inputCls}>
                    <option value="">Select Mode</option>
                    <option>Online</option>
                    <option>Offline</option>
                    <option>Both</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Available Hours per Week *</label>
                  <select name="hours_per_week" value={data.hours_per_week} onChange={handleChange} required className={inputCls}>
                    <option value="">Select Hours</option>
                    <option>2–4 Hours</option>
                    <option>5–8 Hours</option>
                    <option>8+ Hours</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Available Days * <span className="font-normal">(Select all that apply)</span></label>
                  <div className="flex flex-col gap-2 mt-1">
                    {DAY_OPTIONS.map(day => (
                      <label key={day} className="flex items-center gap-2.5 cursor-pointer text-sm text-foreground">
                        <input type="checkbox" name="available_days" value={day} checked={data.available_days.includes(day)} onChange={handleChange} className="w-4 h-4 accent-amber-500" />
                        {day}
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ── S5: Skills & Experience ── */}
            <div className="space-y-4">
              <SectionTitle num="5" title="Skills & Experience" />
              <div>
                <label className={labelCls}>Relevant Skills <span className="font-normal">(Optional – Select all that apply)</span></label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2 bg-muted/30 p-4 rounded-xl border border-border">
                  {SKILL_OPTIONS.map(opt => (
                    <label key={opt} className="flex items-center gap-2.5 cursor-pointer text-sm text-foreground p-2 rounded-lg hover:bg-muted/50 transition-colors">
                      <input type="checkbox" name="skills" value={opt} checked={data.skills.includes(opt)} onChange={handleChange} className="w-4 h-4 accent-amber-500 shrink-0" />
                      {opt}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className={labelCls}>Previous Volunteer Experience <span className="font-normal">(Optional)</span></label>
                <textarea name="previous_experience" value={data.previous_experience} onChange={handleChange} rows={3} placeholder="Describe any previous volunteering or relevant experience..." className={`${inputCls} resize-none`} />
              </div>
            </div>

            {/* ── S6: Emergency Contact ── */}
            <div className="space-y-4">
              <SectionTitle num="6" title="Emergency Contact Details" />
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className={labelCls}>Emergency Contact Name *</label>
                  <input type="text" name="emergency_name" value={data.emergency_name} onChange={handleChange} required placeholder="Contact person name" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Relationship *</label>
                  <input type="text" name="relationship" value={data.relationship} onChange={handleChange} required placeholder="E.g., Parent, Sibling" className={inputCls} />
                </div>
                <div>
                  <label className={labelCls}>Contact Number *</label>
                  <input type="tel" name="emergency_contact" value={data.emergency_contact} onChange={handleChange} required placeholder="+91 00000 00000" className={inputCls} />
                </div>
              </div>
            </div>

            {/* ── S7: Declaration ── */}
            <div className="space-y-3">
              <SectionTitle num="7" title="Declaration" />
              <div className="bg-muted/30 p-4 rounded-2xl border border-border">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" name="declaration" checked={data.declaration} onChange={handleChange} className="mt-0.5 w-4 h-4 accent-amber-500 shrink-0" />
                  <span className="text-sm text-foreground leading-relaxed">
                    I confirm that the information provided is true and I agree to follow Lumina Trust guidelines.
                  </span>
                </label>
              </div>
            </div>

            {/* Submit */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`w-full bg-gradient-to-r from-amber-400 to-amber-500 text-amber-950 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center gap-2 ${isSubmitting ? "opacity-70 cursor-not-allowed" : "hover:shadow-gold"}`}
            >
              {isSubmitting ? "Submitting..." : <><Heart className="h-5 w-5 fill-amber-950" /> Register as Volunteer</>}
            </motion.button>
          </motion.form>
        </div>
      </section>
    </div>
  );
};

export default Volunteer;
