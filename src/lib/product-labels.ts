// ข้อความหน้าสินค้า (แค็ตตาล็อก + รายละเอียด) แยกตามภาษา
export const PRODUCT_LABELS = {
  th: {
    catalogEyebrow: 'PRODUCT CATALOG', catalogTitle: 'แค็ตตาล็อกสินค้า', searchPlaceholder: 'ค้นหาชื่อสินค้า รหัส ขนาด…',
    results: 'พบ {n} รายการ', empty: 'ไม่พบสินค้าที่ค้นหา', viewDetail: 'ดูรายละเอียด',
    home: 'หน้าแรก', products: 'สินค้า', notFound: 'ไม่พบสินค้า',
    code: 'รหัสสินค้า', brand: 'ยี่ห้อ', size: 'ขนาด / สเปก', type: 'ประเภท', unit: 'หน่วย', warranty: 'การรับประกัน', category: 'หมวดหมู่', stock: 'สถานะ',
    inStock: 'มีสินค้า', outOfStock: 'สอบถามสต็อก',
    quote: 'ขอใบเสนอราคา', call: 'โทรสอบถาม', back: 'กลับไปแค็ตตาล็อก',
    details: 'รายละเอียดสินค้า', specs: 'ข้อมูลจำเพาะ', noDesc: 'ติดต่อทีมงานเพื่อขอข้อมูลและเอกสารทางเทคนิคเพิ่มเติม', related: 'สินค้าที่เกี่ยวข้อง',
    noImage: 'ไม่มีรูปภาพ', note: 'หมายเหตุ', needHelp: 'ต้องการข้อมูลเพิ่มเติมหรือราคา?', needHelpSub: 'ทีมงานพร้อมให้คำปรึกษาและเสนอราคาภายในวันทำการ',
  },
  en: {
    catalogEyebrow: 'PRODUCT CATALOG', catalogTitle: 'Product Catalog', searchPlaceholder: 'Search name, code, size…',
    results: '{n} item(s) found', empty: 'No products found', viewDetail: 'View details',
    home: 'Home', products: 'Products', notFound: 'Product not found',
    code: 'Product code', brand: 'Brand', size: 'Size / Spec', type: 'Type', unit: 'Unit', warranty: 'Warranty', category: 'Category', stock: 'Availability',
    inStock: 'In stock', outOfStock: 'Ask for stock',
    quote: 'Request a quote', call: 'Call us', back: 'Back to catalog',
    details: 'Description', specs: 'Specifications', noDesc: 'Contact our team for more information and technical documents.', related: 'Related products',
    noImage: 'No image', note: 'Note', needHelp: 'Need more details or a price?', needHelpSub: 'Our team will respond with advice and a quotation within business hours.',
  },
  ja: {
    catalogEyebrow: 'PRODUCT CATALOG', catalogTitle: '製品カタログ', searchPlaceholder: '製品名・コード・サイズで検索…',
    results: '{n} 件', empty: '該当する製品がありません', viewDetail: '詳細を見る',
    home: 'ホーム', products: '製品', notFound: '製品が見つかりません',
    code: '製品コード', brand: 'ブランド', size: 'サイズ / 仕様', type: 'タイプ', unit: '単位', warranty: '保証', category: 'カテゴリ', stock: '在庫',
    inStock: '在庫あり', outOfStock: '在庫確認',
    quote: '見積依頼', call: 'お電話', back: 'カタログへ戻る',
    details: '製品説明', specs: '仕様', noDesc: '詳細や技術資料はお問い合わせください。', related: '関連製品',
    noImage: '画像なし', note: '備考', needHelp: '詳細や価格をご希望ですか？', needHelpSub: '営業時間内に担当者がご案内・お見積りいたします。',
  },
};

export type ProductLabels = Record<keyof (typeof PRODUCT_LABELS)['th'], string>;
export function productLabels(locale: string): ProductLabels {
  return (PRODUCT_LABELS as Record<string, ProductLabels>)[locale] ?? PRODUCT_LABELS.th;
}
