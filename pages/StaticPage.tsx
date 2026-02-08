
import React from 'react';

const StaticPage: React.FC<{ title: string }> = ({ title }) => {
  return (
    <div className="max-w-4xl mx-auto bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-slate-100">
      <h1 className="text-4xl md:text-5xl font-black text-slate-800 mb-8 border-b-4 border-rose-600 pb-4 inline-block">{title}</h1>
      
      <div className="prose prose-lg text-slate-700 space-y-6 leading-relaxed">
        <p className="text-xl font-bold text-rose-600">స్వాగతం! మీరు 'గమనిక' తెలుగు వార్తా వెబ్‌సైట్‌ను సందర్శించినందుకు ధన్యవాదాలు.</p>
        
        <p>గమనిక (GAMANIKA) తెలుగు రాష్ట్రాల్లో మరియు ప్రపంచవ్యాప్తంగా జరుగుతున్న తాజా పరిణామాలను ఎప్పటికప్పుడు మీకు అందించడానికి కట్టుబడి ఉంది. రాజకీయాలు, క్రీడలు, సినిమా, టెక్నాలజీ మరియు సామాజిక అంశాలపై నిష్పక్షపాతంగా, ఖచ్చితమైన సమాచారాన్ని అందించడమే మా లక్ష్యం.</p>
        
        <div className="bg-slate-50 p-6 rounded-2xl my-10 border-l-4 border-slate-300">
          <h3 className="font-bold text-slate-800 mb-2">మా లక్ష్యం:</h3>
          <p>సత్యానికి కట్టుబడి, సామాజిక బాధ్యతతో వార్తలను ప్రజలకు చేరవేయడం. ఏ వర్గానికీ కొమ్ముకాయకుండా వాస్తవాలను వెలుగులోకి తీసుకురావడం.</p>
        </div>

        <p>ఈ పేజీ ప్రస్తుతం డెమో కంటెంట్‌తో నింపబడింది. అడ్మిన్ ప్యానెల్ ద్వారా మీరు ఇక్కడ కనిపించే పూర్తి సమాచారాన్ని మార్చుకోవచ్చు. వెబ్‌సైట్ నిర్వహణలో మీకు ఎలాంటి సందేహాలు ఉన్నా మమ్మల్ని సంప్రదించవచ్చు.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
           <div className="bg-rose-50 p-6 rounded-xl">
              <h4 className="font-bold text-rose-700 mb-2">సంప్రదించండి:</h4>
              <p className="text-sm">ఇమెయిల్: info@gamanika.com</p>
              <p className="text-sm">ఫోన్: +91 98765 43210</p>
           </div>
           <div className="bg-slate-100 p-6 rounded-xl">
              <h4 className="font-bold text-slate-700 mb-2">చిరునామా:</h4>
              <p className="text-sm">జూబ్లీ హిల్స్, హైదరాబాద్, తెలంగాణ, 500033.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default StaticPage;
