import { useState, useRef } from 'react';
import { useApp } from '../AppContext';

const C = {
  forest: '#1E3A1C', forestMid: '#2D5A27', terra: '#B85C38',
  gold: '#C4922A', ivory: '#FAF6EE', sand: '#EDE4CF',
  charcoal: '#2A2520', warmGray: '#7A7065', muted: '#E8DFCC',
};

const STEPS = ['Image Studio', 'AI Catalog', 'Pricing & Market', 'Review & Publish'];

const LANGUAGES = ['తెలుగు', 'हिंदी', 'English', 'Tamil', 'Kannada', 'Bengali'];

const NL_SUGGESTIONS = [
  'Remove background',
  'Use warm studio background',
  'Brighten product',
  'Center & frame',
  'Make background white',
  'Create marketplace image',
];

const CATALOG_PIPELINE = [
  'Voice / Text input',
  'Speech-to-text processing',
  'AI language understanding',
  'Attribute extraction',
  'Translation engine',
  'Professional catalog generated',
];

const EXTRACTED = [
  { label: 'Product', value: 'Handwoven Cotton Saree' },
  { label: 'Category', value: 'Handloom → Sarees' },
  { label: 'Material', value: 'Handspun Cotton' },
  { label: 'Technique', value: 'Traditional Ikat Weaving' },
  { label: 'Origin', value: 'Pochampally, Telangana' },
  { label: 'Colour', value: 'Indigo, Cream, Rust' },
  { label: 'Keywords', value: 'ikat, handloom, cotton, saree, traditional' },
];

const GENERATED_CONTENT = {
  english: {
    title: 'Traditional Pochampally Ikat Cotton Saree',
    desc: 'A masterpiece of traditional Indian weaving, this handspun cotton saree is crafted using the ancient Pochampally ikat technique. Each thread is resist-dyed before weaving to create the signature geometric patterns. Woven entirely by hand on traditional looms.',
    care: 'Gentle hand wash in cold water. Dry in shade. Iron on reverse at medium heat.',
    highlights: ['100% handspun cotton', 'GI-tagged ikat technique', 'Natural plant-based dyes', 'Handwoven on traditional loom'],
  },
  hindi: {
    title: 'पारंपरिक पोचमपल्ली इकत कपास साड़ी',
    desc: 'इस हस्तनिर्मित सूती साड़ी को पारंपरिक पोचमपल्ली इकत तकनीक का उपयोग करके बुना गया है। प्रत्येक धागे को बुनाई से पहले प्रतिरोध-रंगाई की जाती है।',
    highlights: ['100% हाथ से काता हुआ सूत', 'जीआई-टैग इकत तकनीक', 'प्राकृतिक रंग'],
  },
  telugu: {
    title: 'సంప్రదాయ పోచంపల్లి ఇకత్ పత్తి చీర',
    desc: 'ఈ చేతితో నేసిన పత్తి చీర సంప్రదాయ పోచంపల్లి ఇకత్ పద్ధతిని ఉపయోగించి తయారు చేయబడింది.',
    highlights: ['100% చేతితో వడికిన పత్తి', 'GI ట్యాగ్ ఇకత్ పద్ధతి', 'సహజ రంగులు'],
  },
};

type ImageState = 'empty' | 'uploaded' | 'enhancing' | 'enhanced' | 'nl-editing' | 'nl-done';

function StepImageStudio({ onNext }: { onNext: () => void }) {
  const [imgState, setImgState] = useState<ImageState>('empty');
  const [nlInstruction, setNlInstruction] = useState('');
  const [showBeforeAfter, setShowBeforeAfter] = useState(false);
  const [activeView, setActiveView] = useState<'before' | 'after'>('after');
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = () => {
    setImgState('uploaded');
    setTimeout(() => {
      setImgState('enhancing');
      setTimeout(() => setImgState('enhanced'), 2200);
    }, 600);
  };

  const applyNL = () => {
    setImgState('nl-editing' as ImageState);
    setTimeout(() => {
      setImgState('nl-done');
      setShowBeforeAfter(true);
    }, 2400);
  };

  const PRODUCT_IMG = 'https://images.unsplash.com/photo-1569909115134-a0426936c879?w=400&h=400&fit=crop&auto=format';
  const ENHANCED_IMG = 'https://images.unsplash.com/photo-1623310658847-33f12eaab710?w=400&h=400&fit=crop&auto=format';

  return (
    <div style={{ padding: '20px' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 6, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: C.gold, letterSpacing: 1.2, textTransform: 'uppercase' }}>Step 1 · AI Image Studio</span>
      </div>
      <h2 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: C.charcoal, marginBottom: 6, letterSpacing: -0.4 }}>Make your craft look its best.</h2>
      <p style={{ fontSize: 13.5, color: C.warmGray, marginBottom: 20, lineHeight: 1.5 }}>Upload a photo — AI will clean the background, correct lighting, and format it for marketplaces.</p>

      {/* Upload area */}
      {imgState === 'empty' && (
        <div style={{ border: '2px dashed rgba(30,58,28,0.25)', borderRadius: 16, padding: '40px 20px', textAlign: 'center', marginBottom: 20, background: 'rgba(30,58,28,0.03)', cursor: 'pointer' }} onClick={handleUpload}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📷</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: C.charcoal, marginBottom: 8 }}>Upload a product photo</div>
          <div style={{ fontSize: 13, color: C.warmGray, marginBottom: 16 }}>or take one with your camera</div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button onClick={e => { e.stopPropagation(); handleUpload(); }} style={{ padding: '10px 20px', background: C.forest, color: 'white', border: 'none', borderRadius: 10, fontSize: 13.5, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Upload Photo</button>
            <button onClick={e => { e.stopPropagation(); handleUpload(); }} style={{ padding: '10px 20px', background: 'none', border: '1.5px solid rgba(0,0,0,0.15)', borderRadius: 10, fontSize: 13.5, color: C.charcoal, cursor: 'pointer', fontFamily: 'inherit' }}>Take Photo</button>
          </div>
        </div>
      )}

      {/* Uploaded + enhancing */}
      {(imgState === 'uploaded' || imgState === 'enhancing' || imgState === 'enhanced' || imgState === 'nl-editing' || imgState === 'nl-done') && (
        <div style={{ marginBottom: 20 }}>
          {/* Before / After toggle */}
          {(imgState === 'enhanced' || imgState === 'nl-editing' || imgState === 'nl-done') && (
            <div>
              {showBeforeAfter ? (
                <div>
                  <div style={{ display: 'flex', gap: 4, background: C.muted, borderRadius: 10, padding: 4, marginBottom: 12 }}>
                    {(['before', 'after'] as const).map(v => (
                      <button key={v} onClick={() => setActiveView(v)} style={{ flex: 1, padding: '8px', borderRadius: 7, background: activeView === v ? 'white' : 'none', border: 'none', fontSize: 13, fontWeight: 600, color: activeView === v ? C.charcoal : C.warmGray, cursor: 'pointer', fontFamily: 'inherit', boxShadow: activeView === v ? '0 1px 4px rgba(0,0,0,0.1)' : 'none' }}>
                        {v.charAt(0).toUpperCase() + v.slice(1)}
                      </button>
                    ))}
                  </div>
                  <div style={{ borderRadius: 14, overflow: 'hidden', position: 'relative' }}>
                    <img src={activeView === 'before' ? PRODUCT_IMG : ENHANCED_IMG} alt="Product" style={{ width: '100%', height: 240, objectFit: 'cover', background: C.sand, display: 'block' }} />
                    <div style={{ position: 'absolute', bottom: 10, left: 10, background: 'rgba(0,0,0,0.55)', color: 'white', borderRadius: 6, padding: '4px 10px', fontSize: 11.5, fontWeight: 600 }}>
                      {activeView === 'before' ? 'Original' : 'AI Enhanced'}
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{ borderRadius: 14, overflow: 'hidden', position: 'relative' }}>
                  <img src={imgState === 'nl-done' ? ENHANCED_IMG : PRODUCT_IMG} alt="Product" style={{ width: '100%', height: 240, objectFit: 'cover', background: C.sand, display: 'block' }} />
                  <div style={{ position: 'absolute', top: 10, right: 10, background: 'rgba(30,58,28,0.85)', color: 'white', borderRadius: 8, padding: '5px 12px', fontSize: 12, fontWeight: 600 }}>✓ AI Enhanced</div>
                </div>
              )}
            </div>
          )}

          {imgState === 'uploaded' && (
            <div style={{ borderRadius: 14, overflow: 'hidden' }}>
              <img src={PRODUCT_IMG} alt="Uploaded" style={{ width: '100%', height: 220, objectFit: 'cover', background: C.sand }} />
            </div>
          )}

          {imgState === 'enhancing' && (
            <div style={{ position: 'relative' }}>
              <img src={PRODUCT_IMG} alt="Processing" style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 14, opacity: 0.5, background: C.sand }} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                <div className="pulse-soft" style={{ width: 48, height: 48, borderRadius: '50%', background: C.forest, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 22 }}>✨</span>
                </div>
                <div style={{ background: 'white', borderRadius: 10, padding: '8px 16px', fontSize: 13, fontWeight: 600, color: C.charcoal }}>AI enhancing image…</div>
              </div>
            </div>
          )}

          {imgState === 'nl-editing' && (
            <div style={{ position: 'relative' }}>
              <img src={PRODUCT_IMG} alt="Editing" style={{ width: '100%', height: 240, objectFit: 'cover', borderRadius: 14, opacity: 0.45, background: C.sand }} />
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12 }}>
                <div className="pulse-soft" style={{ width: 52, height: 52, borderRadius: '50%', background: 'linear-gradient(135deg, #C4922A, #8B6A0F)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: 24 }}>✨</span>
                </div>
                <div style={{ background: 'white', borderRadius: 10, padding: '8px 18px', fontSize: 13.5, fontWeight: 600, color: C.charcoal }}>Applying your instruction…</div>
                <div style={{ background: 'rgba(255,255,255,0.9)', borderRadius: 10, padding: '6px 16px', fontSize: 12, color: C.warmGray }}>"{nlInstruction}"</div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Enhancement chips after enhanced */}
      {(imgState === 'enhanced' || imgState === 'nl-done') && (
        <div style={{ background: 'rgba(30,58,28,0.05)', borderRadius: 12, padding: '12px 14px', marginBottom: 16, fontSize: 12.5, color: C.forest, fontWeight: 500, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['Background cleaned', 'Lighting corrected', 'Colour balanced', 'Crop optimised', 'Marketplace ready'].map(c => (
            <span key={c} style={{ background: 'rgba(30,58,28,0.1)', borderRadius: 6, padding: '4px 10px' }}>✓ {c}</span>
          ))}
        </div>
      )}

      {/* Natural Language Editing */}
      {(imgState === 'enhanced' || imgState === 'nl-done') && (
        <div style={{ marginBottom: 20 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: C.charcoal, marginBottom: 8 }}>Describe your edit in plain language</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {NL_SUGGESTIONS.map(s => (
              <button key={s} onClick={() => setNlInstruction(s)} className="tap-active" style={{ padding: '5px 11px', borderRadius: 18, border: nlInstruction === s ? 'none' : '1px solid rgba(0,0,0,0.12)', background: nlInstruction === s ? C.forest : 'white', color: nlInstruction === s ? 'white' : C.charcoal, fontSize: 12, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 500 }}>
                {s}
              </button>
            ))}
          </div>
          <textarea
            value={nlInstruction}
            onChange={e => setNlInstruction(e.target.value)}
            placeholder="e.g. Remove the background, keep the saree unchanged, place it on a warm beige background and brighten slightly."
            rows={3}
            style={{ width: '100%', padding: '12px 14px', borderRadius: 12, border: '1.5px solid rgba(0,0,0,0.12)', fontSize: 13.5, color: C.charcoal, fontFamily: 'inherit', resize: 'none', outline: 'none', lineHeight: 1.5 }}
          />
          {nlInstruction && (
            <button onClick={applyNL} disabled={imgState === ('nl-editing' as ImageState)} className="tap-active" style={{ marginTop: 10, width: '100%', padding: '12px', background: C.gold, color: 'white', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
              ✨ Apply AI Edit
            </button>
          )}
          {imgState === 'nl-done' && (
            <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
              <button className="tap-active" style={{ flex: 1, padding: '10px', background: C.forest, color: 'white', border: 'none', borderRadius: 9, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>✓ Keep</button>
              <button onClick={() => { setNlInstruction(''); setShowBeforeAfter(false); }} className="tap-active" style={{ flex: 1, padding: '10px', background: 'none', border: '1.5px solid rgba(0,0,0,0.15)', borderRadius: 9, fontSize: 13, color: C.charcoal, cursor: 'pointer', fontFamily: 'inherit' }}>Try Again</button>
            </div>
          )}
        </div>
      )}

      {/* Output format selection */}
      {imgState === 'nl-done' && (
        <div style={{ marginBottom: 24 }}>
          <h3 style={{ fontSize: 14, fontWeight: 700, color: C.charcoal, marginBottom: 10 }}>Export Format</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[['Marketplace', '1:1 Square'], ['Social Media', '4:5 Portrait'], ['B2B Listing', 'Clean White'], ['Catalog', '3:4 Portrait']].map(([label, ratio], i) => (
              <button key={label} className="tap-active" style={{ padding: '12px', border: i === 0 ? '1.5px solid rgba(30,58,28,0.4)' : '1px solid rgba(0,0,0,0.1)', borderRadius: 10, background: i === 0 ? 'rgba(30,58,28,0.05)' : 'white', cursor: 'pointer', fontFamily: 'inherit', textAlign: 'center' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: i === 0 ? C.forest : C.charcoal }}>{label}</div>
                <div style={{ fontSize: 11.5, color: C.warmGray }}>{ratio}</div>
                {i === 0 && <div style={{ fontSize: 11, color: C.forest, fontWeight: 700, marginTop: 2 }}>✓ Selected</div>}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={onNext}
        disabled={imgState === 'empty' || imgState === 'enhancing' || imgState === 'nl-editing'}
        className="tap-active"
        style={{ width: '100%', padding: '15px', background: (imgState === 'empty' || imgState === 'enhancing' || imgState === 'nl-editing') ? C.muted : C.forest, color: 'white', border: 'none', borderRadius: 13, fontSize: 15.5, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', marginTop: 4 }}
      >
        Next: AI Catalog →
      </button>
    </div>
  );
}

type CatalogState = 'idle' | 'processing' | 'done';

function StepCatalog({ onNext }: { onNext: () => void }) {
  const [inputMode, setInputMode] = useState<'speak' | 'type'>('type');
  const [language, setLanguage] = useState('తెలుగు');
  const [description, setDescription] = useState('');
  const [catalogState, setCatalogState] = useState<CatalogState>('idle');
  const [pipelineStep, setPipelineStep] = useState(0);
  const [outputLang, setOutputLang] = useState('english');
  const [editingField, setEditingField] = useState<string | null>(null);
  const [extractedValues, setExtractedValues] = useState<Record<string, string>>(
    Object.fromEntries(EXTRACTED.map(e => [e.label, e.value]))
  );

  const generate = () => {
    setCatalogState('processing');
    setPipelineStep(0);
    const advance = (i: number) => {
      setPipelineStep(i);
      if (i < CATALOG_PIPELINE.length - 1) setTimeout(() => advance(i + 1), 450);
      else setTimeout(() => setCatalogState('done'), 500);
    };
    setTimeout(() => advance(1), 300);
  };

  const content = GENERATED_CONTENT[outputLang as keyof typeof GENERATED_CONTENT] || GENERATED_CONTENT.english;

  return (
    <div style={{ padding: '20px' }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: C.gold, letterSpacing: 1.2, textTransform: 'uppercase' }}>Step 2 · AI Catalog</span>
      <h2 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: C.charcoal, margin: '6px 0 6px', letterSpacing: -0.4 }}>Tell us your product story.</h2>
      <p style={{ fontSize: 13.5, color: C.warmGray, marginBottom: 20, lineHeight: 1.5 }}>Speak or type in any language — AI will extract attributes, generate descriptions, and translate to English, Hindi, and your regional language.</p>

      {/* Mode toggle */}
      <div style={{ display: 'flex', gap: 4, background: C.muted, borderRadius: 12, padding: 4, marginBottom: 16 }}>
        <button onClick={() => setInputMode('speak')} style={{ flex: 1, padding: '10px', borderRadius: 9, background: inputMode === 'speak' ? 'white' : 'none', border: 'none', fontSize: 14, fontWeight: 600, color: inputMode === 'speak' ? C.charcoal : C.warmGray, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, boxShadow: inputMode === 'speak' ? '0 1px 4px rgba(0,0,0,0.1)' : 'none' }}>
          🎙 Speak
        </button>
        <button onClick={() => setInputMode('type')} style={{ flex: 1, padding: '10px', borderRadius: 9, background: inputMode === 'type' ? 'white' : 'none', border: 'none', fontSize: 14, fontWeight: 600, color: inputMode === 'type' ? C.charcoal : C.warmGray, cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, boxShadow: inputMode === 'type' ? '0 1px 4px rgba(0,0,0,0.1)' : 'none' }}>
          ⌨ Type
        </button>
      </div>

      {/* Language selector */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: C.warmGray, marginBottom: 8 }}>Language</div>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto' }} className="scroll-x">
          {LANGUAGES.map(l => (
            <button key={l} onClick={() => setLanguage(l)} className="tap-active" style={{ flexShrink: 0, padding: '7px 14px', borderRadius: 20, border: language === l ? 'none' : '1.5px solid rgba(0,0,0,0.1)', background: language === l ? C.forest : 'white', color: language === l ? 'white' : C.charcoal, fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'inherit' }}>
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      {inputMode === 'speak' ? (
        <div style={{ textAlign: 'center', padding: '32px 20px', background: 'rgba(30,58,28,0.04)', borderRadius: 16, marginBottom: 20, border: '1.5px dashed rgba(30,58,28,0.2)' }}>
          <button onClick={() => setDescription('ఇది మా అర్టిసన్ గ్రూప్ సంప్రదాయ నమూనాలతో చేతితో నేసిన పత్తి చీర.')} style={{ width: 72, height: 72, borderRadius: '50%', background: C.forest, border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 30, margin: '0 auto 14px', boxShadow: '0 4px 16px rgba(30,58,28,0.3)' }}>
            🎙
          </button>
          <div style={{ fontSize: 14, color: C.charcoal, fontWeight: 600, marginBottom: 4 }}>Tap and describe your product</div>
          <div style={{ fontSize: 13, color: C.warmGray }}>in your preferred language</div>
          {description && (
            <div style={{ marginTop: 14, padding: '12px', background: 'white', borderRadius: 10, fontSize: 13.5, color: C.charcoal, textAlign: 'left', lineHeight: 1.5 }}>
              🎙 "{description}"
            </div>
          )}
        </div>
      ) : (
        <div style={{ marginBottom: 20 }}>
          <textarea
            value={description}
            onChange={e => setDescription(e.target.value)}
            placeholder="Tell us about your product in your own words… e.g. This is a handwoven cotton saree made by our artisan group using traditional patterns."
            rows={4}
            style={{ width: '100%', padding: '14px', borderRadius: 12, border: '1.5px solid rgba(0,0,0,0.12)', fontSize: 13.5, color: C.charcoal, fontFamily: 'inherit', resize: 'none', outline: 'none', lineHeight: 1.6 }}
          />
        </div>
      )}

      {catalogState === 'idle' && description && (
        <button onClick={generate} className="tap-active" style={{ width: '100%', padding: '14px', background: C.forest, color: 'white', border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', marginBottom: 20 }}>
          ✨ Generate AI Catalog
        </button>
      )}

      {/* Pipeline progress */}
      {catalogState === 'processing' && (
        <div style={{ background: 'white', borderRadius: 16, padding: '18px', marginBottom: 20, border: '1px solid rgba(0,0,0,0.08)' }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: C.charcoal, marginBottom: 14 }}>AI Catalog Pipeline</div>
          {CATALOG_PIPELINE.map((step, i) => (
            <div key={step} style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <div style={{ width: 22, height: 22, borderRadius: '50%', background: i < pipelineStep ? C.forest : i === pipelineStep ? C.gold : C.muted, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.3s' }}>
                {i < pipelineStep ? <span style={{ color: 'white', fontSize: 11 }}>✓</span> : i === pipelineStep ? <div className="pulse-soft" style={{ width: 8, height: 8, borderRadius: '50%', background: 'white' }} /> : null}
              </div>
              <span style={{ fontSize: 13, color: i <= pipelineStep ? C.charcoal : C.warmGray, fontWeight: i === pipelineStep ? 600 : 400 }}>{step}</span>
            </div>
          ))}
        </div>
      )}

      {/* Extracted attributes */}
      {catalogState === 'done' && (
        <div className="slide-up">
          <div style={{ background: 'white', borderRadius: 16, padding: '18px', marginBottom: 16, border: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: C.charcoal, marginBottom: 14 }}>Extracted Attributes</div>
            {Object.entries(extractedValues).map(([label, value]) => (
              <div key={label} style={{ display: 'flex', gap: 12, marginBottom: 12, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 12, color: C.warmGray, fontWeight: 600, minWidth: 80, paddingTop: 2 }}>{label}</span>
                {editingField === label ? (
                  <input
                    autoFocus
                    value={value}
                    onChange={e => setExtractedValues(prev => ({ ...prev, [label]: e.target.value }))}
                    onBlur={() => setEditingField(null)}
                    style={{ flex: 1, padding: '4px 8px', borderRadius: 6, border: '1.5px solid rgba(30,58,28,0.4)', fontSize: 13, fontFamily: 'inherit', color: C.charcoal, outline: 'none' }}
                  />
                ) : (
                  <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 13.5, color: C.charcoal, fontWeight: 500, flex: 1 }}>{value}</span>
                    <button onClick={() => setEditingField(label)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: C.warmGray, fontSize: 11.5, padding: '0 4px', fontFamily: 'inherit', flexShrink: 0 }}>Edit</button>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Multilingual output */}
          <div style={{ background: 'white', borderRadius: 16, padding: '18px', marginBottom: 16, border: '1px solid rgba(0,0,0,0.06)' }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: C.charcoal, marginBottom: 12 }}>Generated Content</div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 14 }}>
              {['english', 'hindi', 'telugu'].map(l => (
                <button key={l} onClick={() => setOutputLang(l)} style={{ flex: 1, padding: '7px 4px', borderRadius: 9, border: outputLang === l ? 'none' : '1.5px solid rgba(0,0,0,0.1)', background: outputLang === l ? C.forest : 'white', color: outputLang === l ? 'white' : C.charcoal, fontSize: 12, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                  {l === 'english' ? 'English' : l === 'hindi' ? 'हिंदी' : 'తెలుగు'}
                </button>
              ))}
            </div>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.charcoal, marginBottom: 8 }}>{content.title}</div>
            <p style={{ fontSize: 13, color: C.warmGray, lineHeight: 1.6, marginBottom: 12 }}>{content.desc}</p>
            {content.highlights && (
              <div>
                {content.highlights.map((h: string) => (
                  <div key={h} style={{ fontSize: 12.5, color: C.forest, marginBottom: 4 }}>✓ {h}</div>
                ))}
              </div>
            )}
            <div style={{ marginTop: 12, fontSize: 11.5, color: C.warmGray, fontStyle: 'italic' }}>AI-generated content can be edited before publishing.</div>
          </div>
        </div>
      )}

      <button
        onClick={onNext}
        disabled={catalogState !== 'done'}
        className="tap-active"
        style={{ width: '100%', padding: '15px', background: catalogState === 'done' ? C.forest : C.muted, color: 'white', border: 'none', borderRadius: 13, fontSize: 15.5, fontWeight: 700, cursor: catalogState === 'done' ? 'pointer' : 'default', fontFamily: 'inherit' }}
      >
        Next: Pricing & Market →
      </button>
    </div>
  );
}

const MARKET_PRICE_RANGE = { min: 1350, max: 1700 };

function StepPricing({ onNext }: { onNext: () => void }) {
  const [costs, setCosts] = useState({ material: 650, labour: 350, packaging: 80, other: 0 });
  const [tier, setTier] = useState<'budget' | 'recommended' | 'premium'>('recommended');
  const [b2bEnabled, setB2bEnabled] = useState(false);
  const [moq, setMoq] = useState(20);
  const [b2bPrice, setB2bPrice] = useState(1350);

  const totalCost = Object.values(costs).reduce((s, v) => s + v, 0);
  const tierPrices = { budget: 1350, recommended: 1550, premium: 1900 };
  const selectedPrice = tierPrices[tier];
  const margin = selectedPrice - totalCost;

  return (
    <div style={{ padding: '20px' }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: C.gold, letterSpacing: 1.2, textTransform: 'uppercase' }}>Step 3 · Smart Pricing</span>
      <h2 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: C.charcoal, margin: '6px 0 6px', letterSpacing: -0.4 }}>Price your product right.</h2>
      <p style={{ fontSize: 13.5, color: C.warmGray, marginBottom: 20, lineHeight: 1.5 }}>Enter your costs — AI will suggest a competitive price based on market signals from comparable products.</p>

      {/* Cost breakdown */}
      <div style={{ background: 'white', borderRadius: 16, padding: '18px', marginBottom: 16, border: '1px solid rgba(0,0,0,0.06)' }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: C.charcoal, marginBottom: 14 }}>Your Costs</div>
        {([['material', 'Raw Material'], ['labour', 'Labour'], ['packaging', 'Packaging'], ['other', 'Other']] as const).map(([key, label]) => (
          <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <label style={{ fontSize: 13.5, color: C.charcoal, flex: 1 }}>{label}</label>
            <div style={{ display: 'flex', alignItems: 'center', gap: 2, background: C.sand, borderRadius: 8, padding: '6px 10px' }}>
              <span style={{ fontSize: 13, color: C.warmGray, fontWeight: 600 }}>₹</span>
              <input
                type="number"
                value={costs[key]}
                onChange={e => setCosts(prev => ({ ...prev, [key]: parseInt(e.target.value) || 0 }))}
                style={{ width: 60, border: 'none', background: 'none', fontSize: 14, fontWeight: 700, color: C.charcoal, fontFamily: 'inherit', textAlign: 'right', outline: 'none' }}
              />
            </div>
          </div>
        ))}
        <div style={{ borderTop: '1.5px solid rgba(0,0,0,0.07)', paddingTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 13.5, fontWeight: 700, color: C.charcoal }}>Total Cost</span>
          <span style={{ fontSize: 16, fontWeight: 800, color: C.charcoal }}>₹{totalCost.toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* Market signal */}
      <div style={{ background: 'rgba(196,146,42,0.08)', border: '1px solid rgba(196,146,42,0.25)', borderRadius: 14, padding: '14px 16px', marginBottom: 16 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: C.gold, letterSpacing: 1, textTransform: 'uppercase', marginBottom: 6 }}>Prototype Market Signal</div>
        <div style={{ fontSize: 13.5, color: C.charcoal, fontWeight: 600, marginBottom: 4 }}>Comparable products range</div>
        <div style={{ fontSize: 20, fontWeight: 800, color: C.terra, marginBottom: 4 }}>₹{MARKET_PRICE_RANGE.min.toLocaleString('en-IN')} – ₹{MARKET_PRICE_RANGE.max.toLocaleString('en-IN')}</div>
        <div style={{ fontSize: 12, color: C.warmGray }}>Based on similar handloom cotton sarees in the current market. Production version uses verified marketplace data.</div>
      </div>

      {/* Pricing tiers */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 13.5, fontWeight: 700, color: C.charcoal, marginBottom: 12 }}>Select Pricing Tier</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {([
            { id: 'budget' as const, label: 'Budget', price: 1350, margin: 1350 - totalCost, desc: 'Maximum reach, lower margin', accent: C.warmGray },
            { id: 'recommended' as const, label: 'Recommended', price: 1550, margin: 1550 - totalCost, desc: 'Best balance of reach and margin', accent: C.forest, badge: '★ Best balance' },
            { id: 'premium' as const, label: 'Premium', price: 1900, margin: 1900 - totalCost, desc: 'Premium positioning, niche buyers', accent: C.gold },
          ]).map(opt => (
            <button
              key={opt.id}
              onClick={() => setTier(opt.id)}
              className="tap-active"
              style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 16px', background: tier === opt.id ? `rgba(30,58,28,0.06)` : 'white', border: tier === opt.id ? `2px solid ${opt.accent}` : '1.5px solid rgba(0,0,0,0.09)', borderRadius: 14, cursor: 'pointer', fontFamily: 'inherit', textAlign: 'left' }}
            >
              <div style={{ width: 20, height: 20, borderRadius: '50%', border: `2px solid ${opt.accent}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {tier === opt.id && <div style={{ width: 10, height: 10, borderRadius: '50%', background: opt.accent }} />}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                  <span style={{ fontSize: 14.5, fontWeight: 700, color: C.charcoal }}>{opt.label}</span>
                  {opt.badge && <span style={{ fontSize: 11, background: C.forest, color: 'white', borderRadius: 5, padding: '2px 6px', fontWeight: 600 }}>{opt.badge}</span>}
                </div>
                <span style={{ fontSize: 12.5, color: C.warmGray }}>{opt.desc}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: opt.accent }}>₹{opt.price.toLocaleString('en-IN')}</div>
                <div style={{ fontSize: 11.5, color: opt.margin >= 0 ? '#2D5A27' : C.terra }}>Margin: ₹{opt.margin.toLocaleString('en-IN')}</div>
              </div>
            </button>
          ))}
        </div>

        <div style={{ background: 'rgba(30,58,28,0.05)', borderRadius: 12, padding: '14px 16px', marginTop: 12, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.charcoal }}>Estimated Margin</div>
            <div style={{ fontSize: 11.5, color: C.warmGray }}>at {tier} price</div>
          </div>
          <div style={{ fontSize: 22, fontWeight: 800, color: margin >= 0 ? C.forest : C.terra }}>₹{margin.toLocaleString('en-IN')}</div>
        </div>
      </div>

      {/* B2B */}
      <div style={{ background: 'white', borderRadius: 16, padding: '18px', border: '1px solid rgba(0,0,0,0.06)', marginBottom: 24 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: b2bEnabled ? 14 : 0 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.charcoal }}>B2B Listing</div>
            <div style={{ fontSize: 12.5, color: C.warmGray }}>Enable wholesale / bulk orders</div>
          </div>
          <button onClick={() => setB2bEnabled(v => !v)} style={{ width: 46, height: 26, borderRadius: 13, background: b2bEnabled ? C.forest : C.muted, border: 'none', cursor: 'pointer', position: 'relative', transition: 'background 0.2s', flexShrink: 0 }}>
            <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'white', position: 'absolute', top: 3, left: b2bEnabled ? 23 : 3, transition: 'left 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
          </button>
        </div>
        {b2bEnabled && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[['Wholesale Price (₹)', b2bPrice, (v: number) => setB2bPrice(v)], ['Min. Order Qty', moq, (v: number) => setMoq(v)]].map(([label, val, setter]) => (
              <div key={String(label)} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label style={{ fontSize: 13.5, color: C.charcoal }}>{String(label)}</label>
                <input type="number" value={val as number} onChange={e => (setter as (v: number) => void)(parseInt(e.target.value) || 0)} style={{ width: 80, border: '1.5px solid rgba(0,0,0,0.12)', borderRadius: 8, padding: '7px 10px', fontSize: 14, fontWeight: 700, color: C.charcoal, fontFamily: 'inherit', textAlign: 'right', outline: 'none' }} />
              </div>
            ))}
            {[['Stock Available', '45 units'], ['Capacity', '100/month'], ['Lead Time', '15 days'], ['Customisation', 'Available']].map(([l, v]) => (
              <div key={l} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13.5 }}>
                <span style={{ color: C.warmGray }}>{l}</span>
                <span style={{ fontWeight: 600, color: C.charcoal }}>{v}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      <button onClick={onNext} className="tap-active" style={{ width: '100%', padding: '15px', background: C.forest, color: 'white', border: 'none', borderRadius: 13, fontSize: 15.5, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
        Next: Review & Publish →
      </button>
    </div>
  );
}

const READINESS_ITEMS = [
  { label: 'Image quality', ok: true },
  { label: 'Product title', ok: true },
  { label: 'Description', ok: true },
  { label: 'Material & technique', ok: true },
  { label: 'Origin & location', ok: true },
  { label: 'Price', ok: true },
  { label: 'SEO keywords', ok: true },
  { label: 'Dimensions', ok: false },
  { label: 'Care instructions', ok: false },
];

const PRODUCT_IMG = 'https://images.unsplash.com/photo-1623310658847-33f12eaab710?w=400&h=400&fit=crop&auto=format';

function StepReview({ onPublish }: { onPublish: () => void }) {
  const [published, setPublished] = useState(false);

  const score = 91;
  const circumference = 2 * Math.PI * 42;
  const dashOffset = circumference - (score / 100) * circumference;

  if (published) {
    return (
      <div style={{ padding: '32px 24px', textAlign: 'center' }} className="fade-in">
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'rgba(74,124,66,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: 36 }}>🎉</div>
        <h2 className="font-display" style={{ fontSize: 26, fontWeight: 700, color: C.charcoal, marginBottom: 10, letterSpacing: -0.5 }}>Your store is live!</h2>
        <p style={{ fontSize: 15, color: C.warmGray, marginBottom: 24, lineHeight: 1.6 }}>Your product is now visible to buyers across India. Followers have been notified.</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 28, textAlign: 'center' }}>
          {[['Followers', '249'], ['Products', '13'], ['Views', '1,302'], ['Rating', '4.8 ★']].map(([l, v]) => (
            <div key={l} style={{ background: 'white', borderRadius: 12, padding: '14px', border: '1px solid rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: 20, fontWeight: 700, color: C.forest }}>{v}</div>
              <div style={{ fontSize: 12, color: C.warmGray }}>{l}</div>
            </div>
          ))}
        </div>
        <button onClick={onPublish} style={{ width: '100%', padding: '15px', background: C.forest, color: 'white', border: 'none', borderRadius: 13, fontSize: 15.5, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit' }}>
          View My Store →
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: C.gold, letterSpacing: 1.2, textTransform: 'uppercase' }}>Step 4 · Review & Publish</span>
      <h2 className="font-display" style={{ fontSize: 22, fontWeight: 600, color: C.charcoal, margin: '6px 0 6px', letterSpacing: -0.4 }}>Review your listing.</h2>
      <p style={{ fontSize: 13.5, color: C.warmGray, marginBottom: 20, lineHeight: 1.5 }}>Nothing goes live without your approval. Review everything before publishing.</p>

      {/* Readiness score */}
      <div style={{ background: 'white', borderRadius: 16, padding: '20px', border: '1px solid rgba(0,0,0,0.06)', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 20, alignItems: 'center', marginBottom: 16 }}>
          <div style={{ position: 'relative', width: 100, height: 100, flexShrink: 0 }}>
            <svg width="100" height="100" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke={C.muted} strokeWidth="8" />
              <circle cx="50" cy="50" r="42" fill="none" stroke={C.forest} strokeWidth="8" strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 50 50)"
                style={{ transition: 'stroke-dashoffset 1s ease-out' }}
              />
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
              <span className="font-display" style={{ fontSize: 24, fontWeight: 700, color: C.forest, lineHeight: 1 }}>{score}</span>
              <span style={{ fontSize: 10, color: C.warmGray }}>/ 100</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: C.charcoal, marginBottom: 4 }}>Marketplace Readiness</div>
            <div style={{ fontSize: 13, color: '#2D5A27', fontWeight: 600, marginBottom: 8 }}>Almost perfect!</div>
            <div style={{ fontSize: 12.5, color: C.warmGray, lineHeight: 1.5 }}>Add dimensions and care instructions to reach 100%</div>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {READINESS_ITEMS.map(item => (
            <span key={item.label} style={{ fontSize: 12, borderRadius: 6, padding: '4px 9px', background: item.ok ? 'rgba(74,124,66,0.1)' : 'rgba(196,146,42,0.1)', color: item.ok ? '#2D5A27' : '#8B6A0F', fontWeight: 500 }}>
              {item.ok ? '✓' : '⚠'} {item.label}
            </span>
          ))}
        </div>
      </div>

      {/* Listing preview */}
      <div style={{ background: 'white', borderRadius: 16, overflow: 'hidden', border: '1px solid rgba(0,0,0,0.06)', marginBottom: 16 }}>
        <img src={PRODUCT_IMG} alt="Product" style={{ width: '100%', height: 200, objectFit: 'cover', background: C.sand }} />
        <div style={{ padding: '16px' }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, color: C.charcoal, margin: '0 0 4px', lineHeight: 1.3 }}>Traditional Pochampally Ikat Cotton Saree</h3>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.forest, marginBottom: 8 }}>₹1,550</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 10 }}>
            {['Handmade', 'Handloom', 'Cotton', 'GI Tagged'].map(tag => (
              <span key={tag} style={{ fontSize: 12, background: C.sand, color: C.warmGray, borderRadius: 6, padding: '3px 9px', fontWeight: 500 }}>{tag}</span>
            ))}
          </div>
          <div style={{ fontSize: 12.5, color: C.warmGray, marginBottom: 10 }}>📍 Pochampally Artisan Cluster, Telangana</div>
          {[['Category', 'Handloom → Sarees'], ['Material', 'Handspun Cotton'], ['Technique', 'Ikat Double-Resist'], ['Languages', 'English, हिंदी, తెలుగు'], ['B2B', 'Available (MOQ 20)']].map(([l, v]) => (
            <div key={l} style={{ display: 'flex', gap: 10, marginBottom: 8, fontSize: 13 }}>
              <span style={{ color: C.warmGray, minWidth: 80, fontWeight: 500 }}>{l}</span>
              <span style={{ color: C.charcoal, fontWeight: 600 }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ background: 'rgba(30,58,28,0.06)', borderRadius: 12, padding: '12px 16px', marginBottom: 20, fontSize: 12.5, color: C.forest, fontWeight: 500, lineHeight: 1.5 }}>
        AI suggests → Artisan reviews → Artisan approves → Published
      </div>

      {/* Action buttons */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
        <button className="tap-active" style={{ flex: 1, padding: '12px', background: 'none', border: '1.5px solid rgba(0,0,0,0.15)', borderRadius: 11, fontSize: 14, fontWeight: 600, color: C.charcoal, cursor: 'pointer', fontFamily: 'inherit' }}>Edit</button>
        <button className="tap-active" style={{ flex: 1, padding: '12px', background: 'none', border: '1.5px solid rgba(0,0,0,0.15)', borderRadius: 11, fontSize: 14, fontWeight: 600, color: C.charcoal, cursor: 'pointer', fontFamily: 'inherit' }}>Preview</button>
      </div>
      <button onClick={() => setPublished(true)} className="tap-active" style={{ width: '100%', padding: '16px', background: C.forest, color: 'white', border: 'none', borderRadius: 13, fontSize: 16, fontWeight: 700, cursor: 'pointer', fontFamily: 'inherit', boxShadow: '0 4px 18px rgba(30,58,28,0.3)' }}>
        Publish Listing →
      </button>
    </div>
  );
}

export default function AddProductScreen() {
  const [step, setStep] = useState(0);
  const { setArtisanTab, setNewlyPublished } = useApp();

  const handlePublish = () => {
    setNewlyPublished(true);
    setArtisanTab('store');
  };

  return (
    <div style={{ background: C.ivory, minHeight: '100%' }} className="fade-in">
      {/* Header */}
      <div style={{ background: C.ivory, padding: '20px 20px 0', position: 'sticky', top: 0, zIndex: 5 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <h1 className="font-display" style={{ fontSize: 20, fontWeight: 700, color: C.charcoal, margin: 0, letterSpacing: -0.3 }}>Add Product</h1>
            <p style={{ fontSize: 12, color: C.warmGray, margin: '2px 0 0' }}>Step {step + 1} of {STEPS.length}</p>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {step > 0 && (
              <button onClick={() => setStep(s => s - 1)} style={{ background: C.sand, border: 'none', borderRadius: 10, padding: '8px 14px', fontSize: 13, fontWeight: 600, color: C.charcoal, cursor: 'pointer', fontFamily: 'inherit' }}>← Back</button>
            )}
          </div>
        </div>

        {/* Step indicators */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 4, paddingBottom: 16, borderBottom: '1px solid rgba(0,0,0,0.06)' }}>
          {STEPS.map((s, i) => (
            <div key={s} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
              <div style={{ width: '100%', height: 4, borderRadius: 99, background: i <= step ? C.forest : C.muted, transition: 'background 0.3s' }} />
              <span style={{ fontSize: 9.5, color: i <= step ? C.forest : C.warmGray, fontWeight: i === step ? 700 : 400, textAlign: 'center', lineHeight: 1.2 }}>{s}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ paddingBottom: 32 }}>
        {step === 0 && <StepImageStudio onNext={() => setStep(1)} />}
        {step === 1 && <StepCatalog onNext={() => setStep(2)} />}
        {step === 2 && <StepPricing onNext={() => setStep(3)} />}
        {step === 3 && <StepReview onPublish={handlePublish} />}
      </div>
    </div>
  );
}
