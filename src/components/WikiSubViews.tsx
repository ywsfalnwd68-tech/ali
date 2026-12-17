import React, { useState } from 'react';
import { Copy, Check, MessageSquarePlus } from 'lucide-react';
import { REVISION_HISTORY, TALK_THREADS, WIKITEXT_SOURCE } from '../data/articleData';

export const WikiSourceView: React.FC<{ onReturnToRead: () => void }> = ({ onReturnToRead }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(WIKITEXT_SOURCE);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="space-y-4">
      <div className="p-3 bg-[var(--wiki-bg-surface)] border border-[var(--wiki-border-subtle)] text-[13.5px] leading-relaxed">
        <b>هذه الصفحة محمية جزئياً</b> لضمان دقة البيانات الرياضية والمصادر. يمكنك مطالعة الكود المصدري (ويكي نص) أدناه أو نسخه.{' '}
        <button type="button" onClick={onReturnToRead} className="wiki-link font-semibold cursor-pointer">
          العودة إلى المقالة
        </button>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-[13px] font-bold text-[var(--wiki-text-heading)]">
          المصدر المصدري لصفحة: علي مثنى حسن
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[var(--wiki-bg-surface)] border border-[var(--wiki-border-base)] rounded-[2px] text-[12.5px] hover:bg-[var(--wiki-bg-hover)] cursor-pointer"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? 'تم النسخ' : 'نسخ نص ويكي'}</span>
        </button>
      </div>

      <textarea
        readOnly
        value={WIKITEXT_SOURCE}
        rows={22}
        dir="rtl"
        aria-label="المصدر المصدري للمقالة"
        className="w-full p-3 text-[13px] wiki-mono bg-[var(--wiki-bg-surface)] text-[var(--wiki-text-base)] border border-[var(--wiki-border-base)] rounded-[2px] focus:outline-none leading-relaxed"
      />
    </div>
  );
};

export const WikiHistoryView: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="p-3 bg-[var(--wiki-bg-surface)] border border-[var(--wiki-border-subtle)] text-[13.5px]">
        عرض تاريخ التعديلات والمراجعات المستقرة لمقالة <b>علي مثنى حسن</b>.
      </div>

      <ul className="divide-y divide-[var(--wiki-border-divider)] border border-[var(--wiki-border-subtle)] bg-[var(--wiki-bg-page)]">
        {REVISION_HISTORY.map((rev, index) => (
          <li key={rev.id} className="p-3 text-[13.5px] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-[var(--wiki-link)]">{rev.date}</span>
                <span className="text-[var(--wiki-text-subtle)]">·</span>
                <span className="font-medium text-[var(--wiki-text-heading)]">{rev.user}</span>
                <span className="text-[12px] text-[var(--wiki-text-subtle)] tabular-nums">
                  ({rev.bytes})
                </span>
                <span className="text-[12px] font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  ({rev.diff})
                </span>
                {index === 0 && (
                  <span className="text-[11.5px] text-[var(--wiki-text-subtle)]">
                    [المراجعة الحالية]
                  </span>
                )}
              </div>
              <div className="text-[13px] text-[var(--wiki-text-subtle)] mt-1">
                ({rev.summary})
              </div>
            </div>
            <div className="text-[12px] text-[var(--wiki-text-subtle)] tabular-nums shrink-0">
              نسخة #{rev.id}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const WikiTalkView: React.FC = () => {
  const [threads, setThreads] = useState(TALK_THREADS);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [showForm, setShowForm] = useState(false);

  const handleAddTopic = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;
    setThreads((prev) => [
      {
        id: `talk-${Date.now()}`,
        title: newTitle.trim(),
        author: 'مساهم زائر',
        timestamp: '17 ديسمبر 2026، الآن',
        body: newBody.trim(),
      },
      ...prev,
    ]);
    setNewTitle('');
    setNewBody('');
    setShowForm(false);
  };

  return (
    <div className="space-y-4">
      <div className="p-3 bg-[var(--wiki-bg-surface)] border border-[var(--wiki-border-subtle)] text-[13.5px] flex flex-wrap items-center justify-between gap-2">
        <span>
          هذه صفحة النقاش المخصصة لمناقشة تحسينات وتحديثات مقالة <b>علي مثنى حسن</b>.
        </span>
        <button
          type="button"
          onClick={() => setShowForm((prev) => !prev)}
          className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#3366cc] text-white rounded-[2px] text-[12.5px] font-medium hover:bg-[#2a54a8] cursor-pointer"
        >
          <MessageSquarePlus className="w-3.5 h-3.5" />
          <span>أضف موضوعاً</span>
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAddTopic}
          className="p-4 bg-[var(--wiki-bg-surface)] border border-[var(--wiki-border-base)] space-y-3"
        >
          <div>
            <label className="block text-[13px] font-bold mb-1">عنوان الموضوع</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="مثال: تحديث إحصائيات الموسم الحالي"
              className="w-full px-3 py-1.5 text-[13.5px] bg-[var(--wiki-bg-page)] border border-[var(--wiki-border-base)] rounded-[2px]"
            />
          </div>
          <div>
            <label className="block text-[13px] font-bold mb-1">النص</label>
            <textarea
              rows={3}
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              placeholder="اكتب ملاحظتك أو مقترحك لتحسين المقالة..."
              className="w-full px-3 py-1.5 text-[13.5px] bg-[var(--wiki-bg-page)] border border-[var(--wiki-border-base)] rounded-[2px]"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="px-3.5 py-1.5 bg-[#3366cc] text-white rounded-[2px] text-[13px] font-medium hover:bg-[#2a54a8] cursor-pointer"
            >
              نشر الموضوع
            </button>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-3.5 py-1.5 bg-[var(--wiki-bg-page)] border border-[var(--wiki-border-base)] rounded-[2px] text-[13px] cursor-pointer"
            >
              إلغاء
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {threads.map((thread) => (
          <div key={thread.id} className="border-b border-[var(--wiki-border-divider)] pb-4">
            <h3 className="wiki-heading-font text-[19px] font-bold text-[var(--wiki-text-heading)] mb-1.5">
              {thread.title}
            </h3>
            <p className="text-[14px] leading-relaxed mb-1.5">{thread.body}</p>
            <div className="text-[12px] text-[var(--wiki-text-subtle)]">
              — <span className="wiki-link font-medium">{thread.author}</span> · {thread.timestamp}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
