import { useState, useRef } from 'react';
import Head from 'next/head';

const STYLES = [
  { id: 't1', icon: '🌙', name: 'Aventura oscura', desc: 'Fondo oscuro dramático' },
  { id: 't2', icon: '⬛', name: 'Negro moderno', desc: 'Elegante y profesional' },
  { id: 't3', icon: '🤍', name: 'Claro fitness', desc: 'Fondo claro y fresco' },
  { id: 't4', icon: '💙', name: 'Tech oscuro', desc: 'Futurista con glow azul' },
  { id: 't5', icon: '🩷', name: 'Rosa kids', desc: 'Colorido y divertido' },
];

export default function Home() {
  const [tab, setTab] = useState('config');
  const [productImgs, setProductImgs] = useState([]);
  const [style, setStyle] = useState('t1');
  const [scene, setScene] = useState('workshop');
  const [person, setPerson] = useState('man30');
  const [nationality, setNationality] = useState('Chile');
  const [ageRange, setAgeRange] = useState('35-45');
  const [productName, setProductName] = useState('');
  const [productDetail, setProductDetail] = useState('');
  const [angle, setAngle] = useState('');
  const [problem, setProblem] = useState('');
  const [avatar, setAvatar] = useState('');
  const [solution, setSolution] = useState('');
  const [extraInstructions, setExtraInstructions] = useState('');
  const [titulo1, setTitulo1] = useState('MAXIMIZA TU');
  const [titulo2, setTitulo2] = useState('POTENCIAL SIN LÍMITES');
  const [oferta, setOferta] = useState('¡OFERTA LIMITADA! Ahorra como nunca');
  const [ben1, setBen1] = useState('RENDIMIENTO SUPERIOR');
  const [ben2, setBen2] = useState('DISEÑO ERGONÓMICO');
  const [ben3, setBen3] = useState('GARANTÍA TOTAL');
  const [precio, setPrecio] = useState('29.990');
  const [clientes, setClientes] = useState('5.000+');
  const [cta, setCta] = useState('¡Pide el tuyo hoy mismo!');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [statusMsg, setStatusMsg] = useState('');
  const [error, setError] = useState('');
  const [generatedImg, setGeneratedImg] = useState(null);
  const [results, setResults] = useState([]);
  const fileRef = useRef();

  const handleImgs = (e) => {
    const files = Array.from(e.target.files).slice(0, 3);
    files.forEach(file => {
      const r = new FileReader();
      r.onload = (ev) => setProductImgs(prev => [...prev, ev.target.result].slice(0, 3));
      r.readAsDataURL(file);
    });
  };

  const generate = async () => {
    if (!productImgs[0]) { setError('Sube al menos una foto del producto'); return; }
    setLoading(true); setError(''); setProgress(0);
    setStatusMsg('⏳ Generando imagen de marketing con IA... ~20 segundos');
    const iv = setInterval(() => setProgress(p => Math.min(p + Math.random() * 3, 88)), 700);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageBase64: productImgs[0], productName, scene, person, style, angle, avatar, problem }),
      });
      const data = await res.json();
      clearInterval(iv); setProgress(100);
      if (data.error) { setError(data.error); setLoading(false); return; }
      setGeneratedImg(data.imageUrl);
      setResults(prev => [{ img: data.imageUrl, name: productName, style, date: new Date().toLocaleString() }, ...prev]);
      setTab('result');
    } catch (err) { clearInterval(iv); setError(err.message); }
    setLoading(false); setStatusMsg('');
  };

  const overlays = {
    t1: 'linear-gradient(90deg,rgba(0,0,0,.8) 0%,rgba(0,0,0,.3) 60%,rgba(0,0,0,.1) 100%),linear-gradient(180deg,rgba(0,0,0,.6) 0%,transparent 30%,transparent 60%,rgba(0,0,0,.95) 100%)',
    t2: 'linear-gradient(90deg,rgba(0,0,0,.85) 0%,rgba(0,0,0,.35) 60%,rgba(0,0,0,.1) 100%),linear-gradient(180deg,rgba(0,0,0,.7) 0%,transparent 35%,transparent 55%,rgba(0,0,0,.95) 100%)',
    t3: 'linear-gradient(90deg,rgba(0,0,0,.65) 0%,rgba(0,0,0,.2) 60%,rgba(0,0,0,.05) 100%),linear-gradient(180deg,rgba(0,0,0,.45) 0%,transparent 30%,transparent 60%,rgba(0,0,0,.85) 100%)',
    t4: 'linear-gradient(90deg,rgba(0,10,30,.9) 0%,rgba(0,10,30,.35) 60%,rgba(0,10,30,.1) 100%),linear-gradient(180deg,rgba(0,10,30,.75) 0%,transparent 35%,transparent 55%,rgba(0,10,30,.95) 100%)',
    t5: 'linear-gradient(90deg,rgba(80,0,40,.8) 0%,rgba(80,0,40,.3) 60%,rgba(80,0,40,.05) 100%),linear-gradient(180deg,rgba(80,0,40,.65) 0%,transparent 30%,transparent 60%,rgba(80,0,40,.9) 100%)',
  };

  return (
    <>
      <Head>
        <title>Ecom Magic — Generador de Marketing con IA</title>
        <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@700;900&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </Head>
      <div style={{minHeight:'100vh',background:'#0a0a0a',color:'#fff',fontFamily:'Inter,sans-serif',display:'flex',flexDirection:'column'}}>
        {/* HEADER */}
        <header style={{background:'#111',borderBottom:'1px solid #1e1e1e',padding:'12px 24px',display:'flex',alignItems:'center',justifyContent:'space-between',flexShrink:0}}>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <div style={{fontFamily:'Oswald,sans-serif',fontSize:22,letterSpacing:3,color:'#8b5cf6'}}>ECOM <span style={{color:'#fff'}}>MAGIC</span></div>
            <div style={{fontSize:10,color:'#555',letterSpacing:1}}>GENERADOR DE MARKETING CON IA</div>
          </div>
          <div style={{background:'#8b5cf6',color:'#fff',fontSize:10,fontWeight:700,padding:'4px 12px',borderRadius:20,letterSpacing:1}}>✨ FAL.AI ACTIVADO</div>
        </header>

        <div style={{display:'flex',flex:1,overflow:'hidden'}}>
          {/* SIDEBAR */}
          <div style={{width:300,minWidth:300,background:'#111',borderRight:'1px solid #1e1e1e',overflowY:'auto',display:'flex',flexDirection:'column'}}>
            {/* Tabs */}
            <div style={{display:'flex',borderBottom:'1px solid #1e1e1e'}}>
              {['config','textos','results'].map(t => (
                <button key={t} onClick={() => setTab(t)} style={{flex:1,padding:'10px 4px',background:'none',border:'none',borderBottom:`2px solid ${tab===t?'#8b5cf6':'transparent'}`,color:tab===t?'#8b5cf6':'#555',fontSize:11,fontWeight:700,cursor:'pointer',textTransform:'uppercase',letterSpacing:1}}>
                  {t==='config'?'Config':t==='textos'?'Textos':'Resultados'}
                </button>
              ))}
            </div>

            <div style={{padding:'1rem',display:'flex',flexDirection:'column',gap:'.75rem',flex:1}}>
              {tab === 'config' && <>
                {/* Fotos producto */}
                <Sec title="📦 Fotos del producto (1-3)"/>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:6}}>
                  {[0,1,2].map(i => (
                    <div key={i} onClick={() => fileRef.current.click()} style={{border:`1.5px dashed ${productImgs[i]?'#333':'#252525'}`,borderRadius:7,aspectRatio:'1',cursor:'pointer',background:'#141414',display:'flex',alignItems:'center',justifyContent:'center',overflow:'hidden',position:'relative'}}>
                      {productImgs[i] ? <img src={productImgs[i]} style={{width:'100%',height:'100%',objectFit:'contain'}} /> : <span style={{fontSize:20,color:'#333'}}>+</span>}
                    </div>
                  ))}
                </div>
                <input ref={fileRef} type="file" accept="image/*" multiple style={{display:'none'}} onChange={handleImgs} />

                {/* Estilo */}
                <Sec title="🎨 Estilo del banner"/>
                <div style={{display:'flex',flexDirection:'column',gap:4}}>
                  {STYLES.map(s => (
                    <div key={s.id} onClick={() => setStyle(s.id)} style={{border:`2px solid ${style===s.id?'#8b5cf6':'#222'}`,borderRadius:7,padding:'7px 10px',cursor:'pointer',background:style===s.id?'#1a1030':'#141414',display:'flex',alignItems:'center',gap:8,transition:'all .2s'}}>
                      <span style={{fontSize:16}}>{s.icon}</span>
                      <div><div style={{fontSize:11,fontWeight:700,color:style===s.id?'#8b5cf6':'#888'}}>{s.name}</div><div style={{fontSize:10,color:'#444'}}>{s.desc}</div></div>
                    </div>
                  ))}
                </div>

                {/* Personalizar personajes */}
                <Sec title="👤 Personalizar personajes"/>
                <Field label="Nacionalidad"><select value={nationality} onChange={e=>setNationality(e.target.value)}><option>Chile</option><option>Argentina</option><option>México</option><option>Colombia</option><option>Perú</option></select></Field>
                <Field label="Sexo"><select value={person} onChange={e=>setPerson(e.target.value)}><option value="man30">Hombre</option><option value="woman30">Mujer</option><option value="couple">Hombre y Mujer</option><option value="young">Joven</option><option value="kid">Niño/a</option></select></Field>
                <Field label="Rango de edad"><select value={ageRange} onChange={e=>setAgeRange(e.target.value)}><option>18-25</option><option>25-35</option><option>35-45</option><option>45-55</option></select></Field>

                {/* Escenario */}
                <Sec title="🌍 Escenario"/>
                <Field label="Escenario"><select value={scene} onChange={e=>setScene(e.target.value)}><option value="workshop">Taller profesional</option><option value="home">Casa / hogar</option><option value="outdoor">Exterior / aventura</option><option value="gym">Gimnasio / deporte</option><option value="studio">Estudio fotográfico</option></select></Field>

                {/* Detalles producto */}
                <Sec title="📝 Detalles del producto"/>
                <Field label="Nombre del producto"><input value={productName} onChange={e=>setProductName(e.target.value)} placeholder="Ej: Pistola de soldar 60W"/></Field>
                <Field label="Descripción del producto"><textarea value={productDetail} onChange={e=>setProductDetail(e.target.value)} placeholder="Describe tu producto..." style={{background:'#161616',border:'1px solid #252525',borderRadius:6,padding:'7px 9px',fontSize:12,color:'#fff',width:'100%',height:60,resize:'none',outline:'none',fontFamily:'Inter,sans-serif'}}/></Field>

                {/* Ángulo de venta */}
                <Sec title="🎯 Ángulo de venta (opcional)"/>
                <Field label="Ángulo de venta"><textarea value={angle} onChange={e=>setAngle(e.target.value)} placeholder="Ej: Este producto soluciona el problema de..." style={{background:'#161616',border:'1px solid #252525',borderRadius:6,padding:'7px 9px',fontSize:12,color:'#fff',width:'100%',height:54,resize:'none',outline:'none',fontFamily:'Inter,sans-serif'}}/></Field>
                <Field label="Avatar / público objetivo"><textarea value={avatar} onChange={e=>setAvatar(e.target.value)} placeholder="Ej: Chilenos de 35-45 años que..." style={{background:'#161616',border:'1px solid #252525',borderRadius:6,padding:'7px 9px',fontSize:12,color:'#fff',width:'100%',height:54,resize:'none',outline:'none',fontFamily:'Inter,sans-serif'}}/></Field>
                <Field label="Problema que resuelve"><textarea value={problem} onChange={e=>setProblem(e.target.value)} placeholder="Ej: El problema es que..." style={{background:'#161616',border:'1px solid #252525',borderRadius:6,padding:'7px 9px',fontSize:12,color:'#fff',width:'100%',height:54,resize:'none',outline:'none',fontFamily:'Inter,sans-serif'}}/></Field>
                <Field label="Instrucciones adicionales"><textarea value={extraInstructions} onChange={e=>setExtraInstructions(e.target.value)} placeholder="Ej: Incluir que tiene garantía de 1 año..." style={{background:'#161616',border:'1px solid #252525',borderRadius:6,padding:'7px 9px',fontSize:12,color:'#fff',width:'100%',height:54,resize:'none',outline:'none',fontFamily:'Inter,sans-serif'}}/></Field>
              </>}

              {tab === 'textos' && <>
                <Sec title="✏️ Textos del banner"/>
                <Field label="Título línea 1"><input value={titulo1} onChange={e=>setTitulo1(e.target.value)}/></Field>
                <Field label="Título línea 2 (acento)"><input value={titulo2} onChange={e=>setTitulo2(e.target.value)}/></Field>
                <Field label="Texto oferta"><input value={oferta} onChange={e=>setOferta(e.target.value)}/></Field>
                <Field label="Beneficio 1"><input value={ben1} onChange={e=>setBen1(e.target.value)}/></Field>
                <Field label="Beneficio 2"><input value={ben2} onChange={e=>setBen2(e.target.value)}/></Field>
                <Field label="Beneficio 3"><input value={ben3} onChange={e=>setBen3(e.target.value)}/></Field>
                <Field label="Precio (CLP)"><input value={precio} onChange={e=>setPrecio(e.target.value)}/></Field>
                <Field label="Clientes satisfechos"><input value={clientes} onChange={e=>setClientes(e.target.value)}/></Field>
                <Field label="CTA (botón azul)"><input value={cta} onChange={e=>setCta(e.target.value)}/></Field>
              </>}

              {tab === 'results' && <>
                <Sec title="🖼️ Imágenes generadas"/>
                {results.length === 0 && <div style={{fontSize:12,color:'#444',textAlign:'center',padding:'2rem 0'}}>Aún no has generado ninguna imagen</div>}
                <div style={{display:'flex',flexDirection:'column',gap:8}}>
                  {results.map((r,i) => (
                    <div key={i} style={{border:'1px solid #222',borderRadius:8,overflow:'hidden',cursor:'pointer'}} onClick={() => {setGeneratedImg(r.img);setTab('result');}}>
                      <img src={r.img} style={{width:'100%',height:120,objectFit:'cover'}}/>
                      <div style={{padding:'6px 8px',fontSize:11,color:'#888'}}>{r.name || 'Sin nombre'} · {r.date}</div>
                    </div>
                  ))}
                </div>
              </>}
            </div>

            {/* Botón generar */}
            <div style={{padding:'1rem',borderTop:'1px solid #1e1e1e'}}>
              {loading && <>
                <div style={{height:3,background:'#1e1e1e',borderRadius:2,overflow:'hidden',marginBottom:8}}>
                  <div style={{height:'100%',background:'#8b5cf6',width:`${progress}%`,transition:'width .4s'}}/>
                </div>
                <div style={{fontSize:11,color:'#8b5cf6',textAlign:'center',marginBottom:8,lineHeight:1.5}}>{statusMsg}</div>
              </>}
              {error && <div style={{background:'#1a0505',border:'1px solid #3a0808',borderRadius:7,padding:10,fontSize:11,color:'#ff6b6b',marginBottom:8,lineHeight:1.6}}>❌ {error}</div>}
              <button onClick={generate} disabled={loading || !productImgs[0]} style={{width:'100%',padding:13,fontSize:13,fontWeight:700,fontFamily:'Oswald,sans-serif',letterSpacing:2,background:loading||!productImgs[0]?'#2a2a2a':'#8b5cf6',color:'#fff',border:'none',borderRadius:8,cursor:loading||!productImgs[0]?'not-allowed':'pointer',display:'flex',alignItems:'center',justifyContent:'center',gap:8}}>
                {loading ? '⏳ GENERANDO...' : '✨ GENERAR SECCIÓN'}
              </button>
            </div>
          </div>

          {/* PREVIEW */}
          <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',padding:'1.5rem',overflowY:'auto',background:'#080808',gap:'1rem'}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',width:'100%',maxWidth:400}}>
              <div style={{fontSize:11,color:'#333',fontWeight:700,textTransform:'uppercase',letterSpacing:1}}>Vista previa</div>
              {generatedImg && <a href={generatedImg} download="banner.jpg" target="_blank" rel="noreferrer" style={{background:'#8b5cf6',color:'#fff',fontSize:11,fontWeight:700,padding:'6px 14px',borderRadius:6,textDecoration:'none'}}>⬇ Descargar</a>}
            </div>

            <div style={{width:'100%',maxWidth:400,aspectRatio:'9/16',position:'relative',overflow:'hidden',borderRadius:8,background:'#111',display:'flex',alignItems:'center',justifyContent:'center'}}>
              {generatedImg ? <>
                <img src={generatedImg} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover',zIndex:1}}/>
                <div style={{position:'absolute',inset:0,background:overlays[style],zIndex:2}}/>
                {/* Badge envío */}
                <div style={{position:'absolute',top:0,left:'50%',transform:'translateX(-50%)',zIndex:5,background:'linear-gradient(90deg,#1a5fff,#0a3fcc)',padding:'4px 16px',borderRadius:'0 0 12px 12px'}}>
                  <span style={{fontFamily:'Oswald,sans-serif',fontSize:'clamp(7px,2.2vw,11px)',fontWeight:700,color:'#fff',letterSpacing:1}}>✈ ENVÍO GRATIS A TODO CHILE</span>
                </div>
                {/* Título */}
                <div style={{position:'absolute',top:'5%',left:'3%',right:'3%',zIndex:5,textAlign:'center'}}>
                  <h1 style={{fontFamily:'Oswald,sans-serif',fontSize:'clamp(16px,6.5vw,30px)',fontWeight:900,textTransform:'uppercase',color:'#fff',lineHeight:1.05,textShadow:'2px 2px 12px rgba(0,0,0,.9)',margin:0}}>
                    {titulo1}<br/><span style={{color:'#ff6b00'}}>{titulo2}</span>
                  </h1>
                  <div style={{fontSize:'clamp(8px,2.5vw,12px)',color:'#ff6b00',fontWeight:700,marginTop:4}}>{oferta}</div>
                </div>
                {/* Beneficios */}
                <div style={{position:'absolute',bottom:'23%',left:'3%',zIndex:5,display:'flex',flexDirection:'column',gap:6}}>
                  {[['⚡',ben1],['🔥',ben2],['🎯',ben3]].map(([ico,txt],i) => (
                    <div key={i} style={{display:'flex',alignItems:'center',gap:6}}>
                      <div style={{width:'clamp(26px,7vw,36px)',height:'clamp(26px,7vw,36px)',borderRadius:'50%',background:'rgba(255,255,255,.12)',border:'1.5px solid rgba(100,160,255,.7)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'clamp(11px,3.2vw,16px)',flexShrink:0}}>{ico}</div>
                      <span style={{fontFamily:'Oswald,sans-serif',fontSize:'clamp(7px,2vw,10px)',fontWeight:700,color:'#fff',textTransform:'uppercase',textShadow:'1px 1px 3px rgba(0,0,0,.9)'}}>{txt}</span>
                    </div>
                  ))}
                </div>
                {/* Precio */}
                <div style={{position:'absolute',right:'3%',bottom:'23%',zIndex:5,background:'radial-gradient(circle,#cc1111,#880000)',borderRadius:'50%',width:'clamp(60px,17vw,84px)',height:'clamp(60px,17vw,84px)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',border:'2px solid rgba(255,80,80,.5)',boxShadow:'0 4px 20px rgba(180,0,0,.5)',textAlign:'center',padding:4}}>
                  <div style={{fontSize:'clamp(6px,1.7vw,9px)',fontWeight:700,color:'#fff',lineHeight:1.2}}>Oferta<br/>Especial</div>
                  <div style={{fontFamily:'Oswald,sans-serif',fontSize:'clamp(12px,4.2vw,19px)',fontWeight:900,color:'#fff',lineHeight:1}}>${precio}</div>
                  <div style={{fontSize:'clamp(5px,1.5vw,8px)',color:'rgba(255,255,255,.85)'}}>CLP</div>
                </div>
                {/* Clientes */}
                <div style={{position:'absolute',right:'3%',bottom:'13%',zIndex:5,background:'rgba(0,0,0,.75)',border:'1px solid rgba(255,255,255,.2)',borderRadius:'50%',width:'clamp(44px,12vw,62px)',height:'clamp(44px,12vw,62px)',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',textAlign:'center',padding:3}}>
                  <strong style={{fontSize:'clamp(7px,2vw,10px)',color:'#8b5cf6',fontFamily:'Oswald,sans-serif'}}>{clientes}</strong>
                  <span style={{fontSize:'clamp(5px,1.3vw,7px)',color:'rgba(255,255,255,.75)',lineHeight:1.2}}>CLIENTES<br/>FELICES</span>
                </div>
                {/* Garantías */}
                <div style={{position:'absolute',bottom:'7%',left:0,right:0,display:'flex',justifyContent:'space-around',alignItems:'center',padding:'0 4%',zIndex:5}}>
                  {[['💳','Pago Seguro'],['🚚','Envío Gratis'],['✅','Garantía'],['🛡️','100% Seguro']].map(([ico,txt]) => (
                    <div key={txt} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:2}}>
                      <span style={{fontSize:'clamp(10px,3vw,15px)'}}>{ico}</span>
                      <span style={{fontSize:'clamp(5px,1.4vw,8px)',color:'rgba(255,255,255,.85)',textAlign:'center',lineHeight:1.2}}>{txt}</span>
                    </div>
                  ))}
                </div>
                {/* CTA */}
                <div style={{position:'absolute',bottom:0,left:0,right:0,background:'#1a5fff',padding:'2.5% 4%',textAlign:'center',zIndex:5}}>
                  <p style={{fontFamily:'Oswald,sans-serif',fontSize:'clamp(9px,3vw,14px)',fontWeight:700,color:'#fff',textTransform:'uppercase',margin:0}}>{cta}</p>
                </div>
              </> : (
                <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:12,color:'#333',zIndex:1}}>
                  <div style={{fontSize:52,opacity:.3}}>🎨</div>
                  <div style={{fontSize:13,textAlign:'center',lineHeight:1.6,color:'#444'}}>
                    Sube tu producto,<br/>configura los datos<br/>y presiona "Generar Sección"
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        input,select{background:#161616;border:1px solid #252525;border-radius:6px;padding:7px 9px;font-size:12px;color:#fff;font-family:Inter,sans-serif;outline:none;width:100%}
        input:focus,select:focus{border-color:#8b5cf6}
        select option{background:#161616}
      `}</style>
    </>
  );
}

function Sec({title}){return <div style={{fontSize:10,fontWeight:700,color:'#444',textTransform:'uppercase',letterSpacing:1,borderBottom:'1px solid #1e1e1e',paddingBottom:3}}>{title}</div>}
function Field({label,children}){return <div style={{display:'flex',flexDirection:'column',gap:3,marginBottom:4}}><label style={{fontSize:11,color:'#666',fontWeight:600}}>{label}</label>{children}</div>}
