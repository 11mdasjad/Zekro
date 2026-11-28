"use client";
import {useEffect, useState, type FormEvent} from 'react';
import {systems, site} from '@/lib/content';
import {buildWhatsAppEnquiryUrl} from '@/lib/whatsapp';

export default function EnquiryForm() {
  const [category, setCategory] = useState('');
  const [projectType, setProjectType] = useState('');
  const [note, setNote] = useState('');
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    setCategory(q.get('product') || '');
    setProjectType(q.get('type') || '');
    setNote(q.get('message') || '');
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    const form = new FormData(event.currentTarget);
    if (String(form.get('website') || '').trim()) return;
    window.location.assign(buildWhatsAppEnquiryUrl(site.whatsapp, form));
  }
  return <form onSubmit={submit} className="enquiry-form"><h2>Tell us about your project.</h2><p className="muted">Share a few details. Let’s explore the possibilities.</p><div className="form-grid"><label>Your name *<input name="name" autoComplete="name" required maxLength={120} placeholder="Full name"/></label><label>Company name<input name="company" autoComplete="organization" maxLength={160} placeholder="Company / practice"/></label><label>Phone number *<input name="phone" type="tel" autoComplete="tel" required pattern="[+0-9() .-]{7,25}" maxLength={25} placeholder="+91"/></label><label>Email address *<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@company.com"/></label><label>Project location *<input name="location" required maxLength={200} placeholder="City / region"/></label><label>Product category *<select name="category" required value={category} onChange={e=>setCategory(e.target.value)}><option value="">Select a system</option>{category&&!systems.some(s=>s.title===category)&&<option value={category}>{category}</option>}{systems.map(s=><option key={s.slug}>{s.title}</option>)}<option>Factory & Factory Outlet</option><option>Help me choose</option></select></label><label className="full">Project type *<select name="projectType" required value={projectType} onChange={e=>setProjectType(e.target.value)}><option value="">Select project type</option>{['Residential','Commercial','Corporate','Hospitality','Industrial','Architectural Facades','Factory visit','Technical specification','Other'].map(t=><option key={t}>{t}</option>)}</select></label><label className="full">Your message *<textarea name="message" rows={4} minLength={10} maxLength={5000} required value={note} onChange={e=>setNote(e.target.value)} placeholder="Tell us about your space, requirements and timeline."/></label><label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label><label className="consent full"><input type="checkbox" name="consent" required/> <span>I agree to ZEKRO using these details to respond to my enquiry. <a href="/privacy">Privacy policy</a>.</span></label></div><button className="button dark" type="submit">Continue on WhatsApp <img src="/images/whatsapp.svg" width={22} height={22} alt="" aria-hidden="true" style={{filter:'brightness(0) invert(1)'}}/></button><p className="small muted">WhatsApp will open with your project details filled in. Review the message and tap Send to share it with ZEKRO.</p></form>}
