'use client';

import { X, BadgeCheck } from 'lucide-react';
import { DatePicker } from "@/components/ui/date-picker";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { EmployeeRow } from '@/lib/employees';
import { COMMON_BANKS, STATUS_LABELS, type StaffForm } from './shared';

const NO_BANK = '__none__';

const inputCls = 'w-full px-4 py-2.5 text-sm font-medium border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-green-500/20 focus:border-green-400 transition-colors shadow-sm placeholder-slate-300';

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5 flex flex-col">
      <label className="text-xs font-bold text-slate-600 pl-1">{label}</label>
      {children}
    </div>
  );
}

export function StaffFormModal({ modal, form, setForm, error, isCustomRole, setIsCustomRole, isCustomBank, setIsCustomBank, roles, isPending, onClose, onSave }: {
  modal: 'add' | 'edit' | null;
  form: StaffForm; setForm: React.Dispatch<React.SetStateAction<StaffForm>>;
  error: string;
  isCustomRole: boolean; setIsCustomRole: (v: boolean) => void;
  isCustomBank: boolean; setIsCustomBank: (v: boolean) => void;
  roles: string[];
  isPending: boolean;
  onClose: () => void; onSave: () => void;
}) {
  if (!modal) return null;
  return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-white z-10">
              <div>
                <h2 className="font-black text-lg text-slate-900">{modal === 'add' ? 'เพิ่มพนักงานใหม่' : 'แก้ไขข้อมูลพนักงาน'}</h2>
                <p className="text-xs text-slate-500 mt-0.5">{modal === 'add' ? 'กรอกข้อมูลพื้นฐานของพนักงานเพื่อเพิ่มเข้าระบบ' : 'อัปเดตข้อมูลส่วนตัวหรือการทำงานของพนักงาน'}</p>
              </div>
              <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800 transition-colors">
                <X size={16} strokeWidth={2.5} />
              </button>
            </div>
            
            <div className="p-6 overflow-y-auto flex-1 space-y-6">
              {error && (
                <div className="bg-red-50 border border-red-100 text-red-600 px-4 py-3 rounded-xl text-sm font-medium flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500"></div>
                  {error}
                </div>
              )}
              
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">ข้อมูลส่วนตัว</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="ชื่อ-นามสกุล *">
                    <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className={inputCls} placeholder="เช่น สมศักดิ์ ทองดี" />
                  </Field>
                  <Field label="ชื่อเล่น">
                    <input value={form.nickname} onChange={e => setForm(f => ({ ...f, nickname: e.target.value }))} className={inputCls} placeholder="เช่น ศักดิ์" />
                  </Field>
                  <Field label="เบอร์โทรศัพท์">
                    <input value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value.replace(/\D/g, '').slice(0, 10) }))} maxLength={10} className={inputCls} placeholder="0812345678" />
                  </Field>
                  <Field label="เลขประจำตัวประชาชน / พาสปอร์ต">
                    <input value={form.idCard} onChange={e => setForm(f => ({ ...f, idCard: e.target.value.slice(0, 13) }))} maxLength={13} className={inputCls} placeholder="เลข 13 หลัก หรือ พาสปอร์ต" />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="ที่อยู่ปัจจุบัน">
                      <textarea value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} className={`${inputCls} min-h-[80px] resize-none`} placeholder="บ้านเลขที่, ถนน, ซอย, จังหวัด..." />
                    </Field>
                  </div>
                </div>
              </div>

              <div className="h-px bg-slate-100"></div>

              {/* ประเภทพนักงาน + เวรงาน */}
              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">ประเภท & เวรงาน</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="ประเภทพนักงาน">
                    <div className="flex gap-2">
                      {(['fulltime', 'parttime'] as const).map(t => (
                        <button key={t} type="button"
                          onClick={() => setForm(f => ({ ...f, employeeType: t }))}
                          className={`flex-1 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                            form.employeeType === t
                              ? t === 'fulltime' ? 'bg-slate-800 text-white border-slate-800' : 'bg-amber-500 text-white border-amber-500'
                              : 'border-slate-200 text-slate-500 hover:border-slate-300'
                          }`}>
                          {t === 'fulltime' ? 'ประจำ' : 'พาร์ทไทม์'}
                        </button>
                      ))}
                    </div>
                  </Field>
                  <Field label="ค่าปรับสาย (บาท/ชม.)">
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium">฿</span>
                      <input type="number" value={form.lateDeductRate || ''} onChange={e => setForm(f => ({ ...f, lateDeductRate: +e.target.value }))} className={`${inputCls} pl-8`} placeholder="300" />
                    </div>
                  </Field>
                  <Field label="อัตรา OT (บาท/ชม.)">
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium">฿</span>
                      <input type="number" value={form.otRate || ''} onChange={e => setForm(f => ({ ...f, otRate: +e.target.value }))} className={`${inputCls} pl-8`} placeholder={form.employeeType === 'parttime' ? 'คิดจาก hourly×1.5' : '200'} disabled={form.employeeType === 'parttime'} />
                    </div>
                    {form.employeeType === 'parttime' && <p className="text-[10px] text-slate-400 mt-1">พาร์ทไทม์: ชั่วโมงละ × 1.5 อัตโนมัติ</p>}
                  </Field>
                  <Field label="ประกันสังคม">
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => setForm(f => ({ ...f, hasSocialSecurity: !f.hasSocialSecurity }))}
                        className={`flex items-center gap-3 w-full px-4 py-2.5 rounded-xl border-2 transition-all font-semibold text-sm
                          ${form.hasSocialSecurity
                            ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
                            : 'border-slate-200 bg-slate-50 text-slate-400'}`}
                      >
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all
                          ${form.hasSocialSecurity ? 'border-emerald-500 bg-emerald-500' : 'border-slate-300'}`}>
                          {form.hasSocialSecurity && <div className="w-2 h-2 rounded-full bg-white" />}
                        </div>
                        {form.hasSocialSecurity ? 'มีประกันสังคม' : 'ไม่มีประกันสังคม'}
                      </button>
                      {form.hasSocialSecurity && (
                        <div>
                          <div className="relative">
                            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium">฿</span>
                            <input
                              type="number" min={0}
                              value={form.sssCustomAmount || ''}
                              onChange={e => setForm(f => ({ ...f, sssCustomAmount: Math.max(0, +e.target.value) }))}
                              className={`${inputCls} pl-8`}
                              placeholder="เว้นว่าง = หัก 5% อัตโนมัติ (สูงสุด 750)"
                            />
                          </div>
                          <p className="text-[10px] text-slate-400 mt-1">
                            {form.sssCustomAmount > 0
                              ? `หักเดือนละ ฿${form.sssCustomAmount.toLocaleString('th-TH')} ตามที่กำหนด`
                              : 'คำนวณอัตโนมัติ 5% ของเงินเดือน (ฐานสูงสุด 15,000 → หักสูงสุด 750)'}
                          </p>
                        </div>
                      )}
                    </div>
                  </Field>
                </div>
              </div>

              <div className="h-px bg-slate-100"></div>

              <div>
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">ข้อมูลการทำงาน & การเงิน</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="ตำแหน่ง *">
                    {!isCustomRole ? (
                      <Select
                        items={[...roles.map(r => ({ value: r, label: r })), { value: 'CUSTOM', label: '+ อื่นๆ (พิมพ์เพิ่มเอง)' }]}
                        value={roles.includes(form.role) ? form.role : null}
                        onValueChange={v => {
                          if (v === 'CUSTOM') {
                            setIsCustomRole(true);
                            setForm(f => ({ ...f, role: '' }));
                          } else if (v) {
                            setForm(f => ({ ...f, role: v }));
                          }
                        }}
                      >
                        <SelectTrigger className="w-full rounded-xl border-slate-200 bg-white shadow-sm data-[size=default]:h-10 px-4 text-sm font-medium"><SelectValue placeholder="-- เลือกตำแหน่ง --" /></SelectTrigger>
                        <SelectContent>
                          {roles.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}
                          <SelectItem value="CUSTOM">+ อื่นๆ (พิมพ์เพิ่มเอง)</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex gap-2">
                        <input 
                          autoFocus
                          value={form.role} 
                          onChange={e => setForm(f => ({ ...f, role: e.target.value }))} 
                          className={inputCls} 
                          placeholder="พิมพ์ตำแหน่งใหม่..."
                        />
                        <button type="button" onClick={() => {
                          setIsCustomRole(false);
                          setForm(f => ({ ...f, role: roles[0] || 'ช่างเทคนิค' }));
                        }} className="px-3 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shrink-0">
                          ยกเลิก
                        </button>
                      </div>
                    )}
                  </Field>
                  <Field label="สถานะการทำงาน *">
                    <Select
                      items={Object.entries(STATUS_LABELS).map(([value, label]) => ({ value, label }))}
                      value={form.status}
                      onValueChange={v => { if (v) setForm(f => ({ ...f, status: v as EmployeeRow['status'] })); }}
                    >
                      <SelectTrigger className="w-full rounded-xl border-slate-200 bg-white shadow-sm data-[size=default]:h-10 px-4 text-sm font-medium"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {Object.entries(STATUS_LABELS).map(([k, v]) => <SelectItem key={k} value={k}>{v}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </Field>
                  <Field label="วันที่เริ่มงาน *">
                    <DatePicker value={form.startDate} onChange={e => setForm(f => ({ ...f, startDate: e.target.value }))} className={inputCls} />
                  </Field>
                  {form.employeeType === 'fulltime' ? (
                    <Field label="ฐานเงินเดือน (บาท)">
                      <div className="relative">
                        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium">฿</span>
                        <input type="number" value={form.baseSalary || ''} onChange={e => setForm(f => ({ ...f, baseSalary: +e.target.value }))} className={`${inputCls} pl-8`} placeholder="15000" />
                      </div>
                    </Field>
                  ) : (
                    <div className="grid grid-cols-2 gap-3 sm:col-span-2">
                      <Field label="ค่าจ้างรายวัน (บาท)">
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium">฿</span>
                          <input type="number" value={form.dailyRate || ''} onChange={e => setForm(f => ({ ...f, dailyRate: +e.target.value }))} className={`${inputCls} pl-8`} placeholder="600" />
                        </div>
                      </Field>
                      <Field label="ค่าจ้างรายชั่วโมง (บาท)">
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-medium">฿</span>
                          <input type="number" value={form.hourlyRate || ''} onChange={e => setForm(f => ({ ...f, hourlyRate: +e.target.value }))} className={`${inputCls} pl-8`} placeholder="60" />
                        </div>
                      </Field>
                    </div>
                  )}
                  <Field label="ธนาคารที่รับเงิน">
                    {!isCustomBank ? (
                      <Select
                        items={[{ value: NO_BANK, label: '- ไม่ระบุ -' }, ...COMMON_BANKS.map(b => ({ value: b, label: b })), { value: 'CUSTOM', label: '+ อื่นๆ (พิมพ์เพิ่มเอง)' }]}
                        value={COMMON_BANKS.includes(form.bankName) ? form.bankName : NO_BANK}
                        onValueChange={v => {
                          if (v === 'CUSTOM') {
                            setIsCustomBank(true);
                            setForm(f => ({ ...f, bankName: '' }));
                          } else if (v) {
                            setForm(f => ({ ...f, bankName: v === NO_BANK ? '' : v }));
                          }
                        }}
                      >
                        <SelectTrigger className="w-full rounded-xl border-slate-200 bg-white shadow-sm data-[size=default]:h-10 px-4 text-sm font-medium"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value={NO_BANK}>- ไม่ระบุ -</SelectItem>
                          {COMMON_BANKS.map(b => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                          <SelectItem value="CUSTOM">+ อื่นๆ (พิมพ์เพิ่มเอง)</SelectItem>
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="flex gap-2">
                        <input 
                          autoFocus
                          value={form.bankName} 
                          onChange={e => setForm(f => ({ ...f, bankName: e.target.value }))} 
                          className={inputCls} 
                          placeholder="พิมพ์ชื่อธนาคาร..."
                        />
                        <button type="button" onClick={() => {
                          setIsCustomBank(false);
                          setForm(f => ({ ...f, bankName: '' }));
                        }} className="px-3 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shrink-0">
                          ยกเลิก
                        </button>
                      </div>
                    )}
                  </Field>
                  <Field label="เลขที่บัญชี">
                    <input value={form.bankAccount} onChange={e => setForm(f => ({ ...f, bankAccount: e.target.value }))} className={inputCls} placeholder="123-4-56789-0" />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="หมายเหตุ (ถ้ามี)">
                      <input value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))} className={inputCls} placeholder="ข้อมูลเพิ่มเติมอื่นๆ..." />
                    </Field>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="px-6 py-4 border-t border-slate-100 bg-slate-50 flex justify-end gap-3 z-10">
              <button onClick={onClose} className="px-5 py-2.5 text-sm font-bold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
                ยกเลิก
              </button>
              <button onClick={onSave} disabled={!form.name || !form.startDate || isPending}
                className="px-6 py-2.5 text-sm font-bold bg-slate-900 text-white rounded-xl hover:bg-green-600 disabled:opacity-50 disabled:hover:bg-slate-900 transition-colors shadow-md flex items-center gap-2">
                {isPending ? 'กำลังบันทึก...' : (
                  <>
                    <BadgeCheck size={16} /> {modal === 'add' ? 'บันทึกพนักงานใหม่' : 'บันทึกการแก้ไข'}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
  );
}
