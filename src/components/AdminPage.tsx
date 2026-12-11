import React, { useState } from 'react';

const prefixes = [
  "Mr.",
  "Mrs.",
  "Miss",
  "Mr. & Mrs.",
  "Family",
  "Dear"
];

export const AdminPage: React.FC = () => {
  const [prefix, setPrefix] = useState(prefixes[0]);
  const [name, setName] = useState('');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const handleGenerate = () => {
    if (!name.trim()) return;
    const url = new URL(window.location.origin);
    url.searchParams.set('prefix', prefix);
    url.searchParams.set('name', name.trim());
    setGeneratedLink(url.toString());
    setCopiedLink(false);
    setCopiedMessage(false);
  };

  const getMessageTemplate = () => {
    return `Dear ${prefix} ${name.trim()} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

📅 Monday, 25th January 2027 at 9.00 AM
📍 The Epitome Hotel, Kurunegala

Please view our wedding invitation and all the event details through the link below 🌐:

${generatedLink}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ Hiruni & Dilshan`;
  };

  const handleCopyLink = async () => {
    if (!generatedLink) return;
    try {
      await navigator.clipboard.writeText(generatedLink);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch (err) {
      console.error('Failed to copy link', err);
    }
  };

  const handleCopyMessage = async () => {
    if (!generatedLink) return;
    try {
      await navigator.clipboard.writeText(getMessageTemplate());
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch (err) {
      console.error('Failed to copy message', err);
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center p-6 font-sans">
      <div className="bg-[#2E1A47] p-8 rounded-2xl shadow-2xl w-full max-w-md border border-[#7E57C2]/30 relative z-10">
        <h1 className="text-3xl font-serif text-[#7E57C2] mb-8 text-center" style={{ textShadow: "0 0 20px rgba(126,87,194,0.5)" }}>Hiruni &amp; Dilshan<br/><span className="text-lg">Link Generator</span></h1>
        
        <div className="space-y-6">
          <div>
            <label className="block text-[#A0A0A0] text-xs uppercase tracking-widest mb-2 font-bold">Prefix</label>
            <select 
              value={prefix} 
              onChange={(e) => setPrefix(e.target.value)}
              className="w-full bg-black/50 border border-[#7E57C2]/50 text-[#7E57C2] rounded-lg p-3 focus:outline-none focus:border-[#7E57C2] transition-colors cursor-pointer"
            >
              {prefixes.map(p => <option key={p} value={p}>{p}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-[#A0A0A0] text-xs uppercase tracking-widest mb-2 font-bold">Guest Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Kasun"
              className="w-full bg-black/50 border border-[#7E57C2]/50 text-[#7E57C2] rounded-lg p-3 focus:outline-none focus:border-[#7E57C2] transition-colors placeholder:text-[#7E57C2]/30"
            />
          </div>

          <button 
            onClick={handleGenerate}
            disabled={!name.trim()}
            className="w-full py-3 bg-gradient-to-r from-[#7E57C2] to-[#91763A] text-[#111111] font-extrabold uppercase tracking-[0.2em] text-sm rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity mt-4 shadow-[0_0_15px_rgba(126,87,194,0.3)]"
          >
            Generate Link
          </button>

          {generatedLink && (
            <div className="mt-8 p-5 bg-black/60 border border-[#7E57C2]/30 rounded-lg text-[#A0A0A0] text-sm flex flex-col gap-4">
              <div className="break-all selection:bg-[#7E57C2] selection:text-white">
                <p className="font-semibold text-[#7E57C2] mb-1">Generated Link:</p>
                <p>{generatedLink}</p>
              </div>
              <div className="break-words whitespace-pre-wrap bg-black/40 p-3 rounded border border-white/5 text-xs leading-relaxed">
                {getMessageTemplate()}
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3 mt-2">
                <button 
                  onClick={handleCopyLink}
                  className="flex-1 py-2 border border-[#7E57C2] text-[#7E57C2] font-bold uppercase tracking-wider text-xs rounded-lg hover:bg-[#7E57C2]/10 transition-colors flex items-center justify-center gap-2"
                >
                  {copiedLink ? '✓ Copied!' : 'Copy Link Only'}
                </button>
                <button 
                  onClick={handleCopyMessage}
                  className="flex-1 py-2 bg-[#7E57C2] text-[#111111] font-bold uppercase tracking-wider text-xs rounded-lg hover:bg-[#91763A] transition-colors flex items-center justify-center gap-2"
                >
                  {copiedMessage ? '✓ Copied!' : 'Copy Full Message'}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      
      {/* Background aesthetics */}
      <div className="absolute inset-0 pointer-events-none opacity-20" style={{ background: "radial-gradient(circle at center, #7E57C2 0%, transparent 70%)" }} />
    </div>
  );
};
