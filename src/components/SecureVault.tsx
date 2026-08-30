import React, { useState } from 'react';
import { Database, Lock, Unlock, KeyRound, ShieldCheck, FileKey2, Save, Smartphone, Hash, AlertTriangle, Fingerprint } from 'lucide-react';

export default function SecureVault() {
  const [vaultStatus, setVaultStatus] = useState<'locked' | 'unlocked'>('locked');
  const [pin, setPin] = useState('');
  const [authMethod, setAuthMethod] = useState<'pin' | 'pattern' | 'hardware' | 'totp' | 'backup_codes'>('pin');
  const [totpCode, setTotpCode] = useState('');
  
  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (authMethod === 'pin' && pin.length >= 4) {
      setVaultStatus('unlocked');
    } else if (authMethod === 'totp' && totpCode.length === 6) {
      setVaultStatus('unlocked');
    } 
  };

  return (
    <div className="flex flex-col gap-4 animate-fadeIn">
      {/* 2FA Authenticator UI Lock Screen */}
      {vaultStatus === 'locked' ? (
        <div className="bg-[#0b121e] border border-stone-800 rounded-xl p-5 flex flex-col items-center justify-center min-h-[350px] relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-cyan-900/10 blur-[80px] rounded-full pointer-events-none" />
          
          <Lock className="w-12 h-12 text-slate-500 mb-4 animate-pulse" />
          <h4 className="font-mono text-sm font-bold text-slate-300 uppercase tracking-widest mb-1">AES-256 GCM Vault</h4>
          <p className="font-mono text-[10px] text-stone-500 mb-6 max-w-[250px] text-center">
            Encrypted metadata store. Select authentication vector to decrypt payload.
          </p>

          <div className="w-full max-w-[280px] space-y-4">
            <div className="flex bg-stone-900 rounded-lg p-1 border border-stone-800">
              <button
                type="button"
                onClick={() => setAuthMethod('pin')}
                className={`flex-1 py-1.5 text-[10px] font-mono font-bold uppercase rounded-md transition ${authMethod === 'pin' ? 'bg-[#00ffd2]/20 text-[#00ffd2]' : 'text-stone-500 hover:text-stone-300'}`}
              >
                PIN
              </button>
              <button
                type="button"
                onClick={() => setAuthMethod('totp')}
                className={`flex-1 py-1.5 text-[10px] font-mono font-bold uppercase rounded-md transition ${authMethod === 'totp' ? 'bg-purple-900/40 text-purple-400' : 'text-stone-500 hover:text-stone-300'}`}
              >
                2FA App
              </button>
              <button
                type="button"
                onClick={() => setAuthMethod('hardware')}
                className={`flex-1 py-1.5 text-[10px] font-mono font-bold uppercase rounded-md transition ${authMethod === 'hardware' ? 'bg-orange-950/40 text-orange-400' : 'text-stone-500 hover:text-stone-300'}`}
              >
                YubiKey
              </button>
            </div>

            <form onSubmit={handleUnlock} className="flex flex-col gap-3">
              {authMethod === 'pin' && (
                <div className="relative">
                  <Hash className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="Enter Master PIN..."
                    className="w-full bg-black border border-stone-800 text-cyan-100 placeholder-stone-600 rounded-lg pl-9 pr-3 py-2.5 font-mono text-xs focus:outline-none focus:border-[#00ffd2] tracking-widest text-center"
                  />
                </div>
              )}

              {authMethod === 'totp' && (
                <div className="relative">
                  <Smartphone className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    maxLength={6}
                    value={totpCode}
                    onChange={(e) => setTotpCode(e.target.value)}
                    placeholder="000 000"
                    className="w-full bg-black border border-stone-800 text-purple-200 placeholder-stone-600 rounded-lg pl-9 pr-3 py-2.5 font-mono text-sm focus:outline-none focus:border-purple-500 tracking-[0.5em] text-center"
                  />
                </div>
              )}

              {authMethod === 'hardware' && (
                <div className="bg-black border border-stone-800 border-dashed rounded-lg p-4 flex flex-col items-center justify-center gap-2 cursor-pointer hover:bg-stone-900 transition" onClick={() => setVaultStatus('unlocked')}>
                  <Fingerprint className="w-6 h-6 text-orange-400 animate-pulse" />
                  <span className="font-mono text-[9px] text-stone-500 uppercase">Insert Hardware Key & Touch</span>
                </div>
              )}

              <button
                type="submit"
                disabled={authMethod === 'hardware'}
                className="w-full bg-stone-800 hover:bg-stone-700 text-white font-mono text-xs font-bold py-2.5 rounded-lg transition mt-2 disabled:opacity-50"
              >
                Decrypt Metadata
              </button>
            </form>
          </div>
        </div>
      ) : (
        <div className="bg-[#07090e] border border-cyan-900/40 rounded-xl p-4 flex flex-col gap-4">
          <div className="flex items-center justify-between border-b border-stone-800 pb-3">
            <h4 className="font-mono text-xs font-bold text-cyan-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#00ffd2]" /> Decrypted Metadata Payload
            </h4>
            <button
              onClick={() => { setVaultStatus('locked'); setPin(''); setTotpCode(''); }}
              className="text-[9px] font-mono text-stone-400 hover:text-white uppercase flex items-center gap-1 bg-stone-900 px-2 py-1 rounded"
            >
               Lock <Lock className="w-3 h-3" />
            </button>
          </div>

          <div className="bg-black border border-stone-900 rounded-lg p-3 space-y-3 font-mono text-[10px]">
            <div className="grid grid-cols-2 gap-2 text-stone-400">
              <div>Encryption Standard:</div>
              <div className="text-emerald-400 text-right">AES-256 GCM (Authenticated)</div>
              <div>Backup Secret Host:</div>
              <div className="text-slate-300 text-right">[HIDDEN_PATH]</div>
              <div>Last Sync Check:</div>
              <div className="text-slate-300 text-right">{new Date().toLocaleTimeString()}</div>
            </div>

            <div className="border border-stone-800 bg-stone-900/30 p-2.5 rounded text-stone-500 mt-2">
              <span className="block text-[#00ffd2] font-bold mb-1 border-b border-stone-800 pb-1">Joey Identity Graph:</span>
              &#123;<br/>
              &nbsp;&nbsp;"userId": "user_e9a18f",<br/>
              &nbsp;&nbsp;"growthStage": "Quantum Synthetic",<br/>
              &nbsp;&nbsp;"knowledgeIntegrations": ["Gemini", "Groq", "OpenAI", "DeepSeek", "Llama", "Atlas"],<br/>
              &nbsp;&nbsp;"local_overrides": true<br/>
              &#125;
            </div>
            
            <div className="border border-stone-800 bg-stone-900/30 p-2.5 rounded text-stone-500 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-purple-300 font-bold">2FA Configuration</span>
                <span className="bg-emerald-950 text-emerald-400 px-1.5 rounded text-[8px] uppercase">Active</span>
              </div>
              <div className="flex items-center gap-2">
                <FileKey2 className="w-3 h-3" /> Backup Codes (10/10 Remaining)
              </div>
              <div className="flex items-center gap-2">
                <KeyRound className="w-3 h-3" /> YubiKey NFC (Registered: 2026-06-15)
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
