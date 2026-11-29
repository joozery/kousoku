import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { TYPE_LABEL, TYPE_STYLE, STATUS_STYLE } from '@/components/admin/documents/shared';
import { Panel } from './panel';
import { fmt, fmtThShort, type DashboardData } from './shared';

const head = 'h-9 text-xs font-bold text-slate-500';

export function RecentDocsTable({ recentDocs }: { recentDocs: DashboardData['recentDocs'] }) {
  return (
    <Panel className="lg:col-span-2" title="เอกสารเคลื่อนไหวล่าสุด" action={{ href: '/admin/documents', label: 'ดูทั้งหมด →' }}>
      {recentDocs.length === 0 ? (
        <div className="text-center py-10 text-slate-400 text-sm">ยังไม่มีเอกสาร</div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className={head}>เลขที่</TableHead>
              <TableHead className={head}>ประเภท</TableHead>
              <TableHead className={head}>ลูกค้า</TableHead>
              <TableHead className={`${head} text-right`}>ยอดรวม</TableHead>
              <TableHead className={`${head} text-center`}>สถานะ</TableHead>
              <TableHead className={`${head} text-right`}>วันที่</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentDocs.map(doc => {
              const st = STATUS_STYLE[doc.status];
              return (
                <TableRow key={doc.id}>
                  <TableCell className="text-xs font-mono">
                    <Link href={`/admin/documents/${doc.id}/print`} className="text-slate-500 hover:text-green-700 hover:underline">{doc.docNumber}</Link>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={`rounded-md text-[10px] font-bold ${TYPE_STYLE[doc.type] ?? 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                      {TYPE_LABEL[doc.type] ?? doc.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs font-medium text-slate-700 max-w-[140px] truncate">{doc.customerName}</TableCell>
                  <TableCell className="text-xs font-bold text-slate-900 text-right">฿{fmt(doc.grandTotal)}</TableCell>
                  <TableCell className="text-center">
                    <Badge variant="outline" className={`text-[10px] font-bold ${st?.className ?? 'bg-slate-50 text-slate-500 border-slate-200/50'}`}>{st?.label ?? doc.status}</Badge>
                  </TableCell>
                  <TableCell className="text-xs text-slate-400 text-right whitespace-nowrap">{fmtThShort(doc.activityAt)}</TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </Panel>
  );
}
