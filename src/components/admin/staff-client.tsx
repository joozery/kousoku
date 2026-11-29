'use client';

import { useState, useMemo, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Plus, UsersRound } from 'lucide-react';
import { createEmployee, updateEmployee, deleteEmployee } from '@/app/actions/employees';
import type { EmployeeRow } from '@/lib/employees';
import type { EmpRole } from '@/models/Employee';
import { ROLE_LABELS, COMMON_BANKS, EMPTY_FORM } from './staff/shared';
import { StaffStats } from './staff/staff-stats';
import { StaffToolbar, type StatusFilter, type StaffView } from './staff/staff-toolbar';
import { StaffEmpty } from './staff/staff-empty';
import { StaffCardGrid } from './staff/staff-card-grid';
import { StaffTable } from './staff/staff-table';
import { StaffFormModal } from './staff/staff-form-modal';
import { DeleteStaffDialog } from './staff/delete-staff-dialog';

export function StaffClient({ initialEmployees }: { initialEmployees: EmployeeRow[] }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [search, setSearch]       = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('active');
  const [view, setView] = useState<StaffView>('cards');
  const [modal, setModal]         = useState<'add' | 'edit' | null>(null);
  const [editTarget, setEditTarget] = useState<EmployeeRow | null>(null);
  const [form, setForm]           = useState(EMPTY_FORM);
  const [deleteTarget, setDeleteTarget] = useState<EmployeeRow | null>(null);
  const [error, setError]         = useState('');

  const [isCustomRole, setIsCustomRole] = useState(false);
  const [isCustomBank, setIsCustomBank] = useState(false);

  const allUniqueRoles = useMemo(() => {
    return Array.from(new Set([
      ...Object.values(ROLE_LABELS),
      ...initialEmployees.map(e => ROLE_LABELS[e.role as EmpRole] || e.role)
    ])).sort();
  }, [initialEmployees]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return initialEmployees.filter(e => {
      const eRoleTh = ROLE_LABELS[e.role as EmpRole] || e.role;
      const matchRole = roleFilter === 'all' || eRoleTh === roleFilter;
      const matchSearch = !q
        || e.name.toLowerCase().includes(q)
        || e.nickname.toLowerCase().includes(q)
        || e.empId.toLowerCase().includes(q)
        || e.phone.includes(q);
      const matchStatus = statusFilter === 'all' || e.status === statusFilter;
      return matchRole && matchSearch && matchStatus;
    });
  }, [initialEmployees, search, roleFilter, statusFilter]);

  const resignedCount = initialEmployees.filter(e => e.status === 'resigned').length;
  const activeCount = initialEmployees.filter(e => e.status === 'active').length;
  const onLeaveCount = initialEmployees.filter(e => e.status === 'on_leave').length;
  const payroll = initialEmployees
    .filter(e => e.status !== 'resigned')
    .reduce((s, e) => s + e.baseSalary, 0);

  function openAdd() { 
    setForm(EMPTY_FORM); 
    setError(''); 
    setIsCustomRole(false);
    setIsCustomBank(false);
    setModal('add'); 
  }
  function openEdit(e: EmployeeRow) {
    setEditTarget(e);
    const translatedRole = ROLE_LABELS[e.role as EmpRole] || e.role;
    setForm({
      name: e.name, nickname: e.nickname, phone: e.phone, idCard: e.idCard,
      role: translatedRole, employeeType: e.employeeType ?? 'fulltime',
      status: e.status, baseSalary: e.baseSalary,
      dailyRate: e.dailyRate ?? 0, hourlyRate: e.hourlyRate ?? 0,
      lateDeductRate: e.lateDeductRate ?? 300, otRate: e.otRate ?? 200,
      hasSocialSecurity: e.hasSocialSecurity !== false,
      sssCustomAmount: e.sssCustomAmount ?? 0,
      startDate: e.startDate ? e.startDate.slice(0, 10) : '',
      bankAccount: e.bankAccount, bankName: e.bankName, address: e.address, note: e.note,
    });
    setIsCustomRole(!allUniqueRoles.includes(translatedRole));
    setIsCustomBank(!COMMON_BANKS.includes(e.bankName) && e.bankName !== '');
    setError('');
    setModal('edit');
  }
  function closeModal() { setModal(null); setEditTarget(null); setError(''); }

  function handleSave() {
    if (!form.name || !form.startDate) { setError('กรุณากรอกชื่อและวันเริ่มงาน'); return; }
    startTransition(async () => {
      const res = modal === 'add'
        ? await createEmployee(form)
        : await updateEmployee(editTarget!.id, form);
      if (!res.ok) { setError(res.error); return; }
      closeModal();
      router.refresh();
    });
  }

  function handleDelete() {
    if (!deleteTarget) return;
    startTransition(async () => {
      await deleteEmployee(deleteTarget.id);
      setDeleteTarget(null);
      router.refresh();
    });
  }

  return (
    <div className="mx-auto max-w-7xl space-y-6 pb-8">
      <div className="relative overflow-hidden rounded-3xl bg-[#0C2A58] px-5 py-6 text-white shadow-sm sm:px-7 sm:py-7">
        <div aria-hidden className="pointer-events-none absolute -right-12 -top-24 h-64 w-64 rounded-full bg-blue-400/15 blur-3xl" />
        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/12 text-white ring-1 ring-white/20">
              <UsersRound size={23} />
            </div>
            <div>
              <p className="text-xs font-bold tracking-[0.16em] text-blue-200 uppercase">People management</p>
              <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">พนักงาน</h1>
              <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-blue-100/90">จัดการรายชื่อ ข้อมูลส่วนตัว และเงินเดือนของพนักงานทั้งหมด</p>
            </div>
          </div>
          <button type="button" onClick={openAdd} className="inline-flex h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 text-sm font-bold text-[#0C2A58] shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:w-auto">
            <Plus size={18} /> เพิ่มพนักงานใหม่
          </button>
        </div>
      </div>

      <StaffStats total={initialEmployees.length} activeCount={activeCount} onLeaveCount={onLeaveCount} payroll={payroll} />

      <StaffToolbar
        counts={{ active: activeCount, onLeave: onLeaveCount, resigned: resignedCount, all: initialEmployees.length }}
        statusFilter={statusFilter} setStatusFilter={setStatusFilter}
        search={search} setSearch={setSearch}
        roleFilter={roleFilter} setRoleFilter={setRoleFilter}
        roles={allUniqueRoles}
        view={view} setView={setView}
      />

      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">รายชื่อพนักงาน</h2>
          <p className="mt-0.5 text-xs text-slate-500">แสดง {filtered.length} จาก {initialEmployees.length} รายการ</p>
        </div>
        <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-600">{filtered.length} คน</span>
      </div>

      {filtered.length === 0 && <div className="rounded-2xl border border-slate-200 bg-white"><StaffEmpty isEmpty={initialEmployees.length === 0} /></div>}
      {filtered.length > 0 && view === 'cards' && <StaffCardGrid rows={filtered} onEdit={openEdit} onDelete={setDeleteTarget} />}
      {filtered.length > 0 && view === 'table' && <StaffTable rows={filtered} onEdit={openEdit} onDelete={setDeleteTarget} />}

      <StaffFormModal
        modal={modal} form={form} setForm={setForm} error={error}
        isCustomRole={isCustomRole} setIsCustomRole={setIsCustomRole}
        isCustomBank={isCustomBank} setIsCustomBank={setIsCustomBank}
        roles={allUniqueRoles} isPending={isPending} onClose={closeModal} onSave={handleSave}
      />

      <DeleteStaffDialog target={deleteTarget} isPending={isPending} onCancel={() => setDeleteTarget(null)} onConfirm={handleDelete} />
    </div>
  );
}

