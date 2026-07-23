import React from 'react';
import { Type, PaintBucket } from 'lucide-react';

interface HtmlColorToolbarProps {
  onInsertColor: (color: string) => void;
  onInsertHeading: (level: 'h1' | 'h2' | 'h3') => void;
}

export const HtmlColorToolbar: React.FC<HtmlColorToolbarProps> = ({ onInsertColor, onInsertHeading }) => {
  const colors = [
    { label: 'Red', val: 'red' },
    { label: 'Blue', val: 'blue' },
    { label: 'Green', val: 'green' },
    { label: 'Amber', val: '#d97706' },
    { label: 'Purple', val: 'purple' },
  ];

  return (
    <div className="flex items-center gap-2 mb-2 p-2 bg-neutral-100 dark:bg-neutral-800 rounded-lg overflow-x-auto whitespace-nowrap hide-scrollbar border border-neutral-200 dark:border-neutral-700">
      <div className="flex items-center gap-1.5 border-l border-neutral-300 dark:border-neutral-600 pl-3">
        <PaintBucket size={14} className="text-neutral-500" />
        <span className="text-[10px] text-neutral-500 font-bold">رنگ:</span>
        {colors.map((c) => (
          <button
            key={c.val}
            type="button"
            onClick={() => onInsertColor(c.val)}
            className="w-5 h-5 rounded-full border border-neutral-300 hover:scale-110 transition cursor-pointer flex-shrink-0"
            style={{ backgroundColor: c.val }}
            title={`لالے رنگ (${c.label})`}
          />
        ))}
      </div>
      
      <div className="flex items-center gap-1.5 pl-2">
        <Type size={14} className="text-neutral-500 shrink-0" />
        <span className="text-[10px] text-neutral-500 font-bold">سرخی (Heading):</span>
        <button type="button" onClick={() => onInsertHeading('h1')} className="px-2 py-0.5 bg-white dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 text-[10px] rounded border border-neutral-200 dark:border-neutral-600 cursor-pointer font-bold shrink-0">بڑی (H1)</button>
        <button type="button" onClick={() => onInsertHeading('h2')} className="px-2 py-0.5 bg-white dark:bg-neutral-700 text-neutral-700 dark:text-neutral-200 text-[10px] rounded border border-neutral-200 dark:border-neutral-600 cursor-pointer font-bold shrink-0">درمیانی (H2)</button>
      </div>

      <div className="text-[9px] text-neutral-400 mr-auto shrink-0 pl-1">
        HTML Formatter (text select)
      </div>
    </div>
  );
};
