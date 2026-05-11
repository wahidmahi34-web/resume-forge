import { useState, useCallback, useRef } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,600&family=Jost:wght@300;400;500;600&family=DM+Mono:wght@400;500&display=swap');`;

const CSS = `
${FONTS}
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --linen:#F5F1EA;
  --khaki:#D7C9B8;
  --camel:#B2967D;
  --cocoa:#7D5A44;
  --espresso:#4A342A;
  --linen-dark:#EDE8DF;
  --linen-mid:#E8E2D9;
  --khaki-light:#E8DED2;
  --text:#2C1F17;
  --text-mid:#5C4033;
  --text-soft:#8C7060;
  --text-muted:#AE9A8A;
  --border:rgba(178,150,125,0.2);
  --border2:rgba(178,150,125,0.4);
  --shadow:rgba(74,52,42,0.12);
  --font-display:'Cormorant Garamond',Georgia,serif;
  --font-body:'Jost',system-ui,sans-serif;
  --font-mono:'DM Mono',monospace;
}
body{font-family:var(--font-body);background:var(--linen);color:var(--text);-webkit-font-smoothing:antialiased}
::-webkit-scrollbar{width:4px}
::-webkit-scrollbar-track{background:var(--linen-dark)}
::-webkit-scrollbar-thumb{background:var(--khaki);border-radius:2px}
::-webkit-scrollbar-thumb:hover{background:var(--camel)}
input,textarea,select{font-family:var(--font-body)}

@keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes spin{to{transform:rotate(360deg)}}

/* Inputs */
.rf-input{width:100%;background:white;border:1.5px solid var(--border2);border-radius:8px;padding:9px 13px;color:var(--text);font-size:13px;font-family:var(--font-body);font-weight:400;transition:border-color .2s,box-shadow .2s;outline:none}
.rf-input::placeholder{color:var(--text-muted)}
.rf-input:focus{border-color:var(--camel);box-shadow:0 0 0 3px rgba(178,150,125,0.18)}
.rf-input:hover:not(:focus){border-color:var(--camel)}
.rf-select{width:100%;background:white;border:1.5px solid var(--border2);border-radius:8px;padding:9px 34px 9px 13px;color:var(--text);font-size:13px;font-family:var(--font-body);outline:none;cursor:pointer;transition:border-color .2s;appearance:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%238C7060' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 13px center}
.rf-select:focus{border-color:var(--camel);box-shadow:0 0 0 3px rgba(178,150,125,0.18)}

/* Buttons */
.btn-espresso{background:var(--espresso);color:var(--linen);border:none;border-radius:8px;padding:10px 18px;font-size:12px;font-weight:500;font-family:var(--font-body);letter-spacing:.8px;text-transform:uppercase;cursor:pointer;transition:all .2s}
.btn-espresso:hover:not(:disabled){background:#3a2820;box-shadow:0 4px 16px rgba(74,52,42,0.25);transform:translateY(-1px)}
.btn-espresso:disabled{opacity:.5;cursor:not-allowed}
.btn-camel{background:var(--camel);color:white;border:none;border-radius:8px;padding:10px 18px;font-size:12px;font-weight:500;font-family:var(--font-body);letter-spacing:.8px;text-transform:uppercase;cursor:pointer;transition:all .2s}
.btn-camel:hover:not(:disabled){background:#9e8469;box-shadow:0 4px 16px rgba(178,150,125,0.35);transform:translateY(-1px)}
.btn-ghost{background:transparent;color:var(--text-mid);border:1.5px solid var(--border2);border-radius:8px;padding:9px 16px;font-size:12px;font-weight:500;font-family:var(--font-body);letter-spacing:.5px;cursor:pointer;transition:all .2s}
.btn-ghost:hover{border-color:var(--cocoa);color:var(--cocoa);background:rgba(125,90,68,0.04)}
.btn-ai{background:var(--linen-dark);color:var(--cocoa);border:1.5px solid var(--border2);border-radius:8px;padding:8px 14px;font-size:11px;font-weight:600;font-family:var(--font-body);letter-spacing:.5px;cursor:pointer;transition:all .2s;display:flex;align-items:center;gap:6px}
.btn-ai:hover:not(:disabled){border-color:var(--cocoa);background:rgba(125,90,68,0.06);color:var(--espresso)}
.btn-ai:disabled{opacity:.5;cursor:not-allowed}

/* Section label */
.section-label{font-size:9px;font-weight:600;letter-spacing:3.5px;text-transform:uppercase;color:var(--camel);margin-bottom:14px;display:flex;align-items:center;gap:10px}
.section-label::after{content:'';flex:1;height:1px;background:linear-gradient(to right,var(--khaki),transparent)}

/* Card */
.rf-card{background:white;border:1.5px solid var(--border);border-radius:12px;padding:16px;margin-bottom:12px;position:relative;transition:border-color .2s,box-shadow .2s}
.rf-card:hover{border-color:var(--border2);box-shadow:0 2px 12px var(--shadow)}

/* Tag */
.rf-tag{display:inline-flex;align-items:center;gap:4px;background:var(--linen-dark);border:1px solid var(--khaki);color:var(--cocoa);font-size:11px;font-weight:500;padding:3px 10px;border-radius:100px;font-family:var(--font-body)}

/* Template toggle */
.tpl-btn{flex:1;padding:8px 4px;font-size:11px;font-weight:500;font-family:var(--font-body);border:1.5px solid var(--border2);background:white;color:var(--text-soft);cursor:pointer;transition:all .2s;border-radius:8px;letter-spacing:.5px;text-transform:capitalize}
.tpl-btn.active{background:var(--espresso);border-color:var(--espresso);color:var(--linen)}
.tpl-btn:hover:not(.active){border-color:var(--camel);color:var(--cocoa)}

/* Field label */
.f-label{font-size:10px;font-weight:600;color:var(--text-muted);letter-spacing:1.5px;text-transform:uppercase;margin-bottom:5px}

@media print{.no-print{display:none!important}.print-resume{display:block!important}body{background:white}}
@media screen{.print-resume{display:none}}
`;

const SAMPLE = {
  name:"Alexandra Chen",title:"Senior Product Designer",
  phone:"+1 (415) 892-3047",email:"alex.chen@design.io",
  linkedin:"linkedin.com/in/alexchen",address:"San Francisco, CA",photo:null,
  summary:"Strategic product designer with 7+ years crafting user-centered digital experiences at scale. Proven track record of leading cross-functional teams to ship products used by millions. Passionate about the intersection of data-driven decisions and beautiful, intuitive design.",
  education:[
    {id:1,degree:"B.F.A. Interaction Design",institution:"California College of the Arts",years:"2014 - 2018"},
    {id:2,degree:"UX Research Certificate",institution:"Nielsen Norman Group",years:"2020"},
  ],
  experience:[
    {id:1,title:"Senior Product Designer",company:"Stripe",years:"2021 - Present",bullets:["Led redesign of the merchant dashboard, reducing task completion time by 34% for 2M+ users","Managed a team of 4 designers across 3 product verticals, mentoring 2 to promotion","Established a design system adopted by 18 engineering squads, cutting UI dev time by 40%"]},
    {id:2,title:"Product Designer",company:"Airbnb",years:"2018 - 2021",bullets:["Designed end-to-end host onboarding flow, increasing host activation rate by 22%","Ran 15+ user research studies informing the 2020 iOS app redesign","Collaborated with engineers on a new component library used across web and mobile"]},
  ],
  professionalSkills:["Product Strategy","Design Systems","User Research","Prototyping","Stakeholder Mgmt"],
  technicalSkills:["Figma","React","Framer","Maze","SQL","Principle"],
  extras:[
    {id:1,title:"Design Leadership Award",org:"AIGA",location:"San Francisco",date:"2023"},
    {id:2,title:"Speaker, Config 2022",org:"Figma",location:"San Francisco",date:"2022"},
  ],
  hobbies:["Ceramics","Trail Running","Analog Photography","Cooking"],
  profession:"creative",template:"minimal",
};

const THEMES = {
  healthcare:{a:"#2a6496",h:"#1a3f6f",s:"#f0f7ff",name:"Healthcare"},
  tech:{a:"#0d9488",h:"#0d4a44",s:"#f0fdfa",name:"Tech / Eng"},
  creative:{a:"#B2967D",h:"#4A342A",s:"#F5F1EA",name:"Creative"},
  finance:{a:"#1e3a5f",h:"#0f1f38",s:"#f1f5f9",name:"Finance"},
  academia:{a:"#5c4033",h:"#2d1f14",s:"#faf7f4",name:"Academia"},
  legal:{a:"#1a1a1a",h:"#0d0d0d",s:"#f5f5f5",name:"Legal"},
};

let _uid=200;const uid=()=>++_uid;

const Spin=()=>(
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" style={{animation:"spin 0.8s linear infinite",flexShrink:0}}>
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.3"/>
    <path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

function TagInput({tags,onChange,placeholder}){
  const [val,setVal]=useState("");
  const onKey=(e)=>{
    if((e.key==="Enter"||e.key===",")&&val.trim()){e.preventDefault();onChange([...tags,val.trim()]);setVal("")}
    if(e.key==="Backspace"&&!val&&tags.length)onChange(tags.slice(0,-1));
  };
  return(
    <div style={{display:"flex",flexWrap:"wrap",gap:6,background:"white",border:"1.5px solid var(--border2)",borderRadius:8,padding:"8px 10px",minHeight:42,cursor:"text"}}
      onClick={e=>e.currentTarget.querySelector("input")?.focus()}>
      {tags.map((t,i)=>(
        <span key={i} className="rf-tag">{t}
          <button onClick={()=>onChange(tags.filter((_,j)=>j!==i))} style={{background:"none",border:"none",color:"var(--camel)",cursor:"pointer",fontSize:14,lineHeight:1,padding:0,marginLeft:2}}>x</button>
        </span>
      ))}
      <input value={val} onChange={e=>setVal(e.target.value)} onKeyDown={onKey} placeholder={tags.length?"":placeholder}
        style={{border:"none",outline:"none",background:"transparent",color:"var(--text)",fontSize:12,minWidth:80,fontFamily:"var(--font-body)",flex:1}}/>
    </div>
  );
}

const F=({label,children,span})=>(
  <div style={{gridColumn:span===2?"1 / -1":undefined}}>
    <div className="f-label">{label}</div>
    {children}
  </div>
);
const S=({title,children})=>(
  <div style={{marginBottom:26}}>
    <div className="section-label">{title}</div>
    {children}
  </div>
);

function SH({label,color}){
  return(
    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:13}}>
      <div style={{fontFamily:"var(--font-body)",fontSize:7.5,fontWeight:600,letterSpacing:2.5,textTransform:"uppercase",color,whiteSpace:"nowrap"}}>{label}</div>
      <div style={{flex:1,height:1,background:`linear-gradient(to right,${color}60,transparent)`}}/>
    </div>
  );
}

function FormPanel({data,setData,onPDF,onDOCX}){
  const [aiL,setAiL]=useState({});
  const [sumL,setSumL]=useState(false);
  const photoRef=useRef();
  const set=(k,v)=>setData(d=>({...d,[k]:v}));
  const callAI=async(prompt)=>{
    const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,messages:[{role:"user",content:prompt}]})});
    const j=await r.json();return j.content?.map(c=>c.text||"").join("")||"";
  };
  const enhanceBullets=async(id)=>{
    const exp=data.experience.find(e=>e.id===id);if(!exp)return;
    setAiL(l=>({...l,[id]:true}));
    try{
      const res=await callAI(`Rewrite these resume bullets to be concise, achievement-focused, quantified. Return ONLY a JSON array of strings.\n\n${exp.bullets.filter(Boolean).join("\n")}`);
      const arr=JSON.parse(res.replace(/```json|```/g,"").trim());
      if(Array.isArray(arr))setData(d=>({...d,experience:d.experience.map(e=>e.id===id?{...e,bullets:arr}:e)}));
    }catch(err){console.error(err)}
    setAiL(l=>({...l,[id]:false}));
  };
  const genSummary=async()=>{
    setSumL(true);
    try{
      const skills=[...data.professionalSkills,...data.technicalSkills].slice(0,8).join(", ");
      const exps=data.experience.map(e=>`${e.title} at ${e.company}`).join("; ");
      const res=await callAI(`Write a sharp 3-sentence professional resume summary for ${data.name||"this person"}, a ${data.title||"professional"}. Skills: ${skills}. Experience: ${exps}. No cliches. Return only the summary.`);
      set("summary",res.trim());
    }catch(err){console.error(err)}
    setSumL(false);
  };
  const upExp=(id,k,v)=>setData(d=>({...d,experience:d.experience.map(e=>e.id===id?{...e,[k]:v}:e)}));
  const upBullet=(id,i,v)=>setData(d=>({...d,experience:d.experience.map(e=>e.id===id?{...e,bullets:e.bullets.map((b,j)=>j===i?v:b)}:e)}));
  const upEdu=(id,k,v)=>setData(d=>({...d,education:d.education.map(e=>e.id===id?{...e,[k]:v}:e)}));
  const upExtra=(id,k,v)=>setData(d=>({...d,extras:d.extras.map(e=>e.id===id?{...e,[k]:v}:e)}));
  const handlePhoto=(e)=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=ev=>set("photo",ev.target.result);r.readAsDataURL(f);};
  const DelBtn=({onClick})=>(
    <button onClick={onClick} style={{position:"absolute",top:11,right:13,background:"none",border:"none",color:"var(--text-muted)",cursor:"pointer",fontSize:17,lineHeight:1,padding:0,transition:"color .15s"}}
      onMouseEnter={e=>e.currentTarget.style.color="#c0392b"} onMouseLeave={e=>e.currentTarget.style.color="var(--text-muted)"}>x</button>
  );
  return(
    <div style={{height:"100%",overflowY:"auto",padding:"24px 20px",background:"var(--linen)"}}>
      <S title="Settings">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
          <F label="Profession">
            <select className="rf-select" value={data.profession} onChange={e=>set("profession",e.target.value)}>
              {Object.entries(THEMES).map(([k,v])=><option key={k} value={k}>{v.name}</option>)}
            </select>
          </F>
          <F label="Template">
            <div style={{display:"flex",gap:4,marginTop:1}}>
              {["minimal","modern","bold"].map(t=>(
                <button key={t} className={`tpl-btn${data.template===t?" active":""}`} onClick={()=>set("template",t)}>{t}</button>
              ))}
            </div>
          </F>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button className="btn-ghost" onClick={onPDF} style={{flex:1,display:"flex",alignItems:"center",justifyContent:"center",gap:6}}>
            <span style={{fontSize:13}}>print</span> / PDF
          </button>
          <button className="btn-espresso" onClick={onDOCX} style={{flex:1}}>Download .doc</button>
        </div>
      </S>

      <S title="Personal Info">
        <div style={{display:"flex",gap:14,alignItems:"flex-start",marginBottom:16}}>
          <div onClick={()=>photoRef.current.click()}
            style={{width:68,height:68,borderRadius:"50%",border:"2px dashed var(--khaki)",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",overflow:"hidden",flexShrink:0,background:"white",transition:"border-color .2s,box-shadow .2s"}}
            onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--camel)";e.currentTarget.style.boxShadow="0 0 0 3px rgba(178,150,125,0.15)"}}
            onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--khaki)";e.currentTarget.style.boxShadow="none"}}>
            {data.photo?<img src={data.photo} style={{width:"100%",height:"100%",objectFit:"cover"}} alt=""/>
              :<div style={{textAlign:"center"}}><div style={{fontSize:22,opacity:.4}}>o</div><div style={{fontSize:8,color:"var(--text-muted)",marginTop:1,letterSpacing:1,fontFamily:"var(--font-mono)"}}>PHOTO</div></div>}
          </div>
          <input ref={photoRef} type="file" accept="image/*" onChange={handlePhoto} style={{display:"none"}}/>
          <div style={{flex:1,fontSize:12,color:"var(--text-soft)",lineHeight:1.6,fontWeight:300}}>Click the circle to upload your photo. It will appear as a circular thumbnail in the preview.</div>
        </div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
          <F label="Full Name"><input className="rf-input" value={data.name} onChange={e=>set("name",e.target.value)} placeholder="Your full name"/></F>
          <F label="Title"><input className="rf-input" value={data.title} onChange={e=>set("title",e.target.value)} placeholder="e.g. Senior Designer"/></F>
          <F label="Phone"><input className="rf-input" value={data.phone} onChange={e=>set("phone",e.target.value)} placeholder="+1 555 000 0000"/></F>
          <F label="Email"><input className="rf-input" value={data.email} onChange={e=>set("email",e.target.value)} placeholder="you@email.com"/></F>
          <F label="LinkedIn"><input className="rf-input" value={data.linkedin} onChange={e=>set("linkedin",e.target.value)} placeholder="linkedin.com/in/you"/></F>
          <F label="Address"><input className="rf-input" value={data.address} onChange={e=>set("address",e.target.value)} placeholder="City, Country"/></F>
        </div>
      </S>

      <S title="Profile Summary">
        <textarea className="rf-input" value={data.summary} onChange={e=>set("summary",e.target.value)} rows={4} style={{resize:"none",lineHeight:1.65}}/>
        <button className="btn-ai" onClick={genSummary} disabled={sumL} style={{marginTop:10,width:"100%",justifyContent:"center"}}>
          {sumL?<><Spin/>Generating with AI...</>:<><span style={{fontSize:13}}>*</span>Generate Summary with AI</>}
        </button>
      </S>

      <S title="Education">
        {data.education.map(edu=>(
          <div key={edu.id} className="rf-card">
            <DelBtn onClick={()=>setData(d=>({...d,education:d.education.filter(e=>e.id!==edu.id)}))}/>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <F label="Degree"><input className="rf-input" value={edu.degree} onChange={e=>upEdu(edu.id,"degree",e.target.value)} placeholder="B.Sc. Computer Science"/></F>
              <F label="Years"><input className="rf-input" value={edu.years} onChange={e=>upEdu(edu.id,"years",e.target.value)} placeholder="2018 - 2022"/></F>
              <F label="Institution" span={2}><input className="rf-input" value={edu.institution} onChange={e=>upEdu(edu.id,"institution",e.target.value)} placeholder="University name"/></F>
            </div>
          </div>
        ))}
        <button className="btn-ghost" onClick={()=>setData(d=>({...d,education:[...d.education,{id:uid(),degree:"",institution:"",years:""}]}))} style={{width:"100%",borderStyle:"dashed"}}>+ Add Education</button>
      </S>

      <S title="Work Experience">
        {data.experience.map(exp=>(
          <div key={exp.id} className="rf-card">
            <DelBtn onClick={()=>setData(d=>({...d,experience:d.experience.filter(e=>e.id!==exp.id)}))}/>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:12}}>
              <F label="Job Title"><input className="rf-input" value={exp.title} onChange={e=>upExp(exp.id,"title",e.target.value)} placeholder="e.g. Senior Designer"/></F>
              <F label="Company"><input className="rf-input" value={exp.company} onChange={e=>upExp(exp.id,"company",e.target.value)} placeholder="Company name"/></F>
              <F label="Years" span={2}><input className="rf-input" value={exp.years} onChange={e=>upExp(exp.id,"years",e.target.value)} placeholder="2021 - Present"/></F>
            </div>
            <div className="f-label" style={{marginBottom:8}}>Bullet Points</div>
            {exp.bullets.map((b,i)=>(
              <div key={i} style={{display:"flex",gap:6,marginBottom:6,alignItems:"center"}}>
                <div style={{color:"var(--camel)",fontSize:16,flexShrink:0,lineHeight:1,marginTop:1}}>-</div>
                <input className="rf-input" value={b} onChange={e=>upBullet(exp.id,i,e.target.value)} placeholder="Achievement or responsibility..." style={{flex:1}}/>
                <button onClick={()=>upExp(exp.id,"bullets",exp.bullets.filter((_,j)=>j!==i))} style={{background:"none",border:"none",color:"var(--text-muted)",cursor:"pointer",fontSize:15,padding:"0 3px",transition:"color .15s",flexShrink:0}}
                  onMouseEnter={e=>e.currentTarget.style.color="#c0392b"} onMouseLeave={e=>e.currentTarget.style.color="var(--text-muted)"}>x</button>
              </div>
            ))}
            <div style={{display:"flex",gap:8,marginTop:10}}>
              <button className="btn-ghost" onClick={()=>upExp(exp.id,"bullets",[...exp.bullets,""])} style={{flex:1,fontSize:11,padding:"7px",borderStyle:"dashed"}}>+ Add Bullet</button>
              <button className="btn-ai" onClick={()=>enhanceBullets(exp.id)} disabled={aiL[exp.id]} style={{flex:2}}>
                {aiL[exp.id]?<><Spin/>Enhancing...</>:<><span>*</span>Enhance with AI</>}
              </button>
            </div>
          </div>
        ))}
        <button className="btn-ghost" onClick={()=>setData(d=>({...d,experience:[...d.experience,{id:uid(),title:"",company:"",years:"",bullets:[""]}]}))} style={{width:"100%",borderStyle:"dashed"}}>+ Add Experience</button>
      </S>

      <S title="Skills">
        <div style={{marginBottom:12}}>
          <div className="f-label" style={{marginBottom:6}}>Professional Skills</div>
          <TagInput tags={data.professionalSkills} onChange={v=>set("professionalSkills",v)} placeholder="Type skill, press Enter..."/>
        </div>
        <div>
          <div className="f-label" style={{marginBottom:6}}>Technical Skills</div>
          <TagInput tags={data.technicalSkills} onChange={v=>set("technicalSkills",v)} placeholder="Type skill, press Enter..."/>
        </div>
      </S>

      <S title="Achievements">
        {data.extras.map(ex=>(
          <div key={ex.id} className="rf-card">
            <DelBtn onClick={()=>setData(d=>({...d,extras:d.extras.filter(e=>e.id!==ex.id)}))}/>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              <F label="Title"><input className="rf-input" value={ex.title} onChange={e=>upExtra(ex.id,"title",e.target.value)} placeholder="Award or recognition"/></F>
              <F label="Organization"><input className="rf-input" value={ex.org} onChange={e=>upExtra(ex.id,"org",e.target.value)} placeholder="Org name"/></F>
              <F label="Location"><input className="rf-input" value={ex.location} onChange={e=>upExtra(ex.id,"location",e.target.value)} placeholder="City"/></F>
              <F label="Date"><input className="rf-input" value={ex.date} onChange={e=>upExtra(ex.id,"date",e.target.value)} placeholder="2024"/></F>
            </div>
          </div>
        ))}
        <button className="btn-ghost" onClick={()=>setData(d=>({...d,extras:[...d.extras,{id:uid(),title:"",org:"",location:"",date:""}]}))} style={{width:"100%",borderStyle:"dashed"}}>+ Add Achievement</button>
      </S>

      <S title="Interests">
        <TagInput tags={data.hobbies} onChange={v=>set("hobbies",v)} placeholder="Hobby, press Enter..."/>
      </S>
    </div>
  );
}

/* ===== RESUME TEMPLATES ===== */

function MinimalResume({data,theme,forPrint}){
  const {a,h,s}=theme;
  const scale=forPrint?{}:{transform:"scale(0.72)",transformOrigin:"top left",width:"138.9%"};
  return(
    <div style={{fontFamily:"'Cormorant Garamond',Georgia,serif",background:"white",...scale}}>
      <div style={{display:"flex",minHeight:"100vh"}}>
        {/* Sidebar */}
        <div style={{width:"31%",background:s,padding:"36px 22px",borderRight:`1px solid ${a}30`,display:"flex",flexDirection:"column"}}>
          <div style={{width:86,height:86,borderRadius:"50%",overflow:"hidden",border:`2.5px solid ${a}`,margin:"0 auto 20px",background:"#ede8df",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
            {data.photo?<img src={data.photo} style={{width:"100%",height:"100%",objectFit:"cover"}} alt=""/>:<span style={{fontSize:32,opacity:.3}}>o</span>}
          </div>
          <div style={{textAlign:"center",marginBottom:22}}>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:19,color:h,lineHeight:1.15,letterSpacing:-.3}}>{data.name}</div>
            <div style={{fontFamily:"'Jost',sans-serif",fontSize:8.5,color:a,fontWeight:500,marginTop:6,letterSpacing:2.5,textTransform:"uppercase"}}>{data.title}</div>
          </div>
          <div style={{height:1,background:`linear-gradient(to right,transparent,${a}60,transparent)`,marginBottom:20}}/>
          <div style={{marginBottom:20}}>
            <div style={{fontFamily:"'Jost',sans-serif",fontSize:7,fontWeight:600,color:a,letterSpacing:3,textTransform:"uppercase",marginBottom:10}}>Contact</div>
            {[[data.phone,"Ph"],[data.email,"Em"],[data.linkedin,"Li"],[data.address,"Ad"]].filter(([v])=>v).map(([v,icon],i)=>(
              <div key={i} style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:"#4a3428",marginBottom:6,display:"flex",gap:7,alignItems:"flex-start",lineHeight:1.45,wordBreak:"break-word"}}>
                <span style={{fontSize:8,color:a,fontWeight:600,flexShrink:0,paddingTop:1,fontFamily:"'Jost',sans-serif",letterSpacing:1}}>{icon}</span>{v}
              </div>
            ))}
          </div>
          {data.professionalSkills.length>0&&(
            <div style={{marginBottom:18}}>
              <div style={{fontFamily:"'Jost',sans-serif",fontSize:7,fontWeight:600,color:a,letterSpacing:3,textTransform:"uppercase",marginBottom:11}}>Professional</div>
              {data.professionalSkills.map((sk,i)=>(
                <div key={i} style={{marginBottom:7}}>
                  <div style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:"#3a2820",marginBottom:3,fontWeight:400}}>{sk}</div>
                  <div style={{height:2.5,background:"#e8e0d8",borderRadius:2}}>
                    <div style={{height:"100%",width:`${62+(i*11)%33}%`,background:`linear-gradient(to right,${a},${a}90)`,borderRadius:2}}/>
                  </div>
                </div>
              ))}
            </div>
          )}
          {data.technicalSkills.length>0&&(
            <div style={{marginBottom:18}}>
              <div style={{fontFamily:"'Jost',sans-serif",fontSize:7,fontWeight:600,color:a,letterSpacing:3,textTransform:"uppercase",marginBottom:11}}>Technical</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                {data.technicalSkills.map((sk,i)=>(
                  <span key={i} style={{fontFamily:"'Jost',sans-serif",fontSize:8.5,background:`${a}18`,color:h,padding:"3px 9px",borderRadius:12,fontWeight:500,border:`1px solid ${a}35`}}>{sk}</span>
                ))}
              </div>
            </div>
          )}
          {data.hobbies.length>0&&(
            <div>
              <div style={{fontFamily:"'Jost',sans-serif",fontSize:7,fontWeight:600,color:a,letterSpacing:3,textTransform:"uppercase",marginBottom:10}}>Interests</div>
              <div style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:"#5a4035",lineHeight:1.85}}>{data.hobbies.join(" \u00b7 ")}</div>
            </div>
          )}
        </div>
        {/* Main */}
        <div style={{flex:1,padding:"36px 28px"}}>
          {data.summary&&(
            <div style={{marginBottom:24}}>
              <SH label="Profile" color={a}/>
              <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:12,color:"#3a2820",lineHeight:1.85,fontWeight:400}}>{data.summary}</p>
            </div>
          )}
          {data.experience.length>0&&(
            <div style={{marginBottom:24}}>
              <SH label="Experience" color={a}/>
              {data.experience.map(exp=>(
                <div key={exp.id} style={{marginBottom:18}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <div>
                      <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:14.5,color:h}}>{exp.title}</div>
                      <div style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:a,fontStyle:"italic",marginTop:2}}>{exp.company}</div>
                    </div>
                    <span style={{fontFamily:"'DM Mono',monospace",fontSize:8,color:"#8a7060",background:`${a}12`,padding:"2px 9px",borderRadius:4,whiteSpace:"nowrap",marginLeft:8,marginTop:3}}>{exp.years}</span>
                  </div>
                  <ul style={{paddingLeft:16,marginTop:7}}>
                    {exp.bullets.filter(Boolean).map((b,i)=><li key={i} style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:"#4a3428",lineHeight:1.75,marginBottom:3}}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {data.education.length>0&&(
            <div style={{marginBottom:24}}>
              <SH label="Education" color={a}/>
              {data.education.map(edu=>(
                <div key={edu.id} style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
                  <div>
                    <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:13,color:h}}>{edu.degree}</div>
                    <div style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:"#6a5045",marginTop:2}}>{edu.institution}</div>
                  </div>
                  <span style={{fontFamily:"'DM Mono',monospace",fontSize:8,color:"#8a7060",whiteSpace:"nowrap",marginLeft:8}}>{edu.years}</span>
                </div>
              ))}
            </div>
          )}
          {data.extras.length>0&&(
            <div>
              <SH label="Achievements" color={a}/>
              {data.extras.map(ex=>(
                <div key={ex.id} style={{display:"flex",justifyContent:"space-between",marginBottom:10}}>
                  <div>
                    <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:12.5,color:h}}>{ex.title}</div>
                    <div style={{fontFamily:"'Jost',sans-serif",fontSize:9,color:"#6a5045"}}>{ex.org}{ex.location?` \u00b7 ${ex.location}`:""}</div>
                  </div>
                  <span style={{fontFamily:"'DM Mono',monospace",fontSize:8,color:a,fontWeight:500}}>{ex.date}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ModernResume({data,theme,forPrint}){
  const {a,h,s}=theme;
  const scale=forPrint?{}:{transform:"scale(0.72)",transformOrigin:"top left",width:"138.9%"};
  return(
    <div style={{fontFamily:"'Jost',sans-serif",background:"white",...scale}}>
      <div style={{background:h,padding:"28px 32px",position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",top:-50,right:-50,width:180,height:180,borderRadius:"50%",background:"rgba(255,255,255,0.04)"}}/>
        <div style={{position:"absolute",bottom:-30,left:250,width:100,height:100,borderRadius:"50%",background:`${a}25`}}/>
        <div style={{display:"flex",alignItems:"center",gap:22,position:"relative"}}>
          <div style={{width:80,height:80,borderRadius:"50%",border:`3px solid ${a}`,overflow:"hidden",flexShrink:0,background:"rgba(255,255,255,0.12)",display:"flex",alignItems:"center",justifyContent:"center"}}>
            {data.photo?<img src={data.photo} style={{width:"100%",height:"100%",objectFit:"cover"}} alt=""/>:<span style={{fontSize:28,opacity:.4}}>o</span>}
          </div>
          <div style={{flex:1}}>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:28,color:"#F5F1EA",letterSpacing:-.5,lineHeight:1.05}}>{data.name}</div>
            <div style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:a,fontWeight:500,marginTop:5,letterSpacing:3,textTransform:"uppercase"}}>{data.title}</div>
          </div>
        </div>
        <div style={{display:"flex",flexWrap:"wrap",gap:18,marginTop:16,paddingTop:14,borderTop:"1px solid rgba(255,255,255,0.12)"}}>
          {[data.phone,data.email,data.linkedin,data.address].filter(Boolean).map((c,i)=>(
            <span key={i} style={{fontSize:9.5,color:"rgba(245,241,234,0.6)",fontFamily:"'Jost',sans-serif",fontWeight:300}}>{c}</span>
          ))}
        </div>
      </div>
      <div style={{display:"flex"}}>
        <div style={{width:"34%",background:"#faf8f5",padding:"24px 18px",borderRight:"1px solid #ede8df"}}>
          {data.summary&&<div style={{marginBottom:20}}><SH label="Profile" color={a}/><p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:11.5,color:"#4a3428",lineHeight:1.8}}>{data.summary}</p></div>}
          {data.professionalSkills.length>0&&(
            <div style={{marginBottom:18}}>
              <SH label="Skills" color={a}/>
              {data.professionalSkills.map((sk,i)=>(
                <div key={i} style={{marginBottom:8}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:3}}>
                    <span style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:"#3a2820"}}>{sk}</span>
                    <span style={{fontSize:8,color:a,fontWeight:500}}>{["Expert","Advanced","Proficient","Advanced","Expert"][i%5]}</span>
                  </div>
                  <div style={{height:3,background:"#e8ddd5",borderRadius:2}}>
                    <div style={{height:"100%",width:`${65+(i*9)%30}%`,background:`linear-gradient(to right,${h},${a})`,borderRadius:2}}/>
                  </div>
                </div>
              ))}
            </div>
          )}
          {data.technicalSkills.length>0&&(
            <div style={{marginBottom:18}}>
              <SH label="Tech Stack" color={a}/>
              <div style={{display:"flex",flexWrap:"wrap",gap:5}}>
                {data.technicalSkills.map((sk,i)=>(
                  <span key={i} style={{fontFamily:"'Jost',sans-serif",fontSize:8.5,background:`${a}15`,color:h,padding:"3px 9px",borderRadius:4,fontWeight:500,border:`1px solid ${a}28`}}>{sk}</span>
                ))}
              </div>
            </div>
          )}
          {data.education.length>0&&(
            <div style={{marginBottom:18}}>
              <SH label="Education" color={a}/>
              {data.education.map(edu=>(
                <div key={edu.id} style={{marginBottom:12}}>
                  <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:11.5,color:h}}>{edu.degree}</div>
                  <div style={{fontFamily:"'Jost',sans-serif",fontSize:9,color:"#6a5045",marginTop:1}}>{edu.institution}</div>
                  <div style={{fontFamily:"'DM Mono',monospace",fontSize:8,color:a,marginTop:2}}>{edu.years}</div>
                </div>
              ))}
            </div>
          )}
          {data.hobbies.length>0&&(
            <div>
              <SH label="Interests" color={a}/>
              {data.hobbies.map((hb,i)=><div key={i} style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:"#5a4035",marginBottom:4,paddingLeft:9,borderLeft:`2px solid ${a}50`}}>{hb}</div>)}
            </div>
          )}
        </div>
        <div style={{flex:1,padding:"24px 26px"}}>
          {data.experience.length>0&&(
            <div style={{marginBottom:22}}>
              <SH label="Work Experience" color={a}/>
              {data.experience.map(exp=>(
                <div key={exp.id} style={{marginBottom:18,paddingLeft:14,borderLeft:`2px solid ${a}35`,position:"relative"}}>
                  <div style={{position:"absolute",left:-5,top:5,width:8,height:8,borderRadius:"50%",background:a,border:"2px solid white"}}/>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <div>
                      <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:14,color:h}}>{exp.title}</div>
                      <div style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:a,fontStyle:"italic"}}>{exp.company}</div>
                    </div>
                    <span style={{fontFamily:"'Jost',sans-serif",fontSize:8.5,color:"#faf8f5",background:a,padding:"2px 9px",borderRadius:12,whiteSpace:"nowrap",marginLeft:8,fontWeight:500}}>{exp.years}</span>
                  </div>
                  <ul style={{paddingLeft:14,marginTop:6}}>
                    {exp.bullets.filter(Boolean).map((b,i)=><li key={i} style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:"#4a3428",lineHeight:1.75,marginBottom:2}}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {data.extras.length>0&&(
            <div>
              <SH label="Achievements" color={a}/>
              {data.extras.map(ex=>(
                <div key={ex.id} style={{marginBottom:10,display:"flex",justifyContent:"space-between",padding:"9px 12px",background:`${a}09`,borderRadius:7,border:`1px solid ${a}20`}}>
                  <div>
                    <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:12.5,color:h}}>{ex.title}</div>
                    <div style={{fontFamily:"'Jost',sans-serif",fontSize:9,color:"#6a5045"}}>{ex.org}{ex.location?` \u00b7 ${ex.location}`:""}</div>
                  </div>
                  <span style={{fontFamily:"'DM Mono',monospace",fontSize:8,color:a,fontWeight:500}}>{ex.date}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function BoldResume({data,theme,forPrint}){
  const {a,h,s}=theme;
  const scale=forPrint?{}:{transform:"scale(0.72)",transformOrigin:"top left",width:"138.9%"};
  return(
    <div style={{fontFamily:"'Jost',sans-serif",background:"white",...scale}}>
      <div style={{background:h,position:"relative",overflow:"hidden"}}>
        <div style={{position:"absolute",right:0,top:0,bottom:0,width:"36%",background:`${a}20`}}/>
        <div style={{position:"absolute",left:"55%",top:-20,width:120,height:120,borderRadius:"50%",background:"rgba(255,255,255,0.03)"}}/>
        <div style={{display:"flex"}}>
          <div style={{flex:1,padding:"32px 28px 26px"}}>
            <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:700,fontSize:32,color:"#F5F1EA",lineHeight:1,letterSpacing:-.8}}>{data.name}</div>
            <div style={{fontFamily:"'Jost',sans-serif",fontSize:9,color:a,fontWeight:600,marginTop:8,letterSpacing:4,textTransform:"uppercase"}}>{data.title}</div>
            <div style={{display:"flex",gap:16,marginTop:14,flexWrap:"wrap"}}>
              {[data.phone,data.email,data.address].filter(Boolean).map((c,i)=>(
                <span key={i} style={{fontFamily:"'Jost',sans-serif",fontSize:9,color:"rgba(245,241,234,0.5)",fontWeight:300}}>{c}</span>
              ))}
            </div>
          </div>
          <div style={{width:110,display:"flex",alignItems:"center",justifyContent:"center",padding:22}}>
            <div style={{width:76,height:76,borderRadius:"50%",border:`3px solid ${a}`,overflow:"hidden",background:"rgba(255,255,255,0.08)",display:"flex",alignItems:"center",justifyContent:"center"}}>
              {data.photo?<img src={data.photo} style={{width:"100%",height:"100%",objectFit:"cover"}} alt=""/>:<span style={{fontSize:26,opacity:.35}}>o</span>}
            </div>
          </div>
        </div>
      </div>
      <div style={{height:4,background:`linear-gradient(to right,${a},${a}60,transparent)`}}/>
      <div style={{display:"flex"}}>
        <div style={{width:"28%",background:"#faf8f5",padding:"22px 16px",borderRight:`3px solid ${a}30`}}>
          {data.professionalSkills.length>0&&(
            <div style={{marginBottom:18}}>
              <div style={{fontFamily:"'Jost',sans-serif",fontSize:7,fontWeight:700,color:h,letterSpacing:3,textTransform:"uppercase",marginBottom:10,paddingBottom:5,borderBottom:`1.5px solid ${a}50`}}>Skills</div>
              {data.professionalSkills.map((sk,i)=>(
                <div key={i} style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:"#3a2820",marginBottom:6,paddingLeft:9,borderLeft:`2px solid ${a}`,lineHeight:1.4}}>{sk}</div>
              ))}
            </div>
          )}
          {data.technicalSkills.length>0&&(
            <div style={{marginBottom:18}}>
              <div style={{fontFamily:"'Jost',sans-serif",fontSize:7,fontWeight:700,color:h,letterSpacing:3,textTransform:"uppercase",marginBottom:10,paddingBottom:5,borderBottom:`1.5px solid ${a}50`}}>Tools</div>
              <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
                {data.technicalSkills.map((sk,i)=>(
                  <span key={i} style={{fontFamily:"'Jost',sans-serif",fontSize:8.5,background:`${a}18`,color:h,padding:"2px 7px",borderRadius:3,fontWeight:600}}>{sk}</span>
                ))}
              </div>
            </div>
          )}
          {data.education.length>0&&(
            <div style={{marginBottom:18}}>
              <div style={{fontFamily:"'Jost',sans-serif",fontSize:7,fontWeight:700,color:h,letterSpacing:3,textTransform:"uppercase",marginBottom:10,paddingBottom:5,borderBottom:`1.5px solid ${a}50`}}>Education</div>
              {data.education.map(edu=>(
                <div key={edu.id} style={{marginBottom:12}}>
                  <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:10.5,color:h}}>{edu.degree}</div>
                  <div style={{fontFamily:"'Jost',sans-serif",fontSize:8.5,color:"#5a4035",marginTop:1}}>{edu.institution}</div>
                  <div style={{fontFamily:"'DM Mono',monospace",fontSize:7.5,color:a,marginTop:2}}>{edu.years}</div>
                </div>
              ))}
            </div>
          )}
          {data.hobbies.length>0&&(
            <div>
              <div style={{fontFamily:"'Jost',sans-serif",fontSize:7,fontWeight:700,color:h,letterSpacing:3,textTransform:"uppercase",marginBottom:10,paddingBottom:5,borderBottom:`1.5px solid ${a}50`}}>Interests</div>
              {data.hobbies.map((hb,i)=><div key={i} style={{fontFamily:"'Jost',sans-serif",fontSize:9,color:"#5a4035",marginBottom:4}}>- {hb}</div>)}
            </div>
          )}
        </div>
        <div style={{flex:1,padding:"22px 24px"}}>
          {data.summary&&(
            <div style={{marginBottom:20,padding:"13px 16px",background:`${a}09`,borderLeft:`4px solid ${a}`,borderRadius:"0 8px 8px 0"}}>
              <div style={{fontFamily:"'Jost',sans-serif",fontSize:7,fontWeight:700,color:h,letterSpacing:3,textTransform:"uppercase",marginBottom:7}}>Profile</div>
              <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:11.5,color:"#4a3428",lineHeight:1.8}}>{data.summary}</p>
            </div>
          )}
          {data.experience.length>0&&(
            <div style={{marginBottom:20}}>
              <div style={{fontFamily:"'Jost',sans-serif",fontSize:7,fontWeight:700,color:h,letterSpacing:3,textTransform:"uppercase",marginBottom:14,paddingBottom:6,borderBottom:`1.5px solid ${a}40`}}>Experience</div>
              {data.experience.map(exp=>(
                <div key={exp.id} style={{marginBottom:16}}>
                  <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
                    <div>
                      <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:700,fontSize:14.5,color:h}}>{exp.title}</div>
                      <div style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:a,fontWeight:500}}>{exp.company}</div>
                    </div>
                    <div style={{fontFamily:"'Jost',sans-serif",fontSize:8,fontWeight:600,color:"#faf8f5",background:h,padding:"2px 9px",borderRadius:3,whiteSpace:"nowrap",marginLeft:8}}>{exp.years}</div>
                  </div>
                  <ul style={{paddingLeft:14,marginTop:6}}>
                    {exp.bullets.filter(Boolean).map((b,i)=><li key={i} style={{fontFamily:"'Jost',sans-serif",fontSize:9.5,color:"#4a3428",lineHeight:1.75,marginBottom:2}}>{b}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          )}
          {data.extras.length>0&&(
            <div>
              <div style={{fontFamily:"'Jost',sans-serif",fontSize:7,fontWeight:700,color:h,letterSpacing:3,textTransform:"uppercase",marginBottom:12,paddingBottom:6,borderBottom:`1.5px solid ${a}40`}}>Achievements</div>
              {data.extras.map(ex=>(
                <div key={ex.id} style={{marginBottom:9,display:"flex",justifyContent:"space-between"}}>
                  <div>
                    <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:12.5,color:h}}>{ex.title}</div>
                    <div style={{fontFamily:"'Jost',sans-serif",fontSize:9,color:"#5a4035"}}>{ex.org}{ex.location?` \u00b7 ${ex.location}`:""}</div>
                  </div>
                  <span style={{fontFamily:"'DM Mono',monospace",fontSize:8,color:a,fontWeight:600}}>{ex.date}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Resume({data,forPrint=false}){
  const theme=THEMES[data.profession]||THEMES.creative;
  if(data.template==="modern")return <ModernResume data={data} theme={theme} forPrint={forPrint}/>;
  if(data.template==="bold")return <BoldResume data={data} theme={theme} forPrint={forPrint}/>;
  return <MinimalResume data={data} theme={theme} forPrint={forPrint}/>;
}

export default function App(){
  const [data,setData]=useState(SAMPLE);
  const [modal,setModal]=useState(false);
  const [tab,setTab]=useState("preview");
  const handlePDF=useCallback(()=>window.print(),[]);
  const handleDOCX=useCallback(()=>{
    const theme=THEMES[data.profession]||THEMES.creative;
    const ac=theme.a.replace("#",""),hc=theme.h.replace("#","");
    const html=`<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Resume</title><style>body{font-family:Garamond,Georgia,serif;font-size:11pt;color:#3a2820;margin:2.5cm 2cm}h1{font-size:26pt;color:#${hc};margin-bottom:2px;font-weight:600}h2{font-size:9pt;color:#${ac};font-weight:600;letter-spacing:3px;text-transform:uppercase;margin-top:0;font-family:Calibri,sans-serif}h3{font-size:7.5pt;color:#${ac};font-weight:700;letter-spacing:2px;text-transform:uppercase;border-bottom:1pt solid #${ac};padding-bottom:3pt;margin:16pt 0 8pt;font-family:Calibri,sans-serif}.jt{font-size:13pt;font-weight:600;color:#${hc}}.co{font-size:10pt;color:#${ac};font-style:italic;font-family:Calibri,sans-serif}.yr{font-size:8pt;color:#8a7060;float:right;font-family:Courier,monospace}ul{margin:4pt 0;padding-left:18pt}li{margin-bottom:3pt;line-height:1.65;font-size:10pt}</style></head><body><h1>${data.name}</h1><h2>${data.title}</h2><p style="font-size:9pt;color:#8a7060;margin:8pt 0 18pt;font-family:Calibri,sans-serif">${[data.phone,data.email,data.linkedin,data.address].filter(Boolean).join(" | ")}</p>${data.summary?`<h3>Profile</h3><p style="line-height:1.7;font-size:11pt">${data.summary}</p>`:""}${data.experience.length?`<h3>Experience</h3>${data.experience.map(e=>`<div><span class="yr">${e.years}</span><div class="jt">${e.title}</div><div class="co">${e.company}</div><ul>${e.bullets.filter(Boolean).map(b=>`<li>${b}</li>`).join("")}</ul><br/></div>`).join("")}`:""}${data.education.length?`<h3>Education</h3>${data.education.map(e=>`<div><span class="yr">${e.years}</span><div class="jt" style="font-size:12pt">${e.degree}</div><div style="font-size:10pt;color:#5a4035;font-family:Calibri">${e.institution}</div><br/></div>`).join("")}`:""}${(data.professionalSkills.length||data.technicalSkills.length)?`<h3>Skills</h3>${data.professionalSkills.length?`<p style="font-family:Calibri,sans-serif;font-size:10pt">Professional: ${data.professionalSkills.join(", ")}</p>`:""}${data.technicalSkills.length?`<p style="font-family:Calibri,sans-serif;font-size:10pt">Technical: ${data.technicalSkills.join(", ")}</p>`:""}`:""}${data.extras.length?`<h3>Achievements</h3>${data.extras.map(e=>`<div><span class="yr">${e.date}</span><div class="jt" style="font-size:12pt">${e.title}</div><div style="font-size:9pt;color:#5a4035;font-family:Calibri">${e.org}${e.location?` - ${e.location}`:""}</div><br/></div>`).join("")}`:""}${data.hobbies.length?`<h3>Interests</h3><p style="font-family:Calibri,sans-serif;font-size:10pt">${data.hobbies.join(" - ")}</p>`:""}</body></html>`;
    const blob=new Blob(["\ufeff",html],{type:"application/msword"});
    const url=URL.createObjectURL(blob);
    const a=document.createElement("a");a.href=url;a.download=`${data.name.replace(/\s+/g,"_")}_Resume.doc`;a.click();URL.revokeObjectURL(url);
  },[data]);

  const th=THEMES[data.profession]||THEMES.creative;

  return(
    <>
      <style>{CSS}</style>
      <div className="print-resume" style={{background:"white"}}><Resume data={data} forPrint={true}/></div>
      <div className="no-print" style={{display:"flex",flexDirection:"column",height:"100vh",background:"var(--linen)",overflow:"hidden"}}>
        {/* Header */}
        <header style={{background:"var(--espresso)",borderBottom:"1px solid rgba(74,52,42,0.2)",padding:"0 20px",height:58,display:"flex",alignItems:"center",justifyContent:"space-between",flexShrink:0,boxShadow:"0 1px 8px rgba(74,52,42,0.15)"}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:36,height:36,background:"linear-gradient(135deg,var(--camel),var(--khaki))",borderRadius:9,display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:"bold",color:"var(--espresso)",flexShrink:0,fontFamily:"'Cormorant Garamond',serif",letterSpacing:-.5}}>R</div>
            <div>
              <div style={{fontFamily:"'Cormorant Garamond',serif",fontWeight:600,fontSize:18,color:"var(--linen)",letterSpacing:-.3,lineHeight:1}}>ResumeForge</div>
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:8.5,color:"var(--khaki)",letterSpacing:1.5,marginTop:1,opacity:.75}}>AI-POWERED BUILDER</div>
            </div>
          </div>
          <div style={{display:"flex",gap:8,alignItems:"center"}}>
            <div style={{display:"flex",gap:3,background:"rgba(255,255,255,0.07)",borderRadius:9,padding:3,border:"1px solid rgba(255,255,255,0.1)"}}>
              {["edit","preview"].map(t=>(
                <button key={t} onClick={()=>setTab(t)}
                  style={{background:tab===t?"rgba(245,241,234,0.15)":"transparent",border:tab===t?"1px solid rgba(215,201,184,0.35)":"1px solid transparent",color:tab===t?"var(--linen)":"rgba(215,201,184,0.55)",borderRadius:6,padding:"5px 16px",fontSize:11,fontWeight:500,cursor:"pointer",fontFamily:"'Jost',sans-serif",textTransform:"capitalize",transition:"all .2s",letterSpacing:.5}}>
                  {t}
                </button>
              ))}
            </div>
            <button className="btn-camel" onClick={()=>setModal(true)} style={{fontSize:11,padding:"8px 16px"}}>Full Preview</button>
          </div>
        </header>

        {/* Body */}
        <div style={{flex:1,display:"flex",overflow:"hidden"}}>
          {/* Form */}
          <div style={{width:"41%",borderRight:"1px solid var(--khaki-light)",overflow:"hidden",display:tab==="preview"?"none":"flex",flexDirection:"column",background:"var(--linen)"}}>
            <FormPanel data={data} setData={setData} onPDF={handlePDF} onDOCX={handleDOCX}/>
          </div>
          {/* Preview */}
          <div style={{flex:1,overflow:"auto",background:"var(--linen-mid)",display:tab==="edit"?"none":"flex",flexDirection:"column",alignItems:"center",padding:"30px 24px"}}>
            {/* Status bar */}
            <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:20,alignSelf:"stretch"}}>
              <div style={{display:"flex",gap:6,alignItems:"center"}}>
                <div style={{width:8,height:8,borderRadius:"50%",background:"var(--camel)"}}/>
                <div style={{fontFamily:"'DM Mono',monospace",fontSize:8.5,color:"var(--text-muted)",letterSpacing:1.5,textTransform:"uppercase"}}>Live Preview</div>
              </div>
              <div style={{flex:1,height:1,background:"var(--khaki)",opacity:.4}}/>
              <div style={{fontFamily:"'DM Mono',monospace",fontSize:8.5,color:"var(--camel)",letterSpacing:1,textTransform:"uppercase",opacity:.9}}>
                {data.template} - {THEMES[data.profession]?.name}
              </div>
            </div>
            {/* Resume card */}
            <div style={{width:"100%",maxWidth:700,background:"white",borderRadius:14,overflow:"hidden",boxShadow:"0 12px 50px rgba(74,52,42,0.18),0 2px 8px rgba(74,52,42,0.08),0 0 0 1px rgba(178,150,125,0.15)"}}>
              <div style={{height:3.5,background:`linear-gradient(to right,${th.h},${th.a},rgba(215,201,184,0.3))`}}/>
              <Resume data={data}/>
            </div>
            <div style={{marginTop:14,fontFamily:"'DM Mono',monospace",fontSize:8.5,color:"var(--text-muted)",textAlign:"center",letterSpacing:.5}}>
              Preview at 72% scale - Full resolution on print/export
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
      {modal&&(
        <div className="no-print" onClick={()=>setModal(false)}
          style={{position:"fixed",inset:0,background:"rgba(44,31,23,0.82)",backdropFilter:"blur(6px)",zIndex:1000,display:"flex",alignItems:"flex-start",justifyContent:"center",padding:"32px 20px",overflowY:"auto"}}>
          <div onClick={e=>e.stopPropagation()}
            style={{background:"white",borderRadius:16,overflow:"hidden",width:"100%",maxWidth:820,boxShadow:"0 32px 80px rgba(44,31,23,0.35),0 0 0 1px rgba(178,150,125,0.2)",animation:"fadeUp 0.25s ease"}}>
            <div style={{background:"var(--espresso)",padding:"15px 22px",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <div style={{display:"flex",alignItems:"center",gap:10}}>
                <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:16,color:"var(--linen)",fontWeight:500}}>Full Resume Preview</span>
                <span style={{fontFamily:"'DM Mono',monospace",fontSize:8.5,color:"var(--khaki)",background:"rgba(255,255,255,0.08)",padding:"2px 9px",borderRadius:4,textTransform:"uppercase",letterSpacing:1,opacity:.8}}>{data.template}</span>
              </div>
              <div style={{display:"flex",gap:8}}>
                <button className="btn-camel" onClick={handlePDF} style={{fontSize:11,padding:"7px 14px"}}>Print / PDF</button>
                <button onClick={()=>setModal(false)} style={{background:"rgba(255,255,255,0.08)",border:"1px solid rgba(255,255,255,0.15)",color:"var(--khaki)",borderRadius:8,padding:"7px 14px",fontSize:12,cursor:"pointer",fontFamily:"'Jost',sans-serif"}}>Close</button>
              </div>
            </div>
            <div style={{padding:24,background:"var(--linen-mid)"}}>
              <div style={{background:"white",borderRadius:10,overflow:"hidden",boxShadow:"0 4px 24px rgba(74,52,42,0.12)"}}>
                <Resume data={data} forPrint={true}/>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
