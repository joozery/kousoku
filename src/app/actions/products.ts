'use server';

import { revalidatePath } from 'next/cache';
import connectDB from '@/lib/mongodb';
import { Product } from '@/models/Product';
import type { ProductType } from '@/models/Product';

type ProductInput = {
  productType?: ProductType;
  code?: string;
  unit?: string;
  supplier?: string;
  brand: string;
  model: string;
  size?: string;
  type: string;
  note: string;
  description?: string;
  warranty?: string;
  priceCash: number;
  priceCredit: number;
  priceInstallment: number;
  costPrice: number;
  oldPrice?: number;
  badge?: string;
  image?: string;
  images?: string[];
  category: string;
  stock: number;
  year: string;
  published?: boolean;
};

type Result = { ok: true } | { ok: false; error: string };

export async function createProduct(data: ProductInput): Promise<Result> {
  try {
    await connectDB();
    const pType = data.productType || 'general';
    const pSize = data.size ?? '';
    
    const exists = await Product.exists({
      productType: pType,
      brand: data.brand,
      model: data.model,
      size: pSize
    });
    
    const code = (data.code ?? '').trim();
    if (code && await Product.exists({ code })) {
      return { ok: false, error: `รหัสสินค้า ${code} มีอยู่ในระบบแล้ว` };
    }

    if (exists) {
      return { ok: false, error: `มีสินค้า ${data.brand} ${data.model} ${pSize} อยู่ในระบบแล้ว กรุณาไปแก้ไขสต๊อกแทน` };
    }

    await Product.create({ ...data, code, productType: pType, size: pSize });
    revalidatePath('/admin/products');
    return { ok: true };
  } catch (e) {
    console.error('[createProduct]', e);
    return { ok: false, error: String(e) };
  }
}

export async function updateProduct(id: string, data: ProductInput): Promise<Result> {
  try {
    await connectDB();
    const code = (data.code ?? '').trim();
    if (code && await Product.exists({ code, _id: { $ne: id } })) {
      return { ok: false, error: `รหัสสินค้า ${code} มีอยู่ในระบบแล้ว` };
    }
    await Product.findByIdAndUpdate(id, { ...data, code, size: data.size ?? '' });
    revalidatePath('/admin/products');
    return { ok: true };
  } catch (e) {
    console.error('[updateProduct]', e);
    return { ok: false, error: String(e) };
  }
}

export async function deleteProduct(id: string): Promise<Result> {
  try {
    await connectDB();
    await Product.findByIdAndDelete(id);
    revalidatePath('/admin/products');
    return { ok: true };
  } catch (e) {
    console.error('[deleteProduct]', e);
    return { ok: false, error: String(e) };
  }
}
