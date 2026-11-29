import Link from 'next/link';

/** กรอบการ์ดสีขาวของแต่ละส่วนใน dashboard (หัวข้อ + ลิงก์มุมขวา) */
export function Panel({ title, action, className = '', children }: {
  title: React.ReactNode;
  action?: { href: string; label: string } | React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  const actionNode = action && typeof action === 'object' && 'href' in action
    ? <Link href={action.href} className="text-xs font-semibold text-green-600 hover:text-green-700">{action.label}</Link>
    : action;
  return (
    <section className={`bg-white rounded-2xl border border-slate-200/70 p-5 sm:p-6 ${className}`}>
      <div className="flex items-center justify-between mb-5">
        <h3 className="font-bold text-slate-800 flex items-center gap-2">{title}</h3>
        {actionNode}
      </div>
      {children}
    </section>
  );
}
