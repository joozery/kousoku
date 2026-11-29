'use client';

import { useState, useMemo, useTransition } from 'react';
import { useRouter } from 'next/navigation';
import { Plus } from 'lucide-react';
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
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">พนักงาน</h1>
          <p className="text-sm text-slate-500 mt-1">จัดการรายชื่อ ข้อมูลส่วนตัว และเงินเดือนของพนักงานทั้งหมด</p>
        </div>
        <button onClick={openAdd} className="flex items-center justify-center gap-2 h-10 px-5 bg-green-600 text-white rounded-xl font-bold text-sm hover:bg-green-700 transition-colors shadow-sm w-full md:w-auto">
          <Plus size={16} /> เพิ่มพนักงานใหม่
        </button>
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

      {filtered.length === 0 && <div className="bg-white rounded-2xl border border-slate-200"><StaffEmpty isEmpty={initialEmployees.length === 0} /></div>}
      {filtered.length > 0 && view === 'cards' && <StaffCardGrid rows={filtered} onEdit={openEdit} onDelete={setDeleteTarget} />}
      {filtered.length > 0 && view === 'table' && <StaffTable rows={filtered} onEdit={openEdit} onDelete={setDeleteTarget} />}

      <p className="text-xs text-slate-400 mt-4">แสดง {filtered.length} จาก {initialEmployees.length} รายการ</p>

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

