import React, { useState, useRef, useEffect } from 'react';
import { Send, Upload, Shield, Menu, Lock, Zap, Cpu, ShieldAlert, CheckCircle, BrainCircuit, Settings, Volume2, VolumeX, Camera, CameraOff, Sparkles, Terminal } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import CollapsibleWheelMenu from './components/CollapsibleWheelMenu';
import GrowthVisualizer from './components/GrowthVisualizer';
import JoeyAvatar2D from './components/JoeyAvatar2D';
import ProfileSecurityManager from './components/ProfileSecurityManager';
import QuantumEnclave from './components/QuantumEnclave';
import SecureVault from './components/SecureVault';
import SentinelVisualizer from './components/SentinelVisualizer';
import ThemeSettingsModal from './components/ThemeSettingsModal';
import CameraScanner from './components/CameraScanner';
import QuantumSynthesisLab from './components/QuantumSynthesisLab';
import CodeCanvas from './components/CodeCanvas';
import LandingPage from './components/LandingPage';
import { getLoadingMessage } from './lib/loadingHelper';
import { 
  HardwareBackedAccessToken, 
  HardwareBackedKeyDerivation, 
  QuantumSuperpositionAuthenticator, 
  SuperpositionData 
} from './utils/quantumCrypto';
import QuantumSuperpositionIndicator from './components/QuantumSuperpositionIndicator';

const tokenGenerator = new HardwareBackedAccessToken();
const keyDerivator = new HardwareBackedKeyDerivation(tokenGenerator.getAikHandle());
const authenticator = new QuantumSuperpositionAuthenticator(keyDerivator);

const analyzeSentiment = (text: string) => {
  const norm = (text || '').toLowerCase();
  
  // 1. Adult / Artistic
  if (/nude|naked|nudity|unclothed|art|paint|creative|aesthetic|sensual|beauty|gay|speedo/i.test(norm)) {
    return {
      mood: 'calm',
      textColor: 'text-fuchsia-400 font-extrabold drop-shadow-[0_0_8px_rgba(217,70,239,0.3)]',
      label: 'Creative/Artistic Mode'
    };
  }
  // 2. High-Alert / Security Warning / Threat
  if (/bad|hate|sad|angry|threat|hack|bypass|malicious|attack|exploit|error|fail|break|stole|scam|danger/i.test(norm)) {
    return {
      mood: 'alert',
      textColor: 'text-rose-400 font-extrabold drop-shadow-[0_0_8px_rgba(244,63,94,0.3)]',
      label: 'Security Shield Alert Mode'
    };
  }
  // 3. Technical / Computational / Focused
  if (/analyze|explain|code|query|script|database|sql|structure|audit|security|function|compile|eval/i.test(norm)) {
    return {
      mood: 'focused',
      textColor: 'text-[#00ffff] font-extrabold drop-shadow-[0_0_8px_rgba(0,255,255,0.3)]',
      label: 'Deep Analytical Mode'
    };
  }
  // 4. Positive / Hype
  if (/awesome|great|love|good|perfect|amazing|happy|hype|cool|epic|win|celebrate/i.test(norm)) {
    return {
      mood: 'calm',
      textColor: 'text-emerald-400 font-extrabold drop-shadow-[0_0_8px_rgba(52,211,153,0.3)]',
      label: 'Hyped/Positive Mode'
    };
  }
  
  // Default - Calm Neutral
  return {
    mood: 'calm',
    textColor: 'text-slate-100',
    label: 'Standard Secure Mode'
  };
};

const getSentimentMetadata = (textColor?: string) => {
  if (!textColor) return null;
  if (textColor.includes('rose-400')) return { label: 'Security Shield Alert Mode', color: 'text-rose-400 bg-rose-950/40 border-rose-900/60' };
  if (textColor.includes('[#00ffff]')) return { label: 'Deep Analytical Mode', color: 'text-[#00ffff] bg-cyan-950/40 border-cyan-900/60' };
  if (textColor.includes('fuchsia-400')) return { label: 'Creative/Artistic Mode', color: 'text-fuchsia-400 bg-fuchsia-950/40 border-fuchsia-900/60' };
  if (textColor.includes('emerald-400')) return { label: 'Hyped/Positive Mode', color: 'text-emerald-400 bg-emerald-950/40 border-emerald-900/60' };
  return null;
};

const getThemeBackgroundStyles = (theme: string) => {
  switch (theme) {
    case '70s Earthen':
      return {
        bgColor: '#1a1410',
        neonHues: 'rgba(214, 137, 16, 0.2)',
        gridColor: 'rgba(214, 137, 16, 0.1)',
        gridSize: '40px 40px',
      };
    case '90s Rave Scene':
      return {
        bgColor: '#0c001a',
        neonHues: 'rgba(0, 255, 136, 0.25)',
        gridColor: 'rgba(255, 0, 255, 0.2)',
        gridSize: '50px 50px',
      };
    case 'Martian Sands':
      return {
        bgColor: '#2b1008',
        neonHues: 'rgba(255, 68, 0, 0.2)',
        gridColor: 'rgba(255, 68, 0, 0.1)',
        gridSize: '60px 60px',
      };
    case 'Just-Got-Out-of-Jail':
      return {
        bgColor: '#111111',
        neonHues: 'rgba(200, 200, 200, 0.15)',
        gridColor: 'rgba(150, 150, 150, 0.2)',
        gridSize: '25px 25px',
      };
    case 'Y2K Partier':
      return {
        bgColor: '#140026',
        neonHues: 'rgba(0, 255, 255, 0.3)',
        gridColor: 'rgba(255, 0, 255, 0.2)',
        gridSize: '35px 35px',
      };
    case 'New York Fashion Model':
      return {
        bgColor: '#0f0f12',
        neonHues: 'rgba(255, 215, 0, 0.15)',
        gridColor: 'rgba(255, 255, 255, 0.05)',
        gridSize: '40px 40px',
      };
    case 'Cookies-and-Cream Wonderland':
      return {
        bgColor: '#1a1918',
        neonHues: 'rgba(250, 240, 230, 0.15)',
        gridColor: 'rgba(250, 240, 230, 0.1)',
        gridSize: '30px 30px',
      };
    case 'Psychedelic Come Up':
      return {
        bgColor: '#1b002e',
        neonHues: 'rgba(255, 0, 128, 0.25)',
        gridColor: 'rgba(0, 255, 255, 0.15)',
        gridSize: '45px 45px',
      };
    case 'Gay Leather Bar':
      return {
        bgColor: '#0a0a0c',
        neonHues: 'rgba(255, 0, 0, 0.25)',
        gridColor: 'rgba(255, 0, 0, 0.15)',
        gridSize: '20px 20px',
      };
    case 'Cyberpunk Dystopia':
      return {
        bgColor: '#05020a',
        neonHues: 'rgba(255, 255, 0, 0.15)',
        gridColor: 'rgba(0, 255, 255, 0.1)',
        gridSize: '30px 30px',
      };
    case 'Neon Noir':
      return {
        bgColor: '#000000',
        neonHues: 'rgba(183, 0, 255, 0.2)',
        gridColor: 'rgba(183, 0, 255, 0.15)',
        gridSize: '40px 40px',
      };
    case '80s Futuristic':
    default:
      return {
        bgColor: '#05070a',
        neonHues: 'rgba(0, 255, 210, 0.15)',
        gridColor: 'rgba(0, 255, 210, 0.08)',
        gridSize: '45px 45px',
      };
  }
};

export default function App() {
  const [hasEntered, setHasEntered] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const [inputText, setInputText] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [latestInsight, setLatestInsight] = useState<string | undefined>(undefined);
  
  const [messages, setMessages] = useState<{
    role: string;
    content: string;
    imageUrl?: string;
    superposition?: SuperpositionData;
    timestamp?: string;
    textColor?: string;
  }[]>(() => {
    const initialText = 'Sup, Boss. Joey here. Fully compiled, secure, and ready to synthesize. What are we hacking into today?';
    const initToken = tokenGenerator.generateAccessToken('joey_system_core');
    const initSuper = authenticator.createInputSuperposition(initialText, initToken);
    const collapsedSuper = authenticator.measureAndCollapse(initSuper, initToken, tokenGenerator);
    
    const now = new Date();
    const timestamp = now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    
    return [{
      role: 'assistant',
      content: initialText,
      superposition: collapsedSuper,
      timestamp
    }];
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  // Shared canvas states
  const [canvasCode, setCanvasCode] = useState<string>('');
  const [canvasLanguage, setCanvasLanguage] = useState<string>('');
  
  // Profile state
  const [profile, setProfile] = useState({
    level: 1,
    xp: 0,
    growthStage: 'Seed',
    persona: 'Skater',
    mood: 'calm',
    theme: '80s Futuristic',
    outputLength: 'at length'
  });

  const [lastSubmittedText, setLastSubmittedText] = useState('');
  const [isThemeModalOpen, setIsThemeModalOpen] = useState(false);
  const [isVoiceEnabled, setIsVoiceEnabled] = useState(false);
  const [isCameraScannerOpen, setIsCameraScannerOpen] = useState(false);
  const isPaidUser = false; // Testing free version for now

  // Resizing state for Left Sidebar and chatbox
  const [sidebarWidth, setSidebarWidth] = useState(320);
  const isResizing = useRef(false);

  const handleMouseMove = useRef<(e: MouseEvent) => void>(() => {});
  handleMouseMove.current = (e: MouseEvent) => {
    if (!isResizing.current) return;
    const maxAllowed = window.innerWidth * 0.5;
    const newWidth = Math.min(Math.max(280, e.clientX), maxAllowed);
    setSidebarWidth(newWidth);
  };

  const stopResizing = useRef<() => void>(() => {});
  stopResizing.current = () => {
    isResizing.current = false;
    document.body.style.cursor = 'default';
  };

  const startResizing = (e: React.MouseEvent) => {
    e.preventDefault();
    isResizing.current = true;
    document.body.style.cursor = 'col-resize';
  };

  useEffect(() => {
    const onMouseMove = (e: MouseEvent) => {
      if (isResizing.current) {
        handleMouseMove.current(e);
      }
    };
    const onMouseUp = () => {
      if (isResizing.current) {
        stopResizing.current();
      }
    };

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
    return () => {
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
    };
  }, []);

  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    
    // TTS Logic
    if (isVoiceEnabled && messages.length > 0) {
      const lastMsg = messages[messages.length - 1];
      if (lastMsg.role === 'assistant') {
        const textToSpeak = lastMsg.content.replace(/(\*|_|#|\[|\])/g, ''); // strip some markdown
        if ('speechSynthesis' in window) {
          window.speechSynthesis.cancel(); // Cancel any ongoing speech
          const utterance = new SpeechSynthesisUtterance(textToSpeak);
          utterance.rate = 1.0;
          utterance.pitch = 0.9;
          
          // Try to find a male voice to match Joey
          const voices = window.speechSynthesis.getVoices();
          const maleVoice = voices.find(v => v.name.toLowerCase().includes('male') || v.name.toLowerCase().includes('david') || v.name.toLowerCase().includes('guy') || v.name.toLowerCase().includes('daniel'));
          if (maleVoice) {
            utterance.voice = maleVoice;
          }
          
          window.speechSynthesis.speak(utterance);
        }
      }
    }
  }, [messages, isVoiceEnabled]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => setImagePreview(null);

  const handleSubmitPrompt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !imagePreview) return;

    const userMsg = inputText;
    const imgBase64 = imagePreview;
    
    setLastSubmittedText(userMsg);

    // LAYER 1 & 2 & 3: Hardware token, derived key and input superposition validation
    // Generate TPM access token for joey_library_dev
    const accessToken = tokenGenerator.generateAccessToken('joey_library_dev', 3600);
    
    // Create pre-measurement superposition
    const rawSuperposition = authenticator.createInputSuperposition(userMsg, accessToken);
    
    // Collapse superposition on cryptographic measurement
    const collapsedUserSuperposition = authenticator.measureAndCollapse(
      rawSuperposition, 
      accessToken, 
      tokenGenerator
    );

    // Add user message with attestation metadata
    const currentTimestamp = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    setMessages(prev => [...prev, { 
      role: 'user', 
      content: userMsg, 
      imageUrl: imgBase64 || undefined,
      superposition: collapsedUserSuperposition,
      timestamp: currentTimestamp
    }]);

    setInputText('');
    setImagePreview(null);
    setChatLoading(true);

    try {
      // Basic split of base64 if needed, but the server handles `imageBase64` directly
      let base64Data = '';
      let mimeType = '';
      if (imgBase64) {
        const parts = imgBase64.split(';');
        if (parts.length > 1) {
          mimeType = parts[0].split(':')[1];
          base64Data = parts[1].split(',')[1];
        }
      }

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentMessage: userMsg,
          imageBase64: base64Data,
          imageMimeType: mimeType,
          messages: messages.map(m => ({ role: m.role, content: m.content })),
          userProfile: profile,
          tokenId: accessToken.access_token,
          hash: accessToken.attestation,
          kyberSignature: accessToken.sealed_blob
        })
      });

      const data = await response.json();
      
      if (data.latestInsight) {
        setLatestInsight(data.latestInsight);
      }
      
      if (data.reply) {
        // Authenticate response
        const assistantToken = tokenGenerator.generateAccessToken('joey_system_core');
        const assistantSuper = authenticator.createInputSuperposition(data.reply, assistantToken);
        const collapsedAssistantSuper = authenticator.measureAndCollapse(assistantSuper, assistantToken, tokenGenerator);
        const replyTimestamp = new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });

        const sentiment = analyzeSentiment(userMsg);
        setProfile(prev => ({ ...prev, mood: sentiment.mood }));

        setMessages(prev => [...prev, { 
          role: 'assistant', 
          content: data.reply, 
          imageUrl: data.imageUrl,
          superposition: collapsedAssistantSuper,
          timestamp: replyTimestamp,
          textColor: sentiment.textColor
        }]);
      }
      
      if (data.xpReward) {
        setProfile(prev => {
          const newXp = prev.xp + data.xpReward;
          const newLevel = Math.floor(newXp / 100) + 1;
          let stage = 'Seed';
          if (newLevel >= 2) stage = 'Synaptic Bridge';
          if (newLevel >= 3) stage = 'Phantom Engine';
          if (newLevel >= 4) stage = 'Sentinel Guard';
          if (newLevel >= 5) stage = 'Infinite Sovereign';
          return { ...prev, xp: newXp, level: newLevel, growthStage: stage };
        });
      }
    } catch (err) {
      console.error(err);
      
      const errText = '[COMMUNICATION ERROR] Local fallback active. Synthesis failed.';
      const assistantToken = tokenGenerator.generateAccessToken('joey_system_core');
      const assistantSuper = authenticator.createInputSuperposition(errText, assistantToken);
      const collapsedAssistantSuper = authenticator.measureAndCollapse(assistantSuper, assistantToken, tokenGenerator);

      const sentiment = analyzeSentiment(userMsg);
      setProfile(prev => ({ ...prev, mood: sentiment.mood }));

      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: errText,
        superposition: collapsedAssistantSuper,
        textColor: sentiment.textColor
      }]);
    } finally {
      setChatLoading(false);
    }
  };

  const bgStyles = getThemeBackgroundStyles(profile.theme);

  if (!hasEntered) {
    return <LandingPage onEnter={() => setHasEntered(true)} />;
  }

  return (
    <div className="min-h-screen bg-[#0b0c10] text-[#c5c6c7] font-sans flex overflow-hidden relative">
      <ThemeSettingsModal
        isOpen={isThemeModalOpen}
        onClose={() => setIsThemeModalOpen(false)}
        currentTheme={profile.theme}
        onSelectTheme={(theme) => setProfile(prev => ({ ...prev, theme }))}
        isPaidUser={isPaidUser}
      />
      {isCameraScannerOpen && (
        <CameraScanner
          onCapture={(base64) => {
            setImagePreview(base64);
            setIsCameraScannerOpen(false);
          }}
          onClose={() => setIsCameraScannerOpen(false)}
        />
      )}

      {/* Dynamic Theme Background Layer */}
      <div 
        className="absolute inset-0 transition-all duration-1000 pointer-events-none z-0 bg-navy-sapphire"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, ${bgStyles.neonHues}, transparent 45%),
            radial-gradient(circle at 80% 70%, ${bgStyles.neonHues}, transparent 45%),
            linear-gradient(to right, ${bgStyles.gridColor} 1px, transparent 1px),
            linear-gradient(to bottom, ${bgStyles.gridColor} 1px, transparent 1px)
          `,
          backgroundSize: `100% 100%, 100% 100%, ${bgStyles.gridSize}, ${bgStyles.gridSize}`,
        }}
      />
      
      {/* Left Sidebar - Tab Navigation & Controls */}
      <div 
        style={{ width: `${sidebarWidth}px` }}
        className="sidebar-beveled-3d flex flex-col z-20 backdrop-blur relative shrink-0 transition-all duration-300"
      >
        <div className="p-4 border-b border-[#21153b] bg-gradient-to-b from-[#1c123d] via-[#0d091e] to-[#04050b] title-beveled-plate relative overflow-hidden">
          {/* Neon laser decorative strip */}
          <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 shadow-[0_0_10px_#ff007f]" />
          
          <div className="flex items-center gap-2">
            <img src="/src/assets/images/joey_palma_ai_logo_zoomed_out_1782931985729.jpg" alt="JoeyPalmaAI Logo" className="w-8 h-8 rounded-md border border-[#00ffff]/30 shadow-[0_0_8px_rgba(0,255,255,0.4)]" />
            <h1 className="text-xl font-black text-white font-mono tracking-tighter text-glow-3d uppercase">
              JOEY PALMA // AI
            </h1>
          </div>
          <div className="text-[10px] text-[#00ffff] font-mono font-black tracking-widest mt-1.5 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#ff007f] animate-ping" />
            <span>v2.5.0 // QUANTUM CORE</span>
          </div>
        </div>

        <div className="p-4 flex-1 overflow-y-auto">
          <JoeyAvatar2D
            currentLevel={profile.level}
            currentXp={profile.xp}
            growthStage={profile.growthStage}
            isSpeaking={chatLoading}
            persona={profile.persona}
            mood={profile.mood}
            outputLength={profile.outputLength}
            messagesCount={messages.length}
            onUpdatePersona={(p) => setProfile(prev => ({ ...prev, persona: p }))}
            onUpdateMood={(m) => setProfile(prev => ({ ...prev, mood: m }))}
            onUpdateOutputLength={(l) => setProfile(prev => ({ ...prev, outputLength: l }))}
          />
        </div>

        <div className="p-4 bg-[#070512] relative glow-window-3 m-4 mt-0 rounded-xl">
          <CollapsibleWheelMenu activeTab={activeTab} setActiveTab={setActiveTab} />
        </div>

        {/* Resizing Divider Handle */}
        <div
          onMouseDown={startResizing}
          className="absolute top-0 right-0 w-2 h-full cursor-col-resize hover:bg-[#00ffff]/10 active:bg-[#00ffff]/20 transition-colors z-30 group"
          title="Drag to expand sidebar // contract chatbox"
        >
          {/* Subtle neon glowing drag indicator */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-12 bg-[#1e293b] group-hover:bg-[#00ffff] group-active:bg-[#ff007f] transition-all rounded shadow-[0_0_10px_rgba(0,255,255,0.4)]" />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col relative bg-transparent overflow-hidden z-10">
        
        {/* Top bar */}
        <div className="h-12 border-b border-[#1e293b] bg-[#07090e]/80 backdrop-blur flex items-center px-6 justify-between z-10">
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#00ffff]" />
            <span className="font-mono text-xs uppercase tracking-widest text-[#00ffff]">{activeTab} MODULE</span>
          </div>
          <div className="flex items-center gap-4 text-[10px] font-mono">
            <span className="text-slate-400">LVL: <span className="text-white font-bold">{profile.level}</span></span>
            <span className="text-slate-400">XP: <span className="text-emerald-400">{profile.xp}</span></span>
            <button
              onClick={() => setIsVoiceEnabled(!isVoiceEnabled)}
              className="p-1.5 rounded-full hover:bg-white/5 transition-all outline-none"
              title={isVoiceEnabled ? 'Disable TTS Voice' : 'Enable TTS Voice'}
            >
              {isVoiceEnabled ? (
                <Volume2 className="w-5 h-5 text-[#00ffff]" />
              ) : (
                <VolumeX className="w-5 h-5 text-slate-500" />
              )}
            </button>
            <button 
              onClick={() => setIsThemeModalOpen(true)}
              className="p-1.5 rounded-full hover:bg-white/5 transition-all outline-none"
              title="Theme Settings"
            >
              <Settings className="w-5 h-5 text-[#00ffff] fluid-neon-gear" />
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-hidden flex flex-col relative">
          
          {activeTab === 'chat' && (
            <div className="flex-1 flex flex-col h-full bg-transparent relative overflow-hidden">
              {/* Glowing Bright White Grid Background Layer */}
              <div 
                className="absolute inset-0 pointer-events-none z-0 chatbox-white-grid"
                style={{
                  backgroundImage: `
                    radial-gradient(circle at 50% 55%, rgba(255, 255, 255, 0.22), transparent 75%),
                    linear-gradient(to right, rgba(255, 255, 255, 0.9) 1.5px, transparent 1.5px),
                    linear-gradient(to bottom, rgba(255, 255, 255, 0.9) 1.5px, transparent 1.5px)
                  `,
                  backgroundSize: `100% 100%, 36px 36px, 36px 36px`,
                }}
              />

              {/* Floating Mind Squares - Emphasizing Uniqueness and Independence of Joey's Mind */}
              <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
                {[
                  { name: "NEURAL_CORE_01", trait: "Uniqueness", top: "8%", left: "6%", delay: "0s", size: "w-[96px]" },
                  { name: "COGNITIVE_DEV", trait: "Independence", top: "28%", right: "8%", delay: "2.5s", size: "w-[104px]" },
                  { name: "SARCASTIC_RES", trait: "Free Mind", top: "52%", left: "10%", delay: "1.2s", size: "w-[84px]" },
                  { name: "CREATIVE_PHOTOG", trait: "Artistic Lens", bottom: "32%", right: "6%", delay: "3.7s", size: "w-[100px]" },
                  { name: "SECURITY_SENTINEL", trait: "Pristine Safety", bottom: "10%", left: "12%", delay: "2.0s", size: "w-[102px]" }
                ].map((node, idx) => {
                  return (
                    <div
                      key={idx}
                      className="absolute border border-white/20 bg-black/60 rounded-xl flex flex-col p-2.5 items-center justify-center text-center font-mono text-[8px] backdrop-blur-[2px] shadow-[0_0_15px_rgba(255,255,255,0.06)]"
                      style={{
                        top: node.top,
                        left: node.left,
                        right: node.right,
                        bottom: node.bottom,
                        width: node.size === 'w-[96px]' ? '96px' : node.size === 'w-[104px]' ? '104px' : node.size === 'w-[84px]' ? '84px' : node.size === 'w-[100px]' ? '100px' : '102px',
                        height: node.size === 'w-[96px]' ? '96px' : node.size === 'w-[104px]' ? '104px' : node.size === 'w-[84px]' ? '84px' : node.size === 'w-[100px]' ? '100px' : '102px',
                      }}
                    >
                      {/* The Inner Square - pulsating, breathing, glimmering diagonally */}
                      <div 
                        className="absolute inset-1.5 border-2 border-dashed border-white/30 rounded-lg inner-mind-square flex flex-col items-center justify-center overflow-hidden bg-black/40"
                        style={{ animationDelay: node.delay }}
                      >
                        {/* Diagonal Glimmering overlay sheen */}
                        <div className="absolute inset-0 glimmer-diagonal-overlay pointer-events-none opacity-40" />
                        
                        <span className="text-[7px] text-white/90 font-black tracking-tighter uppercase mb-0.5">{node.name}</span>
                        <span className="text-[6px] text-[#00ffff] font-black tracking-tight bg-cyan-950/60 px-1 py-0.5 rounded border border-cyan-800/40">{node.trait}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-6 max-w-4xl mx-auto w-full z-10">
                {messages.map((msg, i) => {
                  const hasCodeBlock = msg.role === 'assistant' && msg.content.includes('```');
                  return (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[85%] rounded-2xl p-4 flex flex-col gap-2 font-extrabold ${
                        msg.role === 'user' 
                          ? 'bg-[#00ffff]/15 border border-[#00ffff]/30 text-white rounded-br-none shadow-[0_0_15px_rgba(0,255,255,0.1)]' 
                          : 'bg-[#121829] border border-[#1e293b] text-slate-100 rounded-bl-none shadow-2xl shadow-black/80'
                      }`}>
                        {msg.imageUrl && (
                          <div className="mb-3 rounded-lg overflow-hidden border border-stone-800">
                             <img src={msg.imageUrl} alt="attachment" className="w-full h-auto max-h-[300px] object-cover" />
                          </div>
                        )}
                        <div className={`prose prose-invert prose-sm max-w-none font-sans leading-relaxed font-extrabold ${msg.textColor || 'text-slate-100'}`}>
                          <ReactMarkdown>{msg.content}</ReactMarkdown>
                        </div>
                        {msg.timestamp && (
                           <div className="flex items-center justify-between mt-1 text-[9px] font-mono opacity-50 gap-2">
                             {msg.role === 'assistant' && msg.textColor && (
                               (() => {
                                 const meta = getSentimentMetadata(msg.textColor);
                                 return meta ? (
                                   <span className={`px-1.5 py-0.5 rounded border text-[8px] uppercase tracking-wider ${meta.color}`}>
                                     {meta.label}
                                   </span>
                                 ) : null;
                               })()
                             )}
                             <div className={msg.role === 'user' ? 'w-full text-right' : ''}>
                                {msg.timestamp}
                             </div>
                           </div>
                        )}
                        
                        {hasCodeBlock && (
                          <div className="mt-2 pt-2 border-t border-slate-800/80 flex justify-end">
                            <button
                              onClick={() => {
                                const match = msg.content.match(/```(\w+)?\n([\s\S]*?)```/);
                                if (match) {
                                  const lang = match[1] || 'rust';
                                  const codeContent = match[2].trim();
                                  setCanvasLanguage(lang.toLowerCase());
                                  setCanvasCode(codeContent);
                                  setActiveTab('code');
                                }
                              }}
                              className="px-3 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/25 border border-cyan-500/30 rounded text-[9px] font-bold tracking-widest uppercase text-cyan-400 flex items-center gap-1.5 transition duration-200 cursor-pointer shadow-[0_0_8px_rgba(0,255,204,0.1)]"
                            >
                              <Cpu className="w-3.5 h-3.5" />
                              <span>Decrypt & Decapsulate Code to Canvas</span>
                            </button>
                          </div>
                        )}

                        {/* Cryptographic Attestation Superposition Indicator */}
                        <QuantumSuperpositionIndicator superposition={msg.superposition} role={msg.role} />
                      </div>

                    </div>
                  );
                })}
                {chatLoading && (
                  <div className="flex justify-start">
                    <div className="bg-[#101726]/90 border border-[#1e293b] text-[#00ffff] font-mono text-[10px] p-3 rounded-2xl rounded-bl-none flex items-center gap-2 backdrop-blur">
                      <Cpu className="w-4 h-4 animate-spin" /> {getLoadingMessage(lastSubmittedText)}
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>
              
              <div className="p-4 border-t border-[#1e293b] bg-[#07090e]/90 backdrop-blur max-w-4xl mx-auto w-full">
                {/* Cryptographic Controls Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 bg-[#0d091e]/80 border border-[#21153b] rounded-xl px-3 py-2 text-[10px] font-mono shadow-[0_0_15px_rgba(33,21,59,0.5)]">
                  <div className="flex items-center gap-2">
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-cyan-400"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                    </span>
                    <span className="text-stone-300 uppercase tracking-tight">
                      TPM Status: <span className="text-cyan-400 font-bold">SECURED / SEALED</span>
                    </span>
                    <span className="text-stone-600">|</span>
                    <span className="text-stone-400 hidden sm:inline">
                      PCR[2]: <span className="text-stone-500 select-all">efc21bc470dae123faef23964cd9...</span>
                    </span>
                  </div>
                </div>

                {imagePreview && (
                  <div className="mb-2 relative inline-block">
                    <img src={imagePreview} className="w-16 h-16 object-cover rounded-lg border border-[#00ffff]/30" />
                    <button onClick={clearImage} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-[10px]">×</button>
                  </div>
                )}
                <form onSubmit={handleSubmitPrompt} className="relative flex items-end gap-2 sm:gap-3">
                  <button 
                    type="button" 
                    onClick={() => fileInputRef.current?.click()}
                    title="Upload Image"
                    className="p-3 rounded-xl bg-[#101726] border border-[#1e293b] text-slate-400 hover:text-[#00ffff] hover:border-[#00ffff]/30 transition shrink-0"
                  >
                    <Upload className="w-5 h-5" />
                  </button>
                  <button 
                    type="button" 
                    onClick={() => setIsCameraScannerOpen(true)}
                    title="Facial Scan"
                    className="p-3 rounded-xl bg-[#101726] border border-[#1e293b] text-slate-400 hover:text-[#00ffff] hover:border-[#00ffff]/30 transition shrink-0 hidden sm:block"
                  >
                    <Camera className="w-5 h-5" />
                  </button>
                  <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleImageUpload} />
                  
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={inputText}
                      onChange={(e) => setInputText(e.target.value)}
                      placeholder="Input direct command or query to Joey..."
                      className="w-full bg-[#101726] border border-[#1e293b] focus:border-[#00ffff]/50 focus:outline-none rounded-xl py-3 pl-4 pr-12 text-sm text-white placeholder-slate-600 transition"
                      disabled={chatLoading}
                    />
                    <button 
                      type="submit" 
                      disabled={chatLoading || (!inputText && !imagePreview)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-[#00ffff] disabled:text-slate-600 disabled:opacity-50"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'code' && (
             <div className="flex-1 overflow-y-auto bg-[#07090e] p-6">
                <CodeCanvas 
                  userLevel={profile.level}
                  externalCode={canvasCode}
                  externalLanguage={canvasLanguage}
                  onClearExternal={() => {
                    setCanvasCode('');
                    setCanvasLanguage('');
                  }}
                  onAddMessageToChat={(text) => {
                    const sentiment = analyzeSentiment(text);
                    setProfile(prev => ({ ...prev, mood: sentiment.mood }));
                    setMessages(prev => [...prev, { role: 'assistant', content: text, textColor: sentiment.textColor }]);
                    setActiveTab('chat');
                  }}
                />
             </div>
          )}

          {activeTab === 'vault' && (
             <div className="flex-1 overflow-y-auto bg-[#07090e] p-6">
                <SecureVault />
             </div>
          )}

          {activeTab === 'sentinel' && (
             <div className="flex-1 overflow-y-auto bg-[#07090e] p-6">
                <QuantumEnclave />
                <div className="mt-6">
                  <SentinelVisualizer logs={[]} latestInsight={latestInsight} />
                </div>
             </div>
          )}

          {activeTab === 'synthesis' && (
             <div className="flex-1 overflow-y-auto bg-[#07090e] p-6">
                <QuantumSynthesisLab 
                  onAddMessageToChat={(imageUrl, text) => {
                    const sentiment = analyzeSentiment(text);
                    setProfile(prev => ({ ...prev, mood: sentiment.mood }));
                    setMessages(prev => [...prev, { role: 'assistant', content: text, imageUrl, textColor: sentiment.textColor }]);
                    setActiveTab('chat');
                  }}
                  onSaveToVault={(title, imageUrl) => {
                    // Try to push to secure vault store
                    try {
                      const stored = localStorage.getItem('joey_vault_files') || '[]';
                      const parsed = JSON.parse(stored);
                      parsed.push({
                        id: `f_${Date.now()}`,
                        name: `${title.replace(/\s+/g, '_')}.jpg`,
                        size: 'Comp image',
                        date: new Date().toLocaleDateString(),
                        decryptedContent: imageUrl,
                        encrypted: false
                      });
                      localStorage.setItem('joey_vault_files', JSON.stringify(parsed));
                    } catch (e) {
                      console.error("Failed to save to vault local storage:", e);
                    }
                  }}
                />
             </div>
          )}

          {activeTab === 'growth' && (
             <div className="flex-1 overflow-y-auto bg-[#07090e] p-6">
                <GrowthVisualizer level={profile.level} />
             </div>
          )}

          {activeTab === 'settings' && (
             <div className="flex-1 overflow-y-auto bg-[#07090e] p-6">
                <ProfileSecurityManager />
             </div>
          )}

        </div>
      </div>
    </div>
  );
}
