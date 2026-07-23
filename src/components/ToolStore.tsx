import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CustomTool } from '../types';
import { Lock, FileCode, CheckCircle, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PremiumModal } from './PremiumModal';

export const ToolStore: React.FC = () => {
  const { language, customTools, user, purchaseRequests, previewAsStudent } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedTool, setSelectedTool] = useState<CustomTool | null>(null);
  const [viewingToolId, setViewingToolId] = useState<string | null>(null);
  
  // Check if a tool is unlocked for the current user
  const hasToolAccess = (tool: CustomTool) => {
    if (user?.role === 'admin' && !previewAsStudent) return true;
    if (!tool.isPremium && !tool.isPaid) return true;
    return (purchaseRequests || []).some(
      (req) =>
        req.userId === (user?.email || 'guest') &&
        req.itemId === tool.id &&
        req.itemType === 'feature' &&
        req.status === 'approved'
    );
  };

  // Extract unique categories
  const categories = ['all', ...Array.from(new Set(customTools.map(t => t.category[language] || t.category['ur'])))];

  const filteredTools = activeCategory === 'all' 
    ? customTools 
    : customTools.filter(t => (t.category[language] || t.category['ur']) === activeCategory);

  const displayTool = customTools.find(t => t.id === viewingToolId);

  if (viewingToolId && displayTool) {
    return (
      <div className="space-y-4 max-w-6xl mx-auto h-[80vh] flex flex-col">
        <div className="flex items-center justify-between border-b pb-4">
          <h2 className="text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-100">
            {displayTool.title[language] || displayTool.title['ur']}
          </h2>
          <button 
            onClick={() => setViewingToolId(null)}
            className="flex items-center gap-2 bg-neutral-200 dark:bg-neutral-800 px-4 py-2 rounded-lg font-urdu text-sm"
          >
            <ChevronRight size={16} />
            واپسی
          </button>
        </div>
        <div className="flex-1 bg-white dark:bg-neutral-900 rounded-3xl shadow-sm border border-neutral-200 overflow-hidden">
          <iframe 
            srcDoc={displayTool.htmlCode}
            className="w-full h-full border-none"
            title={displayTool.title[language] || displayTool.title['ur']}
            sandbox="allow-scripts allow-forms allow-popups"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold text-amber-600 dark:text-amber-500 font-urdu">
          تعلیمی ٹولز اور ایپس
        </h2>
        <p className="text-neutral-500 font-urdu max-w-2xl mx-auto">
          یہاں سے آپ مختلف اے آئی جنریٹڈ ٹولز اور تعلیمی ویب ایپس استعمال کر سکتے ہیں۔ 
        </p>
      </div>

      {/* Categories Horizontal Scroll */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-hide" dir="rtl">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-6 py-2.5 rounded-full font-bold text-sm font-urdu transition-all border ${
              activeCategory === cat 
                ? 'bg-amber-600 text-white border-amber-600 shadow-md' 
                : 'bg-white dark:bg-neutral-900 text-neutral-600 border-neutral-200 hover:border-amber-500'
            }`}
          >
            {cat === 'all' ? 'تمام (All)' : cat}
          </button>
        ))}
      </div>

      {/* Tool Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredTools.length === 0 ? (
          <div className="col-span-full py-16 text-center text-neutral-400 font-urdu">
            کوئی ٹول موجود نہیں ہے۔ ایڈمین پینل سے مزید ٹولز شامل کریں۔
          </div>
        ) : (
          filteredTools.map((tool) => (
            <div 
              key={tool.id}
              className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-5 shadow-sm hover:shadow-md transition-all group flex flex-col h-full cursor-pointer relative overflow-hidden"
              onClick={() => {
                if (!hasToolAccess(tool)) {
                  setSelectedTool(tool);
                } else {
                  setViewingToolId(tool.id);
                }
              }}
            >
              {!hasToolAccess(tool) && (
                <div className="absolute top-4 left-4 bg-red-100 text-red-600 p-1.5 rounded-full">
                  <Lock size={16} />
                </div>
              )}
              
              <div className="h-32 w-full bg-gradient-to-br from-amber-50 to-orange-50 dark:from-neutral-800 dark:to-neutral-800 rounded-2xl flex items-center justify-center mb-4 text-amber-500">
                 <FileCode size={48} strokeWidth={1} />
              </div>

              <div className="flex-1 space-y-2">
                <span className="text-[10px] bg-neutral-100 dark:bg-neutral-800 px-2 py-1 rounded inline-block text-neutral-600 dark:text-neutral-400 font-urdu">
                  {tool.category[language] || tool.category['ur']}
                </span>
                <h3 className="font-bold text-lg font-urdu text-neutral-800 dark:text-neutral-100 line-clamp-2">
                  {tool.title[language] || tool.title['ur']}
                </h3>
              </div>
              
              <div className="pt-4 mt-auto">
                {!hasToolAccess(tool) ? (
                  <button className="w-full bg-amber-500 text-white font-bold font-urdu py-2.5 rounded-xl text-sm shadow-sm hover:bg-amber-600 transition-colors">
                    {tool.isPaid ? `خریدیں (Rs. ${tool.price || 0})` : `پریمیم ${tool.pricing?.lifetime ? `(Rs. ${tool.pricing.lifetime})` : '(خریدیں)'}`}
                  </button>
                ) : (
                  <button className="w-full bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400 font-bold font-urdu py-2.5 rounded-xl text-sm hover:bg-green-100 transition-colors">
                    {tool.isPremium || tool.isPaid ? 'مفت استعمال کریں (انلاکڈ)' : 'مفت استعمال کریں'}
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Subscription/Payment Modal */}
      <PremiumModal
        isOpen={!!selectedTool}
        onClose={() => setSelectedTool(null)}
        title={selectedTool?.title?.[language] || 'Premium Tool'}
        type="tool"
        itemId={selectedTool?.id}
        isSubscription={!!selectedTool?.isPremium}
        priceMonthly={selectedTool?.pricing?.monthly}
        priceYearly={selectedTool?.pricing?.yearly}
        priceLifetime={selectedTool?.isPaid ? String(selectedTool?.price || '') : selectedTool?.pricing?.lifetime}
      />

    </div>
  );
};
