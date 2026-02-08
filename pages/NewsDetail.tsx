
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useApp } from '../App';
import { NewsPost } from '../types';
import { Calendar, User, Eye, Share2, Facebook, Twitter, MessageCircle, Volume2, Loader2 } from 'lucide-react';
import NewsCard from '../components/common/NewsCard';
import { GoogleGenAI, Modality } from "@google/genai";

const NewsDetail: React.FC = () => {
  const { slug } = useParams();
  const { posts, setPosts } = useApp();
  const [post, setPost] = useState<NewsPost | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoadingAudio, setIsLoadingAudio] = useState(false);

  useEffect(() => {
    const found = posts.find(p => p.slug === slug);
    if (found) {
      setPost(found);
      setPosts(prev => prev.map(p => p.id === found.id ? { ...p, views: p.views + 1 } : p));
    }
    window.scrollTo(0, 0);
  }, [slug, posts, setPosts]);

  const handleListen = async () => {
    if (!post) return;
    if (isPlaying) return;

    setIsLoadingAudio(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `వార్త శీర్షిక: ${post.title}. వివరాలు: ${post.excerpt}`;
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash-preview-tts",
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: 'Kore' }, // Warm/Professional voice
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
        const bytes = decodeBase64(base64Audio);
        const audioBuffer = await decodeAudioData(bytes, audioCtx, 24000, 1);
        
        const source = audioCtx.createBufferSource();
        source.buffer = audioBuffer;
        source.connect(audioCtx.destination);
        
        source.onended = () => setIsPlaying(false);
        setIsPlaying(true);
        source.start();
      }
    } catch (error) {
      console.error("Audio failed:", error);
      alert("క్షమించండి, ఆడియో ప్లే చేయడంలో ఇబ్బంది కలిగింది.");
    } finally {
      setIsLoadingAudio(false);
    }
  };

  // PCM Decoding Helpers
  function decodeBase64(base64: string) {
    const binaryString = atob(base64);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    return bytes;
  }

  async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
    const dataInt16 = new Int16Array(data.buffer);
    const frameCount = dataInt16.length / numChannels;
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    for (let channel = 0; channel < numChannels; channel++) {
      const channelData = buffer.getChannelData(channel);
      for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
      }
    }
    return buffer;
  }

  if (!post) {
    return <div className="py-20 text-center text-xl font-bold">వార్త కనుగొనబడలేదు...</div>;
  }

  const related = posts
    .filter(p => p.category === post.category && p.id !== post.id && p.isPublished)
    .slice(0, 3);

  const dateStr = new Date(post.publishDate).toLocaleDateString('te-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
      <article className="lg:col-span-8 bg-white p-6 md:p-10 rounded-2xl shadow-sm border border-slate-100">
        <header className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <Link to={`/category/${post.category}`} className="text-rose-600 font-bold uppercase tracking-wider text-xs hover:underline">
              {post.category}
            </Link>
            <button 
              onClick={handleListen}
              disabled={isLoadingAudio}
              className={`flex items-center gap-2 px-4 py-2 rounded-full font-bold text-sm transition ${
                isPlaying 
                ? 'bg-rose-100 text-rose-600 animate-pulse' 
                : 'bg-slate-100 text-slate-700 hover:bg-rose-600 hover:text-white'
              }`}
            >
              {isLoadingAudio ? <Loader2 size={16} className="animate-spin" /> : <Volume2 size={16} />}
              {isPlaying ? 'వింటున్నారు...' : 'వార్త వినండి'}
            </button>
          </div>
          <h1 className="text-3xl md:text-5xl font-black text-slate-800 leading-tight mb-6">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-500 border-y py-4">
            <span className="flex items-center gap-2"><User size={16} className="text-rose-500" /> {post.author}</span>
            <span className="flex items-center gap-2"><Calendar size={16} className="text-rose-500" /> {dateStr}</span>
            <span className="flex items-center gap-2"><Eye size={16} className="text-rose-500" /> {post.views} వ్యూస్</span>
          </div>
        </header>

        <img src={post.image} alt={post.title} className="w-full h-auto rounded-xl mb-10 shadow-lg" />

        <div className="prose prose-lg max-w-none text-slate-700 leading-relaxed mb-10" dangerouslySetInnerHTML={{ __html: post.content }}>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {post.tags.map(tag => (
            <span key={tag} className="bg-slate-100 text-slate-600 px-3 py-1 rounded-full text-xs font-medium">#{tag}</span>
          ))}
        </div>

        {/* Sharing */}
        <div className="border-t pt-8">
           <h3 className="text-lg font-bold mb-4 flex items-center gap-2"><Share2 size={20} /> ఈ వార్తను షేర్ చేయండి:</h3>
           <div className="flex gap-4 overflow-x-auto pb-2">
              <button className="flex items-center gap-2 bg-[#1877F2] text-white px-4 py-2 rounded-lg hover:opacity-90 transition font-bold whitespace-nowrap"><Facebook size={20}/> Facebook</button>
              <button className="flex items-center gap-2 bg-[#1DA1F2] text-white px-4 py-2 rounded-lg hover:opacity-90 transition font-bold whitespace-nowrap"><Twitter size={20}/> Twitter</button>
              <button className="flex items-center gap-2 bg-[#25D366] text-white px-4 py-2 rounded-lg hover:opacity-90 transition font-bold whitespace-nowrap"><MessageCircle size={20}/> WhatsApp</button>
           </div>
        </div>
      </article>

      <aside className="lg:col-span-4 space-y-10">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 sticky top-28">
           <h3 className="text-xl font-bold mb-6 border-l-4 border-rose-600 pl-3">సంబంధిత వార్తలు</h3>
           <div className="space-y-6">
              {related.map(r => <NewsCard key={r.id} post={r} variant="horizontal" />)}
              {related.length === 0 && <p className="text-gray-400 text-sm">మరిన్ని వార్తలు త్వరలో...</p>}
           </div>
        </div>
      </aside>
    </div>
  );
};

export default NewsDetail;
