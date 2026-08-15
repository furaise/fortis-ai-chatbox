"use client";
import { useMemo, useState } from "react";

type View = "chat" | "dashboard";
type Step = "welcome" | "symptom" | "details" | "results" | "booked";
const doctors = [
  { name: "Dr. Mira Shah", role: "General Medicine", time: "Today, 4:30 PM", tag: "Earliest" },
  { name: "Dr. Arjun Rao", role: "Internal Medicine", time: "Tomorrow, 9:15 AM", tag: "Video" },
];

export default function Home() {
  const [view, setView] = useState<View>("chat");
  const [step, setStep] = useState<Step>("welcome");
  const [symptom, setSymptom] = useState("");
  const [duration, setDuration] = useState("2–3 days");
  const [severity, setSeverity] = useState(4);
  const [emergency, setEmergency] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState(0);
  const symptomLabel = symptom || "fever and a sore throat";
  const redFlag = useMemo(() => /chest pain|can.?t breathe|difficulty breathing|unconscious|severe bleeding/i.test(symptom), [symptom]);
  const resetChat = () => { setStep("welcome"); setSymptom(""); setEmergency(false); setSeverity(4); };
  const submitSymptom = () => { if (!symptom.trim()) return; redFlag ? setEmergency(true) : setStep("details"); };

  return <main>
    <header className="topbar">
      <button className="brand" onClick={() => setView("chat")} aria-label="CarePath home"><span className="brandMark">+</span><span>CarePath <small>Health assistant</small></span></button>
      <nav className="viewSwitch" aria-label="Choose application view"><button className={view === "chat" ? "active" : ""} onClick={() => setView("chat")}>Patient care</button><button className={view === "dashboard" ? "active" : ""} onClick={() => setView("dashboard")}>Clinic dashboard</button></nav>
      <div className="secure"><span>●</span> Secure & private</div>
    </header>
    {view === "chat" ? <section className="chatShell">
      <aside className="careRail">
        <div><p className="eyebrow">YOUR CARE JOURNEY</p><h1>Good afternoon,<br />Ananya.</h1><p className="intro">Tell me what’s going on. I’ll help you find the right next step.</p></div>
        <ol className="journey">
          <li className="done"><b>1</b><span>Tell us what you need<small>Conversation started</small></span></li>
          <li className={step !== "welcome" ? "done" : ""}><b>2</b><span>Check symptoms<small>Safety comes first</small></span></li>
          <li className={["results", "booked"].includes(step) ? "done" : ""}><b>3</b><span>Find the right care<small>Matched to your needs</small></span></li>
          <li className={step === "booked" ? "done" : ""}><b>4</b><span>Confirm your visit<small>We’ll send a reminder</small></span></li>
        </ol>
        <div className="trustCard"><span>♡</span><p><b>Your safety is our priority</b><br />CarePath can guide you, but does not provide a diagnosis.</p></div>
      </aside>
      <section className="conversation" aria-live="polite">
        <div className="conversationHead"><div className="avatar">CP<span>●</span></div><div><b>CarePath Assistant</b><small>Online now</small></div>{step !== "welcome" && <button className="quiet" onClick={resetChat}>Start over</button>}</div>
        <div className="messages">
          <div className="message bot">Hi Ananya — I’m here to help you find care and manage appointments. What can I help with today?</div>
          {step === "welcome" && <div className="actionArea"><p className="prompt">Choose an option or describe what you need.</p><div className="quickGrid">
            <button onClick={() => setStep("symptom")}><span>✦</span><b>I have symptoms</b><small>Help me find the right care</small></button>
            <button onClick={() => setStep("results")}><span>▣</span><b>Book an appointment</b><small>Browse doctors and times</small></button>
            <button onClick={() => setStep("results")}><span>↻</span><b>Manage a booking</b><small>Reschedule or cancel</small></button>
            <button onClick={() => setStep("symptom")}><span>?</span><b>Ask a hospital question</b><small>Services, hours, directions</small></button>
          </div></div>}
          {step === "symptom" && <><div className="message user">I have symptoms</div><div className="message bot">I’m sorry you’re not feeling well. In your own words, what symptoms are you experiencing?</div><form className="composer" onSubmit={e => { e.preventDefault(); submitSymptom(); }}><label htmlFor="symptom">Describe your symptoms</label><textarea id="symptom" value={symptom} onChange={e => setSymptom(e.target.value)} placeholder="For example: I’ve had a fever and sore throat since yesterday…" autoFocus /><div><span>Try “chest pain” to preview emergency routing</span><button type="submit" disabled={!symptom.trim()}>Continue →</button></div></form></>}
          {emergency && <div className="emergency" role="alert"><div className="emergencyIcon">!</div><div><p className="eyebrow">URGENT SAFETY CHECK</p><h2>Please get emergency help now</h2><p>Chest pain or difficulty breathing can be serious. Call your local emergency number or go to the nearest emergency department. Do not wait for an online appointment.</p><div className="emergencyActions"><a href="tel:112">Call 112 now</a><button onClick={() => { setEmergency(false); setStep("details"); }}>I’m already receiving help</button></div></div></div>}
          {step === "details" && !emergency && <><div className="message user">{symptomLabel}</div><div className="message bot">Thank you. I don’t see an immediate red flag in what you shared. A few details will help me route you safely.</div><div className="detailCard"><label>How long has this been going on?<select value={duration} onChange={e => setDuration(e.target.value)}><option>Today</option><option>2–3 days</option><option>4–7 days</option><option>More than a week</option></select></label><label>How uncomfortable is it? <b>{severity}/10</b><input aria-label="Symptom severity" type="range" min="1" max="10" value={severity} onChange={e => setSeverity(Number(e.target.value))} /></label><button className="primary" onClick={() => setStep("results")}>Find the right care →</button></div></>}
          {step === "results" && <><div className="message bot"><b>General Medicine looks like the best next step.</b><br />Based on “{symptomLabel}”, a clinician can assess you and advise on treatment. If symptoms suddenly worsen, seek urgent care.</div><div className="matchCard"><div className="matchHead"><div><p className="eyebrow">RECOMMENDED CARE</p><h2>Choose a clinician</h2></div><span>✓ Safety checked</span></div>{doctors.map((doctor, index) => <button key={doctor.name} className={`doctor ${selectedDoctor === index ? "selected" : ""}`} onClick={() => setSelectedDoctor(index)}><span className="doctorAvatar">{doctor.name.split(" ").slice(1).map(n => n[0]).join("")}</span><span><b>{doctor.name}</b><small>{doctor.role} · 12 yrs experience</small></span><span className="time"><small>{doctor.tag}</small><b>{doctor.time}</b></span></button>)}<button className="primary full" onClick={() => setStep("booked")}>Confirm {doctors[selectedDoctor].time} →</button></div></>}
          {step === "booked" && <div className="confirmation"><span className="confirmIcon">✓</span><p className="eyebrow">APPOINTMENT CONFIRMED</p><h2>You’re all set, Ananya.</h2><p>{doctors[selectedDoctor].name} · {doctors[selectedDoctor].role}<br /><b>{doctors[selectedDoctor].time}</b></p><div className="confirmMeta"><span>▣ In-clinic visit</span><span>⌁ Confirmation sent by WhatsApp & SMS</span></div><button className="secondary" onClick={resetChat}>Done</button></div>}
        </div><footer className="chatFooter">Encrypted conversation · Demo experience only · Not for medical emergencies</footer>
      </section>
    </section> : <Dashboard onPatientView={() => setView("chat")} />}
  </main>;
}

function Dashboard({ onPatientView }: { onPatientView: () => void }) {
  return <section className="dashboard"><div className="dashIntro"><div><p className="eyebrow">CLINIC OPERATIONS · TODAY</p><h1>Care at a glance</h1><p>See who needs attention and how the care journey is performing.</p></div><button className="primary" onClick={onPatientView}>Open patient view</button></div>
    <div className="metrics"><article><span>◷</span><p>Waiting now</p><b>8</b><small>Avg. 4m 12s</small></article><article><span>⚑</span><p>Safety escalations</p><b>2</b><small className="alertText">Needs review</small></article><article><span>▣</span><p>Appointments booked</p><b>24</b><small>↑ 18% this week</small></article><article><span>♡</span><p>Patient satisfaction</p><b>4.8</b><small>From 91 responses</small></article></div>
    <div className="dashGrid"><article className="panel"><div className="panelHead"><div><p className="eyebrow">LIVE CARE QUEUE</p><h2>Patients needing attention</h2></div><button>View all</button></div><Queue initials="RK" name="Rohan K." detail="Chest discomfort · 2 min ago" risk="Urgent" tone="coral" /><Queue initials="SM" name="Sana M." detail="High fever · 5 min ago" risk="Review" tone="gold" /><Queue initials="AP" name="Arun P." detail="Appointment query · 7 min ago" risk="Routine" tone="teal" /></article>
    <article className="panel"><p className="eyebrow">TODAY’S JOURNEY</p><h2>From conversation to care</h2><div className="funnel"><div><b>142</b><span>Conversations</span></div><i>→</i><div><b>96</b><span>Care matches</span></div><i>→</i><div><b>24</b><span>Bookings</span></div></div><div className="progress"><span style={{width:"68%"}} /><small>68% matched to appropriate care</small></div></article></div>
    <p className="demoNote">Demo dashboard · Representative data only · No live patient or hospital systems connected</p></section>;
}
function Queue({initials,name,detail,risk,tone}:{initials:string;name:string;detail:string;risk:string;tone:string}){return <div className="queueRow"><span className={`patientAvatar ${tone}`}>{initials}</span><div><b>{name}</b><small>{detail}</small></div><span className={`risk ${risk.toLowerCase()}`}>{risk}</span><button>{risk === "Urgent" ? "Review" : "Open"} →</button></div>}
