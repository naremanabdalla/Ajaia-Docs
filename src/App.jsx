import React, { useState, useEffect } from 'react';
import Editor from './components/Editor';
import { FilePlus, Upload, Share2, UserCheck, Shield, FileText, FolderSync } from 'lucide-react';

// حسابات وهمية جاهزة للاختبار السريع (Seeded Accounts)
const USERS = {
  USER_A: 'nariman@ajaia.com',
  USER_B: 'reviewer@ajaia.com'
};

const INITIAL_DOCS = [
  {
    id: 'doc-1',
    title: 'Welcome to Ajaia Docs 🚀',
    content: '<h1>Hello there!</h1><p>This is a lightweight collaborative document editor built to demonstrate full-stack product engineering workflow.</p><ul><li>Try editing this text.</li><li>Use the sharing feature to share it with the reviewer.</li></ul>',
    owner: USERS.USER_A,
    sharedWith: []
  }
];

export default function App() {
  const [documents, setDocuments] = useState(() => {
    const saved = localStorage.getItem('ajaia_docs');
    return saved ? JSON.parse(saved) : INITIAL_DOCS;
  });
  
  const [currentUser, setCurrentUser] = useState(USERS.USER_A);
  const [activeDocId, setActiveDocId] = useState(documents[0]?.id || null);

  // حفظ تلقائي في الـ LocalStorage كل ما الداتا تتغير
  useEffect(() => {
    localStorage.setItem('ajaia_docs', JSON.stringify(documents));
  }, [documents]);

  const activeDoc = documents.find(d => d.id === activeDocId);

  // فلترة المستندات بناءً على من يملكها أو من شاركها معك
  const myDocs = documents.filter(d => d.owner === currentUser);
  const sharedWithMe = documents.filter(d => d.sharedWith.includes(currentUser));

  // 1. ميزة إنشاء مستند جديد
  const createNewDocument = () => {
    const newDoc = {
      id: `doc-${Date.now()}`,
      title: 'Untitled Document',
      content: '<p>Start typing your content here...</p>',
      owner: currentUser,
      sharedWith: []
    };
    setDocuments([newDoc, ...documents]);
    setActiveDocId(newDoc.id);
  };

  // 2. ميزة تعديل اسم المستند
  const renameDocument = (id, newTitle) => {
    setDocuments(documents.map(d => d.id === id ? { ...d, title: newTitle || 'Untitled Document' } : d));
  };

  // 3. ميزة تعديل المحتوى من الـ Editor
  const updateContent = (newContent) => {
    setDocuments(documents.map(d => d.id === activeDocId ? { ...d, content: newContent } : d));
  };

  // 4. ميزة رفع الملفات (.txt أو .md) وتحويلها لمستند
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const textContent = event.target.result;
      const newDoc = {
        id: `doc-${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ""), // حذف الامتداد من الاسم
        content: `<h1>${file.name}</h1><p>${textContent.replace(/\n/g, '<br>')}</p>`,
        owner: currentUser,
        sharedWith: []
      };
      setDocuments([newDoc, ...documents]);
      setActiveDocId(newDoc.id);
      alert('File imported successfully as a new document!');
    };
    reader.readAsText(file);
  };

  // 5. ميزة المشاركة المبسطة
  const handleShare = () => {
    if (!activeDoc) return;
    if (activeDoc.owner !== currentUser) {
      alert("Only the owner can share this document.");
      return;
    }
    const targetUser = currentUser === USERS.USER_A ? USERS.USER_B : USERS.USER_A;
    
    if (activeDoc.sharedWith.includes(targetUser)) {
      alert(`Already shared with ${targetUser}`);
      return;
    }

    setDocuments(documents.map(d => d.id === activeDocId ? { ...d, sharedWith: [...d.sharedWith, targetUser] } : d));
    alert(`Document successfully shared with ${targetUser}! Switch users at the top to test access.`);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 text-gray-800 font-sans">
      {/* البار العلوي لإدارة المستخدمين والاختبار */}
      <header className="bg-slate-900 text-white px-6 py-3 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2">
          <FolderSync className="text-blue-400 animate-spin-slow" />
          <span className="font-bold text-lg tracking-wide">Ajaia <span className="text-blue-400 font-medium">Docs</span></span>
          <span className="bg-blue-500/20 text-blue-300 text-xs px-2 py-0.5 rounded border border-blue-500/30 font-mono ml-2">AI-Native Build</span>
        </div>
        
        {/* ميزة التبديل السريع بين المستخدمين لمحاكاة الـ Full-Stack Sharing */}
        <div className="flex items-center gap-3 bg-slate-800 px-4 py-1.5 rounded-lg border border-slate-700">
          <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
            <UserCheck size={14} /> Active User:
          </span>
          <select 
            value={currentUser} 
            onChange={(e) => {
              setCurrentUser(e.target.value);
              setActiveDocId(null); // ريست المستند النشط عند التبديل لبيان الفصل بين الحسابات
            }}
            className="bg-slate-950 text-sm text-white font-semibold rounded px-2 py-1 border border-slate-600 focus:outline-none focus:border-blue-500"
          >
            <option value={USERS.USER_A}>Nariman (Owner) - {USERS.USER_A}</option>
            <option value={USERS.USER_B}>Reviewer (Guest) - {USERS.USER_B}</option>
          </select>
        </div>
      </header>

      {/* منطقة الشغل الرئيسية */}
      <div className="flex flex-1 overflow-hidden">
        {/* القائمة الجانبية (Sidebar) */}
        <aside className="w-64 bg-white border-r border-gray-200 flex flex-col p-4 gap-6">
          <button 
            onClick={createNewDocument}
            className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-xl shadow-sm transition-all"
          >
            <FilePlus size={18} /> New Document
          </button>

          {/* ميزة رفع الملفات */}
          <div className="border border-dashed border-gray-300 rounded-xl p-3 bg-gray-50 hover:bg-gray-100 transition relative">
            <input 
              type="file" 
              accept=".txt,.md" 
              onChange={handleFileUpload} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <div className="flex flex-col items-center gap-1 text-center text-xs text-gray-500">
              <Upload size={20} className="text-gray-400" />
              <p><span className="text-blue-600 font-semibold">Click to upload</span> .txt or .md</p>
            </div>
          </div>

          {/* قائمة المستندات الخاصة بي */}
          <div className="flex-1 overflow-y-auto space-y-4">
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Shield size={12} /> My Documents ({myDocs.length})
              </h3>
              {myDocs.map(doc => (
                <button
                  key={doc.id}
                  onClick={() => setActiveDocId(doc.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 truncate transition ${activeDocId === doc.id ? 'bg-blue-50 text-blue-700 font-medium' : 'hover:bg-gray-100 text-gray-600'}`}
                >
                  <FileText size={16} className={activeDocId === doc.id ? 'text-blue-600' : 'text-gray-400'} />
                  <span className="truncate">{doc.title}</span>
                </button>
              ))}
            </div>

            {/* قائمة المستندات المشتركة معي */}
            <div>
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Share2 size={12} /> Shared With Me ({sharedWithMe.length})
              </h3>
              {sharedWithMe.map(doc => (
                <button
                  key={doc.id}
                  onClick={() => setActiveDocId(doc.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm flex items-center gap-2 truncate transition ${activeDocId === doc.id ? 'bg-emerald-50 text-emerald-700 font-medium' : 'hover:bg-gray-100 text-gray-600'}`}
                >
                  <Share2 size={16} className={activeDocId === doc.id ? 'text-emerald-600' : 'text-gray-400'} />
                  <span className="truncate">{doc.title}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* مساحة التعديل الرئيسية */}
        <main className="flex-1 p-6 flex flex-col gap-4 overflow-hidden">
          {activeDoc ? (
            <>
              {/* ترويسة المستند النشط */}
              <div className="flex justify-between items-center bg-white p-3 border border-gray-200 rounded-xl shadow-sm">
                <input 
                  type="text" 
                  value={activeDoc.title}
                  onChange={(e) => renameDocument(activeDoc.id, e.target.value)}
                  disabled={activeDoc.owner !== currentUser} // منع تعديل الاسم لو مش المالك
                  className="text-xl font-bold text-gray-800 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-blue-600 focus:outline-none px-1 rounded transition w-1/2"
                  placeholder="Untitled Document"
                />
                
                <div className="flex items-center gap-3">
                  <span className="text-xs px-2.5 py-1 rounded-full bg-gray-100 border text-gray-600 font-medium">
                    Owner: {activeDoc.owner === currentUser ? 'You' : activeDoc.owner.split('@')[0]}
                  </span>
                  
                  {activeDoc.owner === currentUser && (
                    <button
                      onClick={handleShare}
                      className="flex items-center gap-1.5 bg-gray-900 hover:bg-gray-800 text-white text-sm font-medium py-1.5 px-3 rounded-lg shadow-sm transition"
                    >
                      <Share2 size={14} /> Share
                    </button>
                  )}
                </div>
              </div>

              {/* مكون المحرر الفعلي */}
              <div className="flex-1 overflow-hidden">
                <Editor 
                  content={activeDoc.content} 
                  onChange={updateContent} 
                  docId={activeDoc.id} 
                />
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-2">
              <FileText size={48} className="text-gray-300 stroke-[1.5]" />
              <p className="text-sm">Select a document or create a new one to start editing.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}