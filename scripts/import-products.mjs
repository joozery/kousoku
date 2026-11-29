// นำเข้ารายการสินค้าจาก Excel (exam/dox/รายการสินค้าทั้งหมด.xlsx)
//   node scripts/import-products.mjs            นำเข้า/อัปเดต (รันซ้ำได้ ใช้ CODE เป็นคีย์)
//   node scripts/import-products.mjs --dry      แสดงสรุปโดยไม่เขียน DB
//   node scripts/import-products.mjs --remove   ลบเฉพาะสินค้าที่นำเข้าจากสคริปต์นี้
// หมายเหตุ: CUSTOMER → brand, ซัพพลายเออร์รวมชื่อที่พิมพ์ต่างกัน, ราคาขาย → ทั้ง 3 ราคา,
// สต๊อก 0, published=false (ไม่โชว์หน้าร้าน)
import mongoose from 'mongoose';
import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const XLSX = require('xlsx');

const TAG = 'products-xlsx';
const FILE = 'exam/dox/รายการสินค้าทั้งหมด.xlsx';
const env = fs.readFileSync('.env.local', 'utf8').match(/^MONGODB_URI=(.*)$/m)[1].replace(/^["']|["']$/g, '');
const args = new Set(process.argv.slice(2));

await mongoose.connect(env);
const db = mongoose.connection.db;
const products = db.collection('products');

if (args.has('--remove')) {
  const r = await products.deleteMany({ __import: TAG });
  console.log('removed', r.deletedCount);
  process.exit(0);
}

const wb = XLSX.readFile(FILE);
const raw = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, defval: '' }).slice(1);
const clean = (v) => String(v ?? '').replace(/\s+/g, ' ').trim();
const num = (v) => (typeof v === 'number' && isFinite(v) ? v : 0);
const unitOf = (v) => clean(v).replace(/\.$/, '').toUpperCase();
const supKey = (v) => clean(v).toLowerCase().replace(/[^a-z0-9฀-๿]/g, '');

// ซัพพลายเออร์: เลือกชื่อที่พบบ่อยที่สุดของแต่ละกลุ่ม
const supCount = new Map();
for (const r of raw) {
  const s = clean(r[4]); if (!s) continue;
  const k = supKey(s); const m = supCount.get(k) ?? new Map();
  m.set(s, (m.get(s) ?? 0) + 1); supCount.set(k, m);
}
const supName = new Map([...supCount].map(([k, m]) => [k, [...m].sort((a, b) => b[1] - a[1])[0][0]]));

const items = raw.filter((r) => clean(r[1])).map((r) => {
  const sell = num(r[5]), cost = num(r[6]);
  return {
    code: clean(r[1]).toUpperCase(),
    brand: clean(r[2]),
    model: clean(r[3]),
    supplier: supName.get(supKey(r[4])) ?? '',
    unit: unitOf(r[9]),
    priceCash: sell, priceCredit: sell, priceInstallment: sell, costPrice: cost,
  };
});

const review = items.filter((p) => !p.costPrice || !p.priceCash || p.priceCash < p.costPrice).length;
console.log(`items ${items.length}, suppliers ${supName.size}, customers ${new Set(items.map((p) => p.brand)).size}, needs review ${review}`);
if (args.has('--dry')) process.exit(0);

let added = 0, updated = 0;
for (const p of items) {
  const ex = await products.findOne({ code: p.code });
  if (ex) {
    // อัปเดตเฉพาะที่นำเข้ามา ไม่ทับสต๊อก/รูป/การเผยแพร่ที่แก้ภายหลัง
    if (ex.__import === TAG) { await products.updateOne({ _id: ex._id }, { $set: p }); updated++; }
    continue;
  }
  await products.insertOne({
    ...p, productType: 'general', category: 'general', size: '', type: '', note: '', description: '', warranty: '',
    image: '/yang.png', images: [], stock: 0, year: '26', published: false, createdAt: new Date(), __import: TAG,
  });
  added++;
}

const suppliers = db.collection('suppliers');
let supAdded = 0;
for (const name of supName.values()) {
  const rx = new RegExp(`^${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i');
  if (!(await suppliers.findOne({ name: rx }))) {
    await suppliers.insertOne({ name, address: '', contact: '', phone: '', email: '', taxId: '', createdAt: new Date() });
    supAdded++;
  }
}
console.log(`products +${added} ~${updated}, suppliers +${supAdded}`);
process.exit(0);
