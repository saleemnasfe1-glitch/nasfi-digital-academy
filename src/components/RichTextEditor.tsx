import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useEditor, EditorContent, Extension } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import Superscript from '@tiptap/extension-superscript';
import Subscript from '@tiptap/extension-subscript';
import Highlight from '@tiptap/extension-highlight';
import { TextStyle } from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import FontFamily from '@tiptap/extension-font-family';
import TextAlign from '@tiptap/extension-text-align';
import { Table, TableRow, TableHeader, TableCell } from '@tiptap/extension-table';
import Image from '@tiptap/extension-image';
import Youtube from '@tiptap/extension-youtube';
import Link from '@tiptap/extension-link';
import { TaskItem, TaskList } from '@tiptap/extension-list';
import mammoth from 'mammoth';
import { 
  Bold, Italic, Underline as UnderlineIcon, Strikethrough, Superscript as SuperscriptIcon, Subscript as SubscriptIcon, 
  Highlighter, Heading1, Heading2, Heading3, Heading4, AlignLeft, AlignCenter, AlignRight, AlignJustify, 
  List, ListOrdered, CheckSquare, Link as LinkIcon, Unlink, Image as ImageIcon, Youtube as YoutubeIcon, 
  Table as TableIcon, Code, Minus, Quote, Undo, Redo, Palette, Type, ChevronDown, Trash2, HelpCircle,
  FileText, Download, Printer, Eye, Smartphone, Tablet, Monitor, RefreshCw, UploadCloud, Sparkles,
  FileSpreadsheet, FileCode, CheckCircle2, AlertTriangle, Info, HelpCircle as QuestionIcon, CornerDownLeft,
  Settings2, Copy, Check, RotateCcw, ArrowRightLeft, Layers, Baseline, XCircle, X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// CUSTOM FONT SIZE EXTENSION FOR TIPTAP
const FontSize = Extension.create({
  name: 'fontSize',
  addOptions() {
    return {
      types: ['textStyle'],
    };
  },
  addGlobalAttributes() {
    return [
      {
        types: this.options.types,
        attributes: {
          fontSize: {
            default: null,
            parseHTML: element => element.style.fontSize?.replace(/['"]+/g, ''),
            renderHTML: attributes => {
              if (!attributes.fontSize) {
                return {};
              }
              return {
                style: `font-size: ${attributes.fontSize}`,
              };
            },
          },
        },
      },
    ];
  },
  addCommands() {
    return {
      setFontSize: (fontSize: string) => ({ chain }: any) => {
        return chain().setMark('textStyle', { fontSize }).run();
      },
      unsetFontSize: () => ({ chain }: any) => {
        return chain().setMark('textStyle', { fontSize: null }).run();
      },
    };
  },
});

// PREMIUM COLOR PALETTE FOR RICH TEXT SELECTION
const COLOR_PALETTE = [
  // Neutrals/Dark
  '#000000', '#1f2937', '#4b5563', '#9ca3af', '#e5e7eb', '#ffffff',
  // Emerald / Quran Academy Brand Greens
  '#064e3b', '#047857', '#10b981', '#34d399', '#a7f3d0', '#ecfdf5',
  // Royal Blues / Indigos
  '#1e3a8a', '#1d4ed8', '#3b82f6', '#60a5fa', '#bfdbfe', '#eff6ff',
  // Warm Oranges / Ambers
  '#78350f', '#b45309', '#f59e0b', '#fbbf24', '#fde68a', '#fef3c7',
  // Velvet Reds / Pinks
  '#7f1d1d', '#b91c1c', '#ef4444', '#f87171', '#fecaca', '#fef2f2',
];

// PRESET URDU & ARABIC FONTS LIST
const FONT_FAMILIES = [
  { name: 'جمیل نوری نستعلیق (Jameel Noori)', value: '"Jameel Noori Nastaliq", "Noto Nastaliq Urdu", serif' },
  { name: 'مہر نستعلیق (Mehr Nastaliq)', value: '"Mehr Nastaliq", "Noto Nastaliq Urdu", serif' },
  { name: 'نوٹو نستعلیق (Noto Nastaliq)', value: '"Noto Nastaliq Urdu", serif' },
  { name: 'نوٹو نسخ (Noto Naskh)', value: '"Noto Sans Arabic", "Noto Naskh Arabic", sans-serif' },
  { name: 'عامری (Amiri Arabic)', value: '"Amiri", "Noto Sans Arabic", serif' },
  { name: 'شہرازاد (Scheherazade)', value: '"Scheherazade New", "Amiri", serif' },
  { name: 'الکلام (Al Qalam)', value: '"Al Qalam", "Jameel Noori Nastaliq", serif' },
  { name: 'سادہ انگلش / اردو (System Sans)', value: 'system-ui, -apple-system, sans-serif' },
  { name: 'سیرف (Serif)', value: 'Georgia, Cambria, "Times New Roman", serif' },
  { name: 'مونوسپیس (Monospace)', value: 'ui-monospace, SFMono-Regular, Menlo, monospace' },
];

// FONT SIZES PRESETS
const FONT_SIZES = [
  { name: '10px - چھوٹا باریک', value: '10px' },
  { name: '12px - باریک', value: '12px' },
  { name: '14px - عام متن', value: '14px' },
  { name: '16px - درمیانہ (Medium)', value: '16px' },
  { name: '18px - بڑا متن (Large)', value: '18px' },
  { name: '20px - اہم سرخی', value: '20px' },
  { name: '24px - سرخی 3 (Heading 3)', value: '24px' },
  { name: '28px - سرخی 2 (Heading 2)', value: '28px' },
  { name: '32px - بڑی سرخی (Heading 1)', value: '32px' },
  { name: '40px - عظیم سرخی (Title)', value: '40px' },
  { name: '48px - شاہکار عنوان', value: '48px' },
];

// CUSTOM IMAGE EXTENSION TO ROBUSTLY HANDLE RESIZING, ALIGNMENT, AND CAPTIONS NATIVELY
const CustomImage = Image.extend({
  addAttributes() {
    return {
      src: { default: null },
      alt: { default: null },
      title: { default: null },
      width: {
        default: '100%',
        parseHTML: element => element.getAttribute('data-width') || element.style.width || element.getAttribute('width') || '100%',
        renderHTML: attributes => {
          return {
            'data-width': attributes.width,
            style: `width: ${attributes.width}; max-width: 100%; height: auto;`,
          };
        },
      },
      alignment: {
        default: 'center',
        parseHTML: element => element.getAttribute('data-align') || 'center',
        renderHTML: attributes => {
          let style = '';
          if (attributes.alignment === 'left') {
            style = 'float: left; margin-right: 1.5em; margin-bottom: 1.5em;';
          } else if (attributes.alignment === 'right') {
            style = 'float: right; margin-left: 1.5em; margin-bottom: 1.5em;';
          } else {
            style = 'display: block; margin: 1.5em auto; clear: both;';
          }
          return {
            'data-align': attributes.alignment,
            style: `width: ${attributes.width || '100%'}; max-width: 100%; height: auto; ${style}`,
          };
        },
      },
      caption: {
        default: '',
        parseHTML: element => element.getAttribute('data-caption') || '',
        renderHTML: attributes => {
          if (!attributes.caption) return {};
          return { 'data-caption': attributes.caption };
        },
      },
    };
  },

  renderHTML({ HTMLAttributes }) {
    const { src, alt, title, width, alignment, caption } = HTMLAttributes;
    let containerStyle = 'display: block; text-align: center; margin: 1.5em 0; clear: both;';
    let imgStyle = `width: ${width || '100%'}; max-width: 100%; height: auto; display: inline-block;`;
    
    if (alignment === 'left') {
      containerStyle = 'display: block; float: left; margin-right: 1.5em; margin-bottom: 1.5em; max-width: 50%; clear: left;';
    } else if (alignment === 'right') {
      containerStyle = 'display: block; float: right; margin-left: 1.5em; margin-bottom: 1.5em; max-width: 50%; clear: right;';
    }

    const imgAttrs = { src, alt, title, style: imgStyle };

    if (caption) {
      return [
        'figure',
        { 
          class: 'image-figure border border-neutral-200 dark:border-neutral-800 rounded-2xl p-2.5 bg-neutral-50/60 dark:bg-neutral-900/60 transition-all inline-block shadow-sm',
          style: containerStyle,
          'data-align': alignment,
          'data-caption': caption,
          'data-width': width,
        },
        ['img', imgAttrs],
        ['figcaption', { 
          class: 'text-center text-xs text-neutral-500 dark:text-neutral-400 mt-2 italic font-urdu font-medium',
          style: 'display: block; width: 100%;'
        }, caption]
      ];
    }

    return [
      'div',
      { 
        class: 'image-container inline-block',
        style: containerStyle,
        'data-align': alignment,
        'data-width': width,
      },
      ['img', imgAttrs]
    ];
  },

  parseHTML() {
    return [
      {
        tag: 'figure[data-caption]',
        getAttrs: (element: HTMLElement) => {
          const img = element.querySelector('img');
          return {
            src: img?.getAttribute('src'),
            alt: img?.getAttribute('alt'),
            title: img?.getAttribute('title'),
            width: element.getAttribute('data-width') || '100%',
            alignment: element.getAttribute('data-align') || 'center',
            caption: element.getAttribute('data-caption') || '',
          };
        },
      },
      {
        tag: 'div[data-align]',
        getAttrs: (element: HTMLElement) => {
          const img = element.querySelector('img');
          return {
            src: img?.getAttribute('src'),
            alt: img?.getAttribute('alt'),
            title: img?.getAttribute('title'),
            width: element.getAttribute('data-width') || '100%',
            alignment: element.getAttribute('data-align') || 'center',
            caption: '',
          };
        },
      },
      {
        tag: 'img',
        getAttrs: (element: HTMLElement) => {
          return {
            src: element.getAttribute('src'),
            alt: element.getAttribute('alt'),
            title: element.getAttribute('title'),
            width: element.style.width || element.getAttribute('width') || '100%',
            alignment: element.getAttribute('data-align') || 'center',
            caption: element.getAttribute('data-caption') || '',
          };
        },
      },
    ];
  },
});

// KEYBOARD SHORTCUTS EXTENSION
const CustomShortcuts = Extension.create({
  name: 'customShortcuts',
  addKeyboardShortcuts() {
    return {
      'Mod-b': () => this.editor.commands.toggleBold(),
      'Mod-i': () => this.editor.commands.toggleItalic(),
      'Mod-u': () => this.editor.commands.toggleUnderline(),
      'Mod-z': () => this.editor.commands.undo(),
      'Mod-y': () => this.editor.commands.redo(),
      'Mod-Shift-7': () => this.editor.commands.toggleOrderedList(),
      'Mod-Shift-8': () => this.editor.commands.toggleBulletList(),
    };
  },
});

// SANITIZE MS OFFICE & GOOGLE DOCS PASTED HTML
const sanitizeOfficeHTML = (html: string): string => {
  let cleaned = html;
  
  // Remove XML comments and Office metadata
  cleaned = cleaned.replace(/<!--[\s\S]*?-->/gi, '');
  cleaned = cleaned.replace(/<\/?o:[^>]*>/gi, '');
  cleaned = cleaned.replace(/<\/?w:[^>]*>/gi, '');
  cleaned = cleaned.replace(/<\/?m:[^>]*>/gi, '');
  cleaned = cleaned.replace(/<\/?v:[^>]*>/gi, '');

  // Strip Word class names like MsoNormal, MsoListParagraph, etc.
  cleaned = cleaned.replace(/class="Mso[^"]*"/gi, '');
  cleaned = cleaned.replace(/class="WordSection[^"]*"/gi, '');

  // Strip empty spans with no useful styling
  cleaned = cleaned.replace(/<span\s*>([\s\S]*?)<\/span>/gi, '$1');

  // Preserve table attributes and clean structure
  cleaned = cleaned.replace(/<table[^>]*>/gi, (match) => {
    if (match.includes('style=')) return match;
    return '<table class="w-full border-collapse my-4" style="border: 1px solid rgba(163,163,163,0.4);">';
  });

  return cleaned;
};

// URL SANITIZER
const sanitizeUrl = (url: string): string => {
  let cleaned = url.trim();
  if (!cleaned) return '';
  if (!/^(https?:\/\/|mailto:|tel:|#|\/)/i.test(cleaned)) {
    cleaned = 'https://' + cleaned;
  }
  return cleaned;
};

interface RichTextEditorProps {
  content: string;
  onChange: (content: string) => void;
  dir?: 'ltr' | 'rtl';
  autoSaveKey?: string;
}

export const RichTextEditor: React.FC<RichTextEditorProps> = ({ 
  content, 
  onChange, 
  dir: initialDir = 'rtl',
  autoSaveKey = 'nasfi_editor_draft'
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const docxInputRef = useRef<HTMLInputElement>(null);
  const printAreaRef = useRef<HTMLDivElement>(null);

  const [dir, setDir] = useState<'ltr' | 'rtl'>(initialDir);
  const [activePopover, setActivePopover] = useState<'text-color' | 'bg-color' | 'format' | 'font-family' | 'font-size' | 'callout' | 'table-color' | null>(null);
  const [recentTextColor, setRecentTextColor] = useState<string[]>([]);
  const [recentBgColor, setRecentBgColor] = useState<string[]>([]);
  
  // Editor view modes
  const [viewMode, setViewMode] = useState<'editor' | 'preview' | 'code'>('editor');
  const [previewViewport, setPreviewViewport] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [previewTheme, setPreviewTheme] = useState<'light' | 'dark'>('light');
  const [rawHtmlCode, setRawHtmlCode] = useState<string>(content);
  const [copiedCode, setCopiedCode] = useState<boolean>(false);

  // Draft auto-save notification
  const [hasUnsavedDraft, setHasUnsavedDraft] = useState<boolean>(false);
  const [draftSavedTime, setDraftSavedTime] = useState<string | null>(null);

  // DOCX processing state
  const [isDocxImporting, setIsDocxImporting] = useState<boolean>(false);
  const [docxError, setDocxError] = useState<string | null>(null);

  // Link modal state
  const [isLinkModalOpen, setIsLinkModalOpen] = useState<boolean>(false);
  const [linkUrl, setLinkUrl] = useState<string>('');
  const [linkText, setLinkText] = useState<string>('');
  const [linkOpenInNewTab, setLinkOpenInNewTab] = useState<boolean>(true);

  // Custom Font modal
  const [customFontName, setCustomFontName] = useState<string>('');

  // Initialize TipTap Editor
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [1, 2, 3, 4] },
      }),
      Underline,
      Superscript,
      Subscript,
      Highlight.configure({ multicolor: true }),
      TextStyle,
      Color,
      FontFamily,
      FontSize,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      CustomImage,
      Youtube.configure({ inline: false }),
      Link.configure({
        openOnClick: false,
        linkOnPaste: true,
        autolink: true,
        HTMLAttributes: {
          class: 'text-emerald-600 dark:text-emerald-400 underline font-bold cursor-pointer hover:text-emerald-500 hover:underline',
          target: '_blank',
          rel: 'noopener noreferrer',
        },
      }),
      TaskList,
      TaskItem.configure({ nested: true }),
      CustomShortcuts,
    ],
    content: content,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      onChange(html);
      setRawHtmlCode(html);

      // Auto save to localStorage
      if (autoSaveKey) {
        localStorage.setItem(autoSaveKey, html);
        localStorage.setItem(`${autoSaveKey}_time`, new Date().toLocaleTimeString('ur-PK'));
      }
    },
    editorProps: {
      attributes: {
        class: `prose prose-sm sm:prose-base lg:prose-lg xl:prose-xl m-4 focus:outline-none max-w-none min-h-[380px] font-urdu leading-relaxed ${
          dir === 'rtl' ? 'text-right' : 'text-left'
        }`,
        dir: dir,
      },
      transformPastedHTML(html) {
        return sanitizeOfficeHTML(html);
      },
    },
  });

  // Sync content updates strictly without jumping cursors
  useEffect(() => {
    if (!editor) return;
    if (!editor.isFocused && content !== editor.getHTML()) {
      editor.commands.setContent(content);
      setRawHtmlCode(content);
    }
  }, [content, editor]);

  // Check for saved local draft on mount
  useEffect(() => {
    if (autoSaveKey) {
      const saved = localStorage.getItem(autoSaveKey);
      const savedTime = localStorage.getItem(`${autoSaveKey}_time`);
      if (saved && saved !== content && saved.trim() !== '<p></p>') {
        setHasUnsavedDraft(true);
        setDraftSavedTime(savedTime);
      }
    }
  }, [autoSaveKey, content]);

  // Load recent colors
  useEffect(() => {
    const textColors = localStorage.getItem('editor_recent_text_colors');
    const bgColors = localStorage.getItem('editor_recent_bg_colors');
    if (textColors) setRecentTextColor(JSON.parse(textColors));
    if (bgColors) setRecentBgColor(JSON.parse(bgColors));
  }, []);

  const restoreLocalDraft = () => {
    if (autoSaveKey && editor) {
      const saved = localStorage.getItem(autoSaveKey);
      if (saved) {
        editor.commands.setContent(saved);
        onChange(saved);
        setRawHtmlCode(saved);
        setHasUnsavedDraft(false);
      }
    }
  };

  const clearLocalDraft = () => {
    if (autoSaveKey) {
      localStorage.removeItem(autoSaveKey);
      localStorage.removeItem(`${autoSaveKey}_time`);
      setHasUnsavedDraft(false);
    }
  };

  const addRecentTextColor = (color: string) => {
    if (recentTextColor.includes(color)) return;
    const updated = [color, ...recentTextColor.filter(c => c !== color)].slice(0, 12);
    setRecentTextColor(updated);
    localStorage.setItem('editor_recent_text_colors', JSON.stringify(updated));
  };

  const addRecentBgColor = (color: string) => {
    if (recentBgColor.includes(color)) return;
    const updated = [color, ...recentBgColor.filter(c => c !== color)].slice(0, 12);
    setRecentBgColor(updated);
    localStorage.setItem('editor_recent_bg_colors', JSON.stringify(updated));
  };

  // DOCX File Import Handler using Mammoth.js
  const handleDocxImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;

    setIsDocxImporting(true);
    setDocxError(null);

    try {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.convertToHtml({ arrayBuffer });
      let convertedHtml = result.value;

      if (!convertedHtml || convertedHtml.trim() === '') {
        throw new Error('ڈاکومنٹ میں کوئی متن نہیں ملا۔');
      }

      // Sanitize converted HTML
      convertedHtml = sanitizeOfficeHTML(convertedHtml);

      // Append or replace content in TipTap editor
      editor.commands.setContent(convertedHtml);
      onChange(convertedHtml);
      setRawHtmlCode(convertedHtml);
    } catch (err: any) {
      console.error('Error importing DOCX:', err);
      setDocxError(err.message || 'ورڈ فائل پڑھنے میں ناکامی ہوئی۔ براہِ کرم درست .docx فائل کا انتخاب کریں۔');
    } finally {
      setIsDocxImporting(false);
      if (docxInputRef.current) docxInputRef.current.value = '';
    }
  };

  // Image File Upload Base64 Handler
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && editor) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        const base64Url = event.target?.result as string;
        if (base64Url && editor) {
          editor.chain().focus().setImage({ 
            src: base64Url,
            alt: file.name,
            title: file.name
          }).run();
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Hyperlink Modal Opener
  const openLinkModal = useCallback(() => {
    if (!editor) return;
    const { from, to } = editor.state.selection;
    const isNoSelection = from === to;
    const currentLinkAttrs = editor.getAttributes('link');
    
    if (isNoSelection) {
      setLinkUrl(currentLinkAttrs.href || '');
      setLinkText('');
      setLinkOpenInNewTab(currentLinkAttrs.target === '_blank');
    } else {
      const selectedText = editor.state.doc.textBetween(from, to, ' ');
      setLinkUrl(currentLinkAttrs.href || '');
      setLinkText(selectedText || '');
      setLinkOpenInNewTab(currentLinkAttrs.target !== '_self');
    }
    setIsLinkModalOpen(true);
  }, [editor]);

  // Save Hyperlink Action
  const handleSaveLink = (url: string, text: string, openInNewTab: boolean) => {
    if (!editor) return;
    const { from, to } = editor.state.selection;
    const isNoSelection = from === to;
    const sanitized = sanitizeUrl(url);

    if (isNoSelection) {
      const display = text.trim() || sanitized;
      editor
        .chain()
        .focus()
        .insertContent(`<a href="${sanitized}" target="${openInNewTab ? '_blank' : '_self'}" rel="noopener noreferrer">${display}</a> `)
        .run();
    } else {
      if (editor.isActive('link')) {
        editor
          .chain()
          .focus()
          .extendMarkRange('link')
          .setLink({ href: sanitized, target: openInNewTab ? '_blank' : '_self' })
          .run();
      } else {
        editor
          .chain()
          .focus()
          .setLink({ href: sanitized, target: openInNewTab ? '_blank' : '_self' })
          .run();
      }
    }
  };

  // Insert Youtube
  const addYoutubeVideo = () => {
    if (!editor) return;
    const url = prompt('یوٹیوب ویڈیو کا لنک درج کریں (YouTube Video URL):');
    if (url) {
      editor.commands.setYoutubeVideo({ src: url, width: 640, height: 480 });
    }
  };

  // Insert Callout Alert Card
  const insertCalloutBox = (type: 'info' | 'warning' | 'success' | 'qna' | 'quote') => {
    if (!editor) return;
    
    let boxHtml = '';
    if (type === 'info') {
      boxHtml = `<div class="my-5 p-4 rounded-2xl bg-emerald-50/80 border-r-4 border-emerald-600 text-emerald-950 font-urdu shadow-xs"><p style="margin:0; font-weight: bold; color: #065f46;">💡 اہم معلومات (Information):</p><p style="margin-top: 4px;">یہاں اپنی اہم معلومات یا نوٹ درج کریں۔</p></div><p></p>`;
    } else if (type === 'warning') {
      boxHtml = `<div class="my-5 p-4 rounded-2xl bg-amber-50/80 border-r-4 border-amber-600 text-amber-950 font-urdu shadow-xs"><p style="margin:0; font-weight: bold; color: #92400e;">⚠️ اہم تنبیہ (Warning Note):</p><p style="margin-top: 4px;">خاص توجہ طلب ہدایت یہاں تحریر کریں۔</p></div><p></p>`;
    } else if (type === 'success') {
      boxHtml = `<div class="my-5 p-4 rounded-2xl bg-teal-50/80 border-r-4 border-teal-600 text-teal-950 font-urdu shadow-xs"><p style="margin:0; font-weight: bold; color: #115e59;">✅ اہم تصدیق (Notice):</p><p style="margin-top: 4px;">کامیابی یا تصدیق کا پیغام یہاں تحریر کریں۔</p></div><p></p>`;
    } else if (type === 'qna') {
      boxHtml = `<div class="my-5 p-4 rounded-2xl bg-sky-50/80 border-r-4 border-sky-600 text-sky-950 font-urdu shadow-xs"><p style="margin:0; font-weight: bold; color: #075985;">❓ سوال و جواب (Q&A Box):</p><p style="margin-top: 4px;"><b>سوال:</b> یہاں سوال لکھیں۔<br/><b>جواب:</b> یہاں جواب تحریر کریں۔</p></div><p></p>`;
    } else if (type === 'quote') {
      boxHtml = `<blockquote class="my-6 p-5 rounded-2xl bg-gradient-to-r from-emerald-50/60 to-teal-50/60 border-r-4 border-emerald-600 font-arabic text-emerald-950 shadow-sm text-lg" style="margin: 1.5rem 0; font-style: normal;"><p style="margin:0;">"وَفِي ذَٰلِكَ فَلْيَتَنَافَسِ الْمُتَنَافِسُونَ"</p><footer style="margin-top: 8px; font-size: 0.85rem; color: #047857; font-family: sans-serif;">— القرأن الكريم</footer></blockquote><p></p>`;
    }

    editor.commands.insertContent(boxHtml);
    setActivePopover(null);
  };

  // Insert Custom Action Button
  const insertCustomButton = () => {
    if (!editor) return;
    const btnText = prompt('بٹن کا متن (Button Text):', 'پی ڈی ایف ڈاؤن لوڈ کریں');
    const btnUrl = prompt('بٹن یو آر ایل (Button URL):', 'https://');
    if (btnText && btnUrl) {
      const sanitized = sanitizeUrl(btnUrl);
      const buttonHtml = `<a href="${sanitized}" target="_blank" class="custom-premium-btn" style="display: inline-block; padding: 12px 26px; background: linear-gradient(135deg, #059669 0%, #047857 100%); color: #ffffff; border-radius: 14px; text-decoration: none; font-weight: bold; margin: 12px 0; text-align: center; font-family: 'Noto Sans Arabic', sans-serif; box-shadow: 0 10px 15px -3px rgba(16, 185, 129, 0.3); transition: all 0.2s ease;">${btnText}</a> `;
      editor.commands.insertContent(buttonHtml);
    }
  };

  // Print Document Action
  const handlePrintDocument = () => {
    window.print();
  };

  // Copy Raw HTML
  const handleCopyRawHtml = () => {
    navigator.clipboard.writeText(rawHtmlCode);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  // Apply Manual Code Edit
  const handleApplyRawHtml = () => {
    if (editor) {
      editor.commands.setContent(rawHtmlCode);
      onChange(rawHtmlCode);
    }
  };

  if (!editor) {
    return null;
  }

  // Detect image node selections
  const isImageActive = editor.isActive('image');
  const imageAttrs = isImageActive ? editor.getAttributes('image') : null;

  // Custom Toolbar Button
  const ToolbarButton = ({ onClick, isActive = false, disabled = false, children, title }: any) => (
    <button
      onMouseDown={(e) => e.preventDefault()}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`p-2 flex items-center justify-center rounded-xl cursor-pointer transition-all hover:bg-neutral-200/80 dark:hover:bg-neutral-800 ${
        isActive 
          ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 border border-emerald-500/30 shadow-2xs font-bold' 
          : 'text-neutral-600 dark:text-neutral-300 border border-transparent'
      } ${disabled ? 'opacity-40 cursor-not-allowed' : ''}`}
      type="button"
      aria-label={title}
    >
      {children}
    </button>
  );

  // Formatting Dropdown Helper
  const getFormatLabel = () => {
    if (editor.isActive('heading', { level: 1 })) return 'سرخی 1 (Heading 1)';
    if (editor.isActive('heading', { level: 2 })) return 'سرخی 2 (Heading 2)';
    if (editor.isActive('heading', { level: 3 })) return 'سرخی 3 (Heading 3)';
    if (editor.isActive('heading', { level: 4 })) return 'سرخی 4 (Heading 4)';
    if (editor.isActive('blockquote')) return 'اقتباس (Quote)';
    if (editor.isActive('codeBlock')) return 'کوڈ بلاک (Code Block)';
    return 'پیراگراف (Paragraph)';
  };

  const handleFormatChange = (type: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'blockquote' | 'codeblock') => {
    let chain = editor.chain().focus();
    if (type === 'p') chain = chain.setParagraph();
    else if (type === 'h1') chain = chain.toggleHeading({ level: 1 });
    else if (type === 'h2') chain = chain.toggleHeading({ level: 2 });
    else if (type === 'h3') chain = chain.toggleHeading({ level: 3 });
    else if (type === 'h4') chain = chain.toggleHeading({ level: 4 });
    else if (type === 'blockquote') chain = chain.toggleBlockquote();
    else if (type === 'codeblock') chain = chain.toggleCodeBlock();
    chain.run();
    setActivePopover(null);
  };

  return (
    <div className="border border-neutral-300 dark:border-neutral-750 rounded-3xl overflow-hidden bg-white dark:bg-neutral-900 shadow-lg flex flex-col transition-all relative">
      
      {/* HIDDEN FILE INPUTS FOR DOCX & IMAGES */}
      <input 
        type="file" 
        accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document" 
        ref={docxInputRef} 
        className="hidden" 
        onChange={handleDocxImport} 
      />
      <input 
        type="file" 
        accept="image/*" 
        ref={fileInputRef} 
        className="hidden" 
        onChange={handleImageUpload} 
      />

      {/* TOP HEADER STATUS & VIEWPORT CONTROL BAR */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 bg-gradient-to-r from-emerald-900/10 via-neutral-100 dark:via-neutral-850 to-teal-900/10 border-b border-neutral-200 dark:border-neutral-800 text-xs text-neutral-700 dark:text-neutral-300 select-none">
        
        {/* Left Action Tools: Views & DOCX Import */}
        <div className="flex flex-wrap items-center gap-1.5 font-urdu">
          
          {/* Editor Mode Toggles */}
          <div className="flex items-center bg-neutral-200/60 dark:bg-neutral-800 p-0.5 rounded-xl border border-neutral-300/50 dark:border-neutral-700">
            <button
              type="button"
              onClick={() => setViewMode('editor')}
              className={`px-3 py-1 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 ${
                viewMode === 'editor' 
                  ? 'bg-white dark:bg-neutral-900 text-emerald-700 dark:text-emerald-400 shadow-2xs' 
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
              }`}
            >
              <FileText size={13} />
              <span>ایڈیٹر (Visual Editor)</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={`px-3 py-1 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 ${
                viewMode === 'preview' 
                  ? 'bg-white dark:bg-neutral-900 text-emerald-700 dark:text-emerald-400 shadow-2xs' 
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
              }`}
            >
              <Eye size={13} />
              <span>لائیو پریویو (Live Preview)</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('code')}
              className={`px-3 py-1 rounded-lg font-bold text-xs transition cursor-pointer flex items-center gap-1 ${
                viewMode === 'code' 
                  ? 'bg-white dark:bg-neutral-900 text-emerald-700 dark:text-emerald-400 shadow-2xs' 
                  : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900'
              }`}
            >
              <FileCode size={13} />
              <span>ایچ ٹی ایم ایل کوڈ (HTML)</span>
            </button>
          </div>

          <div className="h-4 w-px bg-neutral-300 dark:bg-neutral-700 mx-1 hidden sm:block"></div>

          {/* Import Word DOCX Button */}
          <button
            type="button"
            onClick={() => docxInputRef.current?.click()}
            disabled={isDocxImporting}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition cursor-pointer active:scale-95 disabled:opacity-50"
            title="Microsoft Word (.docx) فائل اپلوڈ کریں"
          >
            {isDocxImporting ? (
              <RefreshCw size={13} className="animate-spin" />
            ) : (
              <UploadCloud size={13} />
            )}
            <span>ورڈ فائل امپورٹ کریں (Import DOCX)</span>
          </button>
        </div>

        {/* Right Action Tools: Print, RTL Toggle & Local Draft Status */}
        <div className="flex items-center gap-2 font-urdu">
          
          {/* RTL / LTR Direction Toggle */}
          <button
            type="button"
            onClick={() => setDir(dir === 'rtl' ? 'ltr' : 'rtl')}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-[11px] font-bold text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 transition cursor-pointer"
            title="متن کی سمت تبدیل کریں (RTL/LTR)"
          >
            <ArrowRightLeft size={12} />
            <span>{dir === 'rtl' ? 'دائیں سے بائیں (RTL)' : 'بائیں سے دائیں (LTR)'}</span>
          </button>

          {/* Print PDF Document */}
          <button
            type="button"
            onClick={handlePrintDocument}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] shadow-2xs transition cursor-pointer"
            title="پرنٹ یا پی ڈی ایف ایکسپورٹ کریں"
          >
            <Printer size={12} />
            <span>پرنٹ / پی ڈی ایف (Print PDF)</span>
          </button>
        </div>
      </div>

      {/* UNSAVED DRAFT ALERT BAR */}
      {hasUnsavedDraft && (
        <div className="bg-amber-50 dark:bg-amber-950/40 border-b border-amber-300 dark:border-amber-800/60 px-4 py-2 flex items-center justify-between text-xs text-amber-900 dark:text-amber-200 font-urdu">
          <div className="flex items-center gap-2">
            <Sparkles size={14} className="text-amber-600 animate-pulse" />
            <span>
              سابقہ خودکار مسودہ (Draft) موجود ہے {draftSavedTime ? `(${draftSavedTime})` : ''}۔ کیا آپ اسے بحال کرنا چاہتے ہیں؟
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={restoreLocalDraft}
              className="px-3 py-1 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg transition cursor-pointer shadow-2xs"
            >
              مسودہ بحال کریں (Restore)
            </button>
            <button
              onClick={clearLocalDraft}
              className="px-2 py-1 text-amber-700 dark:text-amber-400 hover:underline cursor-pointer"
            >
              حذف کریں
            </button>
          </div>
        </div>
      )}

      {/* DOCX ERROR NOTIFICATION */}
      {docxError && (
        <div className="bg-rose-50 dark:bg-rose-950/40 border-b border-rose-300 dark:border-rose-800 px-4 py-2 flex items-center justify-between text-xs text-rose-800 dark:text-rose-300 font-urdu">
          <div className="flex items-center gap-2">
            <AlertTriangle size={14} className="text-rose-600" />
            <span>{docxError}</span>
          </div>
          <button onClick={() => setDocxError(null)} className="p-1 hover:bg-rose-200 dark:hover:bg-rose-900 rounded-md">
            <XCircle size={14} />
          </button>
        </div>
      )}

      {/* VIEW MODE 1: VISUAL RICH TEXT EDITOR */}
      {viewMode === 'editor' && (
        <>
          {/* PROFESSIONAL STICKY WRAPPABLE TOOLBAR */}
          <div className="sticky top-0 z-20 flex flex-wrap items-center gap-1 p-2 bg-neutral-50 dark:bg-neutral-850 border-b border-neutral-300 dark:border-neutral-700 select-none">
            
            {/* Undo / Redo */}
            <ToolbarButton onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} title="Undo (Ctrl+Z)"><Undo size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} title="Redo (Ctrl+Y)"><Redo size={15} /></ToolbarButton>
            
            <div className="w-px h-6 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>

            {/* Dynamic Formatting Dropdown */}
            <div className="relative">
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setActivePopover(activePopover === 'format' ? null : 'format')}
                className="px-2.5 py-1.5 flex items-center justify-between gap-1 text-xs font-bold font-urdu bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 cursor-pointer min-w-[125px]"
                type="button"
              >
                <ChevronDown size={14} className="text-neutral-400" />
                <span className="truncate">{getFormatLabel()}</span>
              </button>
              
              {activePopover === 'format' && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setActivePopover(null)} />
                  <div className="absolute top-full mt-1 z-40 w-48 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-2xl p-1.5 space-y-0.5 text-right font-urdu" dir="rtl">
                    {[
                      { label: 'پیراگراف (Paragraph)', type: 'p' },
                      { label: 'سرخی 1 (Heading 1)', type: 'h1' },
                      { label: 'سرخی 2 (Heading 2)', type: 'h2' },
                      { label: 'سرخی 3 (Heading 3)', type: 'h3' },
                      { label: 'سرخی 4 (Heading 4)', type: 'h4' },
                      { label: 'اقتباس (Quote)', type: 'blockquote' },
                      { label: 'کوڈ بلاک (Code Block)', type: 'codeblock' },
                    ].map((item) => (
                      <button
                        key={item.type}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => handleFormatChange(item.type as any)}
                        className="w-full text-right px-3 py-1.5 text-xs text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700/50 rounded-xl cursor-pointer font-bold transition"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Font Family Selector Dropdown */}
            <div className="relative">
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setActivePopover(activePopover === 'font-family' ? null : 'font-family')}
                className="px-2.5 py-1.5 flex items-center justify-between gap-1 text-xs font-bold font-urdu bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 cursor-pointer min-w-[125px]"
                type="button"
                title="فونٹ کا انتخاب کریں (Select Font Family)"
              >
                <ChevronDown size={14} className="text-neutral-400" />
                <span className="truncate">فونٹ (Font)</span>
              </button>

              {activePopover === 'font-family' && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setActivePopover(null)} />
                  <div className="absolute top-full mt-1 z-40 w-56 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-2xl p-2 space-y-1 text-right font-urdu" dir="rtl">
                    <div className="text-[11px] font-bold text-neutral-400 border-b border-neutral-100 dark:border-neutral-700 pb-1">
                      اردو و عربی فونٹس (Font Family):
                    </div>
                    {FONT_FAMILIES.map((font) => (
                      <button
                        key={font.value}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          editor.chain().focus().setFontFamily(font.value).run();
                          setActivePopover(null);
                        }}
                        style={{ fontFamily: font.value }}
                        className="w-full text-right px-2.5 py-1.5 text-xs text-neutral-800 dark:text-neutral-200 hover:bg-emerald-50 dark:hover:bg-neutral-700/60 rounded-xl cursor-pointer transition flex items-center justify-between"
                      >
                        <span className="text-[10px] text-neutral-400 font-mono">Aa</span>
                        <span>{font.name}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Font Size Selector Dropdown */}
            <div className="relative">
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setActivePopover(activePopover === 'font-size' ? null : 'font-size')}
                className="px-2 py-1.5 flex items-center justify-between gap-1 text-xs font-bold font-urdu bg-white dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 cursor-pointer min-w-[80px]"
                type="button"
                title="فونٹ سائز (Font Size)"
              >
                <ChevronDown size={14} className="text-neutral-400" />
                <span className="truncate">سائز</span>
              </button>

              {activePopover === 'font-size' && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setActivePopover(null)} />
                  <div className="absolute top-full mt-1 z-40 w-44 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-2xl p-1.5 space-y-0.5 text-right font-urdu" dir="rtl">
                    {FONT_SIZES.map((sz) => (
                      <button
                        key={sz.value}
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => {
                          (editor.chain().focus() as any).setFontSize(sz.value).run();
                          setActivePopover(null);
                        }}
                        className="w-full text-right px-2.5 py-1 text-xs text-neutral-700 dark:text-neutral-300 hover:bg-emerald-50 dark:hover:bg-neutral-700 rounded-xl cursor-pointer font-bold transition"
                      >
                        {sz.name}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            <div className="w-px h-6 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>

            {/* Inline Toggles */}
            <ToolbarButton onClick={() => editor.chain().focus().toggleBold().run()} isActive={editor.isActive('bold')} title="Bold (Ctrl+B)"><Bold size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleItalic().run()} isActive={editor.isActive('italic')} title="Italic (Ctrl+I)"><Italic size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleUnderline().run()} isActive={editor.isActive('underline')} title="Underline (Ctrl+U)"><UnderlineIcon size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleStrike().run()} isActive={editor.isActive('strike')} title="Strikethrough"><Strikethrough size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleSuperscript().run()} isActive={editor.isActive('superscript')} title="Superscript"><SuperscriptIcon size={14} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleSubscript().run()} isActive={editor.isActive('subscript')} title="Subscript"><SubscriptIcon size={14} /></ToolbarButton>

            <div className="w-px h-6 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>

            {/* Text Color Picker Trigger */}
            <div className="relative">
              <ToolbarButton 
                onClick={() => setActivePopover(activePopover === 'text-color' ? null : 'text-color')} 
                isActive={activePopover === 'text-color' || !!editor.getAttributes('textStyle').color} 
                title="Text Color"
              >
                <div className="flex flex-col items-center">
                  <Type size={14} />
                  <div 
                    className="h-1 w-4 rounded-full mt-0.5" 
                    style={{ backgroundColor: editor.getAttributes('textStyle').color || '#000000' }} 
                  />
                </div>
              </ToolbarButton>

              {activePopover === 'text-color' && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setActivePopover(null)} />
                  <div className="absolute left-0 top-full mt-1.5 z-40 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-2xl p-3 w-64 space-y-3 text-right" dir="rtl">
                    <div className="text-xs font-bold text-neutral-500 dark:text-neutral-400 border-b border-neutral-100 dark:border-neutral-750 pb-1 flex justify-between items-center">
                      <button 
                        type="button" 
                        onClick={() => {
                          editor.chain().focus().unsetColor().run();
                          setActivePopover(null);
                        }}
                        className="text-[10px] text-rose-600 hover:underline"
                      >
                        ریسیٹ (Reset)
                      </button>
                      <span>لکھائی کا رنگ (Text Color)</span>
                    </div>
                    
                    <div className="grid grid-cols-6 gap-1.5">
                      {COLOR_PALETTE.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            editor.chain().focus().setColor(color).run();
                            addRecentTextColor(color);
                            setActivePopover(null);
                          }}
                          style={{ backgroundColor: color }}
                          className={`h-6 w-6 rounded-md border cursor-pointer hover:scale-110 transition-transform ${
                            editor.getAttributes('textStyle').color === color 
                              ? 'border-emerald-600 dark:border-emerald-400 ring-2 ring-emerald-500/20' 
                              : 'border-neutral-200 dark:border-neutral-700'
                          }`}
                          title={color}
                        />
                      ))}
                    </div>

                    {recentTextColor.length > 0 && (
                      <div className="space-y-1">
                        <p className="text-[10px] font-bold text-neutral-400">حالیہ رنگ:</p>
                        <div className="flex flex-wrap gap-1.5">
                          {recentTextColor.map((color) => (
                            <button
                              key={color}
                              type="button"
                              onMouseDown={(e) => e.preventDefault()}
                              onClick={() => {
                                editor.chain().focus().setColor(color).run();
                                setActivePopover(null);
                              }}
                              style={{ backgroundColor: color }}
                              className="h-5 w-5 rounded border border-neutral-200 dark:border-neutral-700 cursor-pointer hover:scale-105"
                              title={color}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* Background / Highlight Picker Trigger */}
            <div className="relative">
              <ToolbarButton 
                onClick={() => setActivePopover(activePopover === 'bg-color' ? null : 'bg-color')} 
                isActive={activePopover === 'bg-color' || !!editor.getAttributes('highlight').color} 
                title="Highlight Color"
              >
                <div className="flex flex-col items-center">
                  <Highlighter size={14} />
                  <div 
                    className="h-1 w-4 rounded-full mt-0.5" 
                    style={{ backgroundColor: editor.getAttributes('highlight').color || 'transparent' }} 
                  />
                </div>
              </ToolbarButton>

              {activePopover === 'bg-color' && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setActivePopover(null)} />
                  <div className="absolute left-0 top-full mt-1.5 z-40 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-2xl p-3 w-64 space-y-3 text-right" dir="rtl">
                    <div className="text-xs font-bold text-neutral-500 dark:text-neutral-400 border-b border-neutral-100 dark:border-neutral-750 pb-1 flex justify-between items-center">
                      <button 
                        type="button" 
                        onClick={() => {
                          editor.chain().focus().unsetHighlight().run();
                          setActivePopover(null);
                        }}
                        className="text-[10px] text-rose-600 hover:underline"
                      >
                        مٹائیں (Reset)
                      </button>
                      <span>ہائی لائٹ رنگ (Highlight)</span>
                    </div>
                    
                    <div className="grid grid-cols-6 gap-1.5">
                      {COLOR_PALETTE.map((color) => (
                        <button
                          key={color}
                          type="button"
                          onMouseDown={(e) => e.preventDefault()}
                          onClick={() => {
                            editor.chain().focus().setHighlight({ color }).run();
                            addRecentBgColor(color);
                            setActivePopover(null);
                          }}
                          style={{ backgroundColor: color }}
                          className={`h-6 w-6 rounded-md border cursor-pointer hover:scale-110 transition-transform ${
                            editor.getAttributes('highlight').color === color 
                              ? 'border-emerald-600 dark:border-emerald-400 ring-2 ring-emerald-500/20' 
                              : 'border-neutral-200 dark:border-neutral-700'
                          }`}
                          title={color}
                        />
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            <div className="w-px h-6 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>

            {/* Alignment */}
            <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('left').run()} isActive={editor.isActive({ textAlign: 'left' })} title="Left Align"><AlignLeft size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('center').run()} isActive={editor.isActive({ textAlign: 'center' })} title="Center Align"><AlignCenter size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('right').run()} isActive={editor.isActive({ textAlign: 'right' })} title="Right Align"><AlignRight size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().setTextAlign('justify').run()} isActive={editor.isActive({ textAlign: 'justify' })} title="Justify"><AlignJustify size={15} /></ToolbarButton>

            <div className="w-px h-6 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>

            {/* Lists */}
            <ToolbarButton onClick={() => editor.chain().focus().toggleBulletList().run()} isActive={editor.isActive('bulletList')} title="Bullet List (Ctrl+Shift+8)"><List size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleOrderedList().run()} isActive={editor.isActive('orderedList')} title="Numbered List (Ctrl+Shift+7)"><ListOrdered size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleTaskList().run()} isActive={editor.isActive('taskList')} title="Checklist"><CheckSquare size={15} /></ToolbarButton>

            <div className="w-px h-6 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>

            {/* Links & Callout Inserter */}
            <ToolbarButton onClick={openLinkModal} isActive={editor.isActive('link')} title="Insert/Edit Link"><LinkIcon size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().unsetLink().run()} disabled={!editor.isActive('link')} title="Remove Link"><Unlink size={15} /></ToolbarButton>

            {/* Custom Callout Alert Box Inserter */}
            <div className="relative">
              <button
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => setActivePopover(activePopover === 'callout' ? null : 'callout')}
                className="p-2 flex items-center justify-center rounded-xl cursor-pointer hover:bg-neutral-200/80 dark:hover:bg-neutral-800 text-amber-600 dark:text-amber-400"
                type="button"
                title="خاص کال آؤٹ باکس شامل کریں (Insert Callout Card)"
              >
                <Sparkles size={15} />
              </button>

              {activePopover === 'callout' && (
                <>
                  <div className="fixed inset-0 z-30" onClick={() => setActivePopover(null)} />
                  <div className="absolute top-full mt-1 z-40 w-52 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl shadow-2xl p-1.5 space-y-1 text-right font-urdu" dir="rtl">
                    <div className="text-[11px] font-bold text-neutral-400 border-b border-neutral-100 dark:border-neutral-700 pb-1">
                      خاص ہائی لائٹ کارڈز (Callouts):
                    </div>
                    <button onClick={() => insertCalloutBox('info')} className="w-full text-right px-3 py-1.5 text-xs text-emerald-800 dark:text-emerald-300 hover:bg-emerald-50 rounded-xl cursor-pointer font-bold flex items-center gap-1.5">
                      <Info size={14} className="text-emerald-600" />
                      <span>💡 اہم معلومات (Info Box)</span>
                    </button>
                    <button onClick={() => insertCalloutBox('warning')} className="w-full text-right px-3 py-1.5 text-xs text-amber-800 dark:text-amber-300 hover:bg-amber-50 rounded-xl cursor-pointer font-bold flex items-center gap-1.5">
                      <AlertTriangle size={14} className="text-amber-600" />
                      <span>⚠️ اہم تنبیہ (Warning Box)</span>
                    </button>
                    <button onClick={() => insertCalloutBox('success')} className="w-full text-right px-3 py-1.5 text-xs text-teal-800 dark:text-teal-300 hover:bg-teal-50 rounded-xl cursor-pointer font-bold flex items-center gap-1.5">
                      <CheckCircle2 size={14} className="text-teal-600" />
                      <span>✅ تصدیق (Success Box)</span>
                    </button>
                    <button onClick={() => insertCalloutBox('qna')} className="w-full text-right px-3 py-1.5 text-xs text-sky-800 dark:text-sky-300 hover:bg-sky-50 rounded-xl cursor-pointer font-bold flex items-center gap-1.5">
                      <QuestionIcon size={14} className="text-sky-600" />
                      <span>❓ سوال و جواب (Q&A Box)</span>
                    </button>
                    <button onClick={() => insertCalloutBox('quote')} className="w-full text-right px-3 py-1.5 text-xs text-emerald-900 dark:text-emerald-200 hover:bg-emerald-50 rounded-xl cursor-pointer font-bold flex items-center gap-1.5">
                      <Quote size={14} className="text-emerald-600" />
                      <span>📜 قرآنی / عربی اقتباس</span>
                    </button>
                  </div>
                </>
              )}
            </div>

            <div className="w-px h-6 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>

            {/* Media Upload & Extras */}
            <ToolbarButton onClick={() => fileInputRef.current?.click()} title="Insert Image"><ImageIcon size={15} /></ToolbarButton>
            <ToolbarButton onClick={addYoutubeVideo} title="Insert YouTube Video"><YoutubeIcon size={15} /></ToolbarButton>
            <ToolbarButton onClick={insertCustomButton} title="Create Premium Custom Button"><Palette size={14} /></ToolbarButton>

            <div className="w-px h-6 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>

            {/* Core Blocks */}
            <ToolbarButton onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} title="Insert Table"><TableIcon size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().setHorizontalRule().run()} title="Horizontal Line"><Minus size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleBlockquote().run()} isActive={editor.isActive('blockquote')} title="Quote"><Quote size={15} /></ToolbarButton>
            <ToolbarButton onClick={() => editor.chain().focus().toggleCodeBlock().run()} isActive={editor.isActive('codeBlock')} title="Code Block"><Code size={15} /></ToolbarButton>
          </div>

          {/* DYNAMIC URDU SELECTED IMAGE OPTIONS */}
          {isImageActive && imageAttrs && (
            <ImageSettingsPanel 
              attrs={imageAttrs as any}
              onUpdate={(newAttrs) => {
                editor.chain().focus().updateAttributes('image', newAttrs).run();
              }}
              onDelete={() => {
                editor.chain().focus().deleteSelection().run();
              }}
            />
          )}

          {/* DYNAMIC URDU TABLE MANAGEMENT BAR */}
          {editor.isActive('table') && (
            <div className="flex flex-wrap items-center gap-1.5 p-2 bg-emerald-50/80 dark:bg-emerald-950/30 border-b border-neutral-300 dark:border-neutral-700 text-[11px] font-urdu text-emerald-900 dark:text-emerald-200 select-none">
              <span className="font-bold px-1.5 border-r border-emerald-300 dark:border-emerald-800 ml-1">ٹیبل ٹولز:</span>
              
              <button 
                type="button" 
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => editor.chain().focus().addColumnAfter().run()} 
                className="px-2.5 py-1 bg-white dark:bg-neutral-800 border border-emerald-200 dark:border-neutral-700 rounded-lg hover:bg-emerald-100 transition cursor-pointer font-bold"
              >
                + کالم آگے
              </button>
              
              <button 
                type="button" 
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => editor.chain().focus().deleteColumn().run()} 
                className="px-2.5 py-1 bg-white dark:bg-neutral-800 border border-rose-200 dark:border-rose-900 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 transition cursor-pointer font-bold"
              >
                - کالم حذف
              </button>
              
              <button 
                type="button" 
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => editor.chain().focus().addRowAfter().run()} 
                className="px-2.5 py-1 bg-white dark:bg-neutral-800 border border-emerald-200 dark:border-neutral-700 rounded-lg hover:bg-emerald-100 transition cursor-pointer font-bold"
              >
                + سطر نیچے
              </button>
              
              <button 
                type="button" 
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => editor.chain().focus().deleteRow().run()} 
                className="px-2.5 py-1 bg-white dark:bg-neutral-800 border border-rose-200 dark:border-rose-900 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-50 transition cursor-pointer font-bold"
              >
                - سطر حذف
              </button>
              
              <button 
                type="button" 
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => editor.chain().focus().mergeCells().run()} 
                className="px-2.5 py-1 bg-white dark:bg-neutral-800 border border-emerald-200 dark:border-neutral-700 rounded-lg hover:bg-emerald-100 transition cursor-pointer font-bold"
              >
                خانے ملائیں (Merge)
              </button>
              
              <button 
                type="button" 
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => editor.chain().focus().splitCell().run()} 
                className="px-2.5 py-1 bg-white dark:bg-neutral-800 border border-emerald-200 dark:border-neutral-700 rounded-lg hover:bg-emerald-100 transition cursor-pointer font-bold"
              >
                خانہ توڑیں (Split)
              </button>
              
              <button 
                type="button" 
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => editor.chain().focus().deleteTable().run()} 
                className="px-2.5 py-1 bg-rose-100 dark:bg-rose-950/40 text-rose-700 dark:text-rose-300 border border-rose-300 dark:border-rose-900 rounded-lg hover:bg-rose-200 transition cursor-pointer font-bold"
              >
                ٹیبل حذف کریں
              </button>
            </div>
          )}

          {/* MAIN TYPOGRAPHY EDITING CANVAS AREA */}
          <div 
            onClick={() => editor?.commands.focus()}
            className="min-h-[350px] max-h-[75vh] overflow-y-auto p-5 bg-white dark:bg-neutral-950/20 cursor-text focus-within:ring-2 focus-within:ring-emerald-500/20 transition-all"
            ref={printAreaRef}
          >
            <EditorContent editor={editor} />
          </div>
        </>
      )}

      {/* VIEW MODE 2: LIVE RESPONSIVE PREVIEW */}
      {viewMode === 'preview' && (
        <div className="p-4 bg-neutral-100 dark:bg-neutral-950 min-h-[400px] flex flex-col items-center space-y-4">
          
          {/* Viewport & Theme Controller Bar */}
          <div className="flex flex-wrap items-center justify-between w-full max-w-4xl p-2 bg-white dark:bg-neutral-850 rounded-2xl border border-neutral-200 dark:border-neutral-750 shadow-xs font-urdu text-xs">
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-neutral-500 dark:text-neutral-400">ڈیوائس پریویو:</span>
              <button
                onClick={() => setPreviewViewport('desktop')}
                className={`p-1.5 rounded-lg border transition cursor-pointer flex items-center gap-1 ${
                  previewViewport === 'desktop' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                <Monitor size={14} />
                <span>ڈیسک ٹاپ (100%)</span>
              </button>
              <button
                onClick={() => setPreviewViewport('tablet')}
                className={`p-1.5 rounded-lg border transition cursor-pointer flex items-center gap-1 ${
                  previewViewport === 'tablet' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                <Tablet size={14} />
                <span>ٹیبلیٹ (768px)</span>
              </button>
              <button
                onClick={() => setPreviewViewport('mobile')}
                className={`p-1.5 rounded-lg border transition cursor-pointer flex items-center gap-1 ${
                  previewViewport === 'mobile' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                <Smartphone size={14} />
                <span>موبائل (375px)</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setPreviewTheme(previewTheme === 'light' ? 'dark' : 'light')}
                className="px-3 py-1 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-700 font-bold transition cursor-pointer"
              >
                {previewTheme === 'light' ? '🌙 ڈارک تھیم' : '☀️ لائٹ تھیم'}
              </button>
            </div>
          </div>

          {/* Preview Canvas Device Frame */}
          <div 
            className={`transition-all duration-300 bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-y-auto ${
              previewTheme === 'dark' ? 'dark text-white bg-neutral-900' : 'text-neutral-900'
            } ${
              previewViewport === 'mobile' 
                ? 'w-[375px] max-w-full min-h-[600px] border-4 border-neutral-700 rounded-[35px]' 
                : previewViewport === 'tablet' 
                  ? 'w-[768px] max-w-full min-h-[650px] border-4 border-neutral-700 rounded-[28px]' 
                  : 'w-full max-w-4xl min-h-[500px]'
            }`}
            dir={dir}
          >
            <div 
              className="prose prose-sm sm:prose-base lg:prose-lg max-w-none font-urdu leading-relaxed text-right"
              dangerouslySetInnerHTML={{ __html: editor.getHTML() }}
            />
          </div>
        </div>
      )}

      {/* VIEW MODE 3: RAW CLEAN HTML CODE EDITOR */}
      {viewMode === 'code' && (
        <div className="p-4 bg-neutral-900 text-emerald-400 font-mono text-xs min-h-[400px] flex flex-col space-y-3">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2">
            <div className="flex items-center gap-2 font-urdu text-neutral-300">
              <FileCode size={16} className="text-emerald-400" />
              <span>ایچ ٹی ایم ایل کوڈ سورس (Clean HTML Output):</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyRawHtml}
                className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold font-urdu transition cursor-pointer flex items-center gap-1 text-xs"
              >
                {copiedCode ? <Check size={14} /> : <Copy size={14} />}
                <span>{copiedCode ? 'کاپی ہو گیا!' : 'کوڈ کاپی کریں'}</span>
              </button>
              <button
                onClick={handleApplyRawHtml}
                className="px-3 py-1 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 rounded-lg font-bold font-urdu transition cursor-pointer text-xs"
              >
                کوڈ لاگو کریں (Apply HTML)
              </button>
            </div>
          </div>

          <textarea
            value={rawHtmlCode}
            onChange={(e) => setRawHtmlCode(e.target.value)}
            rows={16}
            className="w-full bg-neutral-950 border border-neutral-800 rounded-2xl p-4 text-emerald-300 font-mono text-xs leading-relaxed focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-y"
            dir="ltr"
          />
        </div>
      )}

      {/* FOOTER ACCESSIBILITY BAR */}
      <div className="flex items-center justify-between px-4 py-2 bg-neutral-50 dark:bg-neutral-950/40 border-t border-neutral-200 dark:border-neutral-850 text-[10px] text-neutral-400 select-none">
        <div className="flex items-center gap-1 font-mono">
          <span>Enterprise Word/Office Paste & DOCX Engine Active. Ctrl+B, Ctrl+I, Ctrl+U supported.</span>
        </div>
        <div className="font-urdu">
          پروڈکشن لیول سیمیٹک ایچ ٹی ایم ایل آؤٹ پٹ (Semantic Clean HTML)
        </div>
      </div>

      {/* PORTABLE LINK MODAL */}
      <LinkModal
        isOpen={isLinkModalOpen}
        onClose={() => setIsLinkModalOpen(false)}
        initialUrl={linkUrl}
        initialText={linkText}
        initialNewTab={linkOpenInNewTab}
        onSave={(url, text, openInNewTab) => {
          handleSaveLink(url, text, openInNewTab);
          setIsLinkModalOpen(false);
        }}
      />
    </div>
  );
};

// HELPER ELEMENT FOR SELECTED IMAGES OPTIONS
const ImageSettingsPanel = ({
  attrs,
  onUpdate,
  onDelete,
}: {
  attrs: { src: string; alt?: string; title?: string; width?: string; alignment?: string; caption?: string };
  onUpdate: (newAttrs: Record<string, any>) => void;
  onDelete: () => void;
}) => {
  const [caption, setCaption] = useState(attrs.caption || '');

  useEffect(() => {
    setCaption(attrs.caption || '');
  }, [attrs.caption]);

  const handleWidthChange = (w: string) => {
    onUpdate({ width: w });
  };

  const handleAlignChange = (align: 'left' | 'center' | 'right') => {
    onUpdate({ alignment: align });
  };

  const handleCaptionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate({ caption });
  };

  return (
    <div className="p-4 bg-neutral-50 dark:bg-neutral-800/80 border-b border-neutral-200 dark:border-neutral-700 space-y-3 text-right" dir="rtl">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-neutral-200/50 dark:border-neutral-700/50">
        <button
          type="button"
          onClick={onDelete}
          className="px-3 py-1.5 text-xs font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 rounded-xl hover:bg-rose-100 dark:hover:bg-rose-950/40 transition flex items-center gap-1 font-urdu cursor-pointer"
        >
          <Trash2 size={13} />
          تصویر حذف کریں (Delete Image)
        </button>
        <div className="flex items-center gap-2">
          <ImageIcon size={15} className="text-emerald-600 dark:text-emerald-400" />
          <h4 className="text-xs font-bold text-neutral-700 dark:text-neutral-300 font-urdu">
            تصویر کی سیٹنگز (Selected Image Settings)
          </h4>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Alignment & Width */}
        <div className="space-y-2.5">
          {/* Alignment */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-1.5">
              {(['left', 'center', 'right'] as const).map((align) => (
                <button
                  key={align}
                  type="button"
                  onClick={() => handleAlignChange(align)}
                  className={`px-3 py-1 text-xs rounded-lg border transition cursor-pointer font-urdu ${
                    (attrs.alignment || 'center') === align
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold'
                      : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  {align === 'left' ? 'بائیں (Left)' : align === 'center' ? 'درمیان (Center)' : 'دائیں (Right)'}
                </button>
              ))}
            </div>
            <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 font-urdu shrink-0">ترتیب (Alignment):</span>
          </div>

          {/* Width Size */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex gap-1">
              {['25%', '50%', '75%', '100%'].map((w) => (
                <button
                  key={w}
                  type="button"
                  onClick={() => handleWidthChange(w)}
                  className={`px-2.5 py-1 text-xs rounded-lg border transition cursor-pointer ${
                    (attrs.width || '100%') === w
                      ? 'bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-600 dark:text-emerald-400 font-bold'
                      : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400'
                  }`}
                >
                  {w}
                </button>
              ))}
            </div>
            <span className="text-xs font-bold text-neutral-500 dark:text-neutral-400 font-urdu shrink-0">سائز (Width Size):</span>
          </div>
        </div>

        {/* Caption form */}
        <form onSubmit={handleCaptionSubmit} className="flex flex-col justify-end space-y-1.5">
          <label className="text-xs font-bold text-neutral-500 dark:text-neutral-400 font-urdu">تصویر کا عنوان (Caption):</label>
          <div className="flex gap-1.5">
            <button
              type="submit"
              className="px-3 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition cursor-pointer shrink-0 font-urdu"
            >
              اپڈیٹ کریں (Update)
            </button>
            <input
              type="text"
              placeholder="تصویر کے نیچے نظر آنے والی تحریر..."
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="flex-1 px-3 py-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl text-xs text-right font-urdu focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
        </form>
      </div>
    </div>
  );
};

// PORTABLE LINK MODAL COMPONENT
const LinkModal = ({
  isOpen,
  onClose,
  initialUrl,
  initialText,
  initialNewTab,
  onSave,
}: {
  isOpen: boolean;
  onClose: () => void;
  initialUrl: string;
  initialText: string;
  initialNewTab: boolean;
  onSave: (url: string, text: string, newTab: boolean) => void;
}) => {
  const [url, setUrl] = useState('');
  const [text, setText] = useState('');
  const [newTab, setNewTab] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setUrl(initialUrl || '');
      setText(initialText || '');
      setNewTab(initialNewTab !== undefined ? initialNewTab : true);
    }
  }, [isOpen, initialUrl, initialText, initialNewTab]);

  const handleSubmit = (e?: React.FormEvent | React.KeyboardEvent) => {
    e?.preventDefault();
    onSave(url, text, newTab);
    onClose();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSubmit(e);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-neutral-900/60 backdrop-blur-xs" onClick={onClose} />
      
      {/* Modal Card */}
      <div className="relative bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-3xl shadow-2xl p-6 w-full max-w-md space-y-4 text-right font-urdu" dir="rtl">
        <h3 className="font-bold text-base text-neutral-800 dark:text-neutral-100 font-urdu border-b border-neutral-100 dark:border-neutral-700 pb-2">
          لنک شامل / تبدیل کریں (Hyperlink)
        </h3>
        
        <div className="space-y-4">
          <div className="space-y-1.5 text-right">
            <label className="text-xs font-bold text-neutral-500 dark:text-neutral-400 font-urdu">لنک کا یو آر ایل (Link URL)</label>
            <input
              type="text"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full px-3 py-2 text-sm bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all text-left font-mono"
              required
            />
          </div>

          <div className="space-y-1.5 text-right">
            <label className="text-xs font-bold text-neutral-500 dark:text-neutral-400 font-urdu">لنک کا متن (Link Text)</label>
            <input
              type="text"
              placeholder="لنک پر کلک کریں"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full px-3 py-2 text-sm bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all font-urdu"
            />
          </div>

          <div className="flex items-center justify-between p-2 rounded-xl bg-neutral-50 dark:bg-neutral-900/50">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={newTab}
                onChange={(e) => setNewTab(e.target.checked)}
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-neutral-250 dark:bg-neutral-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-neutral-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-600"></div>
            </label>
            <span className="text-xs font-bold text-neutral-600 dark:text-neutral-300 font-urdu">نئے ٹیب میں کھولیں (Open in New Tab)</span>
          </div>

          <div className="flex items-center gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-700 justify-start">
            <button
              type="button"
              onClick={() => handleSubmit()}
              className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 rounded-xl transition shadow-md font-urdu cursor-pointer"
            >
              محفوظ کریں (Save)
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 text-xs font-bold text-neutral-500 dark:text-neutral-400 bg-neutral-100 dark:bg-neutral-700 hover:bg-neutral-200 dark:hover:bg-neutral-600 rounded-xl transition font-urdu cursor-pointer"
            >
              منسوخ کریں (Cancel)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
