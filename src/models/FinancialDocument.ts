import { Schema, model, models } from 'mongoose';

const itemSchema = new Schema({
  // ผูกกับสินค้าในคลัง — ใบ INV/ใบแจ้งหนี้ที่ผูกไว้จะตัดสต๊อกอัตโนมัติตอนสร้าง
  productId:    { type: Schema.Types.ObjectId, ref: 'Product', default: null },
  itemCode:     { type: String, default: '' },
  unit:         { type: String, default: '' },
  description:  { type: String, required: true },
  qty:          { type: Number, required: true },
  unitPrice:    { type: Number, required: true },
  discount:     { type: Number, default: 0 },
  discountType: { type: String, enum: ['pct', 'amt'], default: 'pct' },
  lineTotal:    { type: Number, required: true },
}, { _id: false });

const financialDocSchema = new Schema({
  docNumber:     { type: String, required: true, unique: true },
  type:          { type: String, enum: ['invoice', 'quote', 'credit_note', 'billing_note', 'payment_note', 'booking_note', 'delivery_note'], required: true },
  source:        { type: String, enum: ['booking', 'manual'], default: 'manual' },
  bookingId:     { type: Schema.Types.ObjectId, ref: 'Booking', default: null },
  bookingRef:    { type: String, default: '' },
  relatedDocId:     { type: Schema.Types.ObjectId, ref: 'FinancialDocument', default: null },
  relatedDocNumber: { type: String, default: '' },

  customerName:    { type: String, required: true },
  customerPhone:   { type: String, default: '' },
  customerEmail:   { type: String, default: '' },
  customerLineId:  { type: String, default: '' },
  customerCar:     { type: String, default: '' },
  customerAddress: { type: String, default: '' },
  customerTaxId:   { type: String, default: '' },
  // สำนักงานใหญ่/สาขา ของลูกค้า (สำหรับใบกำกับภาษี) — '' | 'สำนักงานใหญ่' | 'สาขาที่ 00001'
  customerBranch:  { type: String, default: '' },

  // ใบส่งสินค้า (delivery_note)
  customerCode:    { type: String, default: '' },
  shippingAddress: { type: String, default: '' },
  contactName:     { type: String, default: '' },
  deliveryDate:    { type: Date, default: null },
  customerPO:      { type: String, default: '' },
  productionOrder: { type: String, default: '' },
  paymentTerms:    { type: String, default: '' },
  salesperson:     { type: String, default: '' },
  hidePrices:      { type: Boolean, default: false },

  items:         { type: [itemSchema], default: [] },

  subtotal:      { type: Number, required: true },
  discountTotal: { type: Number, default: 0 },
  vatRate:       { type: Number, default: 7 },
  vatAmount:     { type: Number, default: 0 },
  grandTotal:    { type: Number, required: true },
  withholdingTaxRate: { type: Number, default: 0 },
  withholdingAmount:  { type: Number, default: 0 },

  paymentMethod: { type: String, enum: ['cash', 'transfer', 'credit_card', 'pending'], default: 'pending' },
  paidAt:        { type: Date, default: null },

  technicianName: { type: String, default: '' },
  depositAmount:  { type: Number, default: 0 },
  costPrice:      { type: Number, default: null },

  status:        { type: String, required: true, default: 'unpaid' },
  note:          { type: String, default: '' },
  showPaymentInfo: { type: Boolean, default: false },
  issuedAt:      { type: Date, default: Date.now },
  dueDate:       { type: Date, default: null },
  createdAt:     { type: Date, default: Date.now },
}, { collection: 'financialdocuments' });

// dev: hot-reload เก็บ model เดิมไว้ใน mongoose.models ทำให้ schema ใหม่ (enum/ฟิลด์) ไม่ถูกใช้ — ลบทิ้งก่อนสร้างใหม่
if (models.FinancialDocument) {
  delete models.FinancialDocument;
}
export const FinancialDocument = models.FinancialDocument || model('FinancialDocument', financialDocSchema);
