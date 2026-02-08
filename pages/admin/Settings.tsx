
import React, { useState } from 'react';
import { useApp } from '../../App';
import { Save, Info, Mail, Phone, Share2 } from 'lucide-react';

const AdminSettings: React.FC = () => {
  const { settings, setSettings } = useApp();
  const [localSettings, setLocalSettings] = useState(settings);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setLocalSettings(prev => ({
        ...prev,
        [parent]: {
          ...(prev[parent as keyof typeof prev] as any),
          [child]: value
        }
      }));
    } else {
      setLocalSettings(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSettings(localSettings);
    alert('సెట్టింగులు సేవ్ చేయబడ్డాయి!');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-800">సైట్ సెట్టింగులు</h1>
        <p className="text-gray-500">వెబ్‌సైట్ ప్రధాన సమాచారం మరియు అప్పీయరెన్స్</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-8">
           {/* General Section */}
           <section className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2 border-b pb-2"><Info size={20} className="text-rose-600" /> సాధారణ సమాచారం</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">వెబ్‌సైట్ పేరు</label>
                    <input name="siteName" value={localSettings.siteName} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">లోగో URL</label>
                    <input name="logoUrl" value={localSettings.logoUrl} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                 </div>
              </div>
              <div>
                 <label className="block text-sm font-bold text-slate-700 mb-2">ఫుటర్ అబౌట్ టెక్స్ట్</label>
                 <textarea name="footerAbout" value={localSettings.footerAbout} onChange={handleChange} rows={3} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
              </div>
           </section>

           {/* Contact Section */}
           <section className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2 border-b pb-2"><Mail size={20} className="text-rose-600" /> సంప్రదింపు సమాచారం</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">కాంటాక్ట్ ఇమెయిల్</label>
                    <input name="contactEmail" value={localSettings.contactEmail} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">కాంటాక్ట్ ఫోన్</label>
                    <input name="contactPhone" value={localSettings.contactPhone} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                 </div>
              </div>
           </section>

           {/* Social Media */}
           <section className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2 border-b pb-2"><Share2 size={20} className="text-rose-600" /> సోషల్ మీడియా లింకులు</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 text-blue-600">Facebook</label>
                    <input name="socialLinks.facebook" value={localSettings.socialLinks.facebook} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 text-sky-500">Twitter</label>
                    <input name="socialLinks.twitter" value={localSettings.socialLinks.twitter} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 text-red-600">YouTube</label>
                    <input name="socialLinks.youtube" value={localSettings.socialLinks.youtube} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                 </div>
                 <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2 text-green-600">WhatsApp</label>
                    <input name="socialLinks.whatsapp" value={localSettings.socialLinks.whatsapp} onChange={handleChange} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none" />
                 </div>
              </div>
           </section>

           <div className="pt-8">
              <button type="submit" className="bg-slate-900 text-white font-black px-10 py-4 rounded-xl flex items-center gap-2 hover:bg-slate-800 transition shadow-xl">
                 <Save size={20} /> మార్పులను సేవ్ చేయండి
              </button>
           </div>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
