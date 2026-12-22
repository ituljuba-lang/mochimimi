export type Brand = {
  id: string;
  name: string;
  category: string;
  accent: string;
  description: string;
};

export type Outlet = {
  id: string;
  brandId: string;
  name: string;
  address: string;
  city: string;
  isOpen: boolean;
};

export const brands: Brand[] = [
  { id: "mixue", name: "MIXUE", category: "Ice cream & tea", accent: "#d92d36", description: "Ice cream, tea & refreshing drinks" },
  { id: "starbucks", name: "STARBUCKS", category: "Coffee", accent: "#176b50", description: "Coffee and handcrafted beverages" },
  { id: "chattime", name: "CHATTIME", category: "Tea & drinks", accent: "#7b4a2d", description: "Pearl milk tea and drinks" },
  { id: "kopi-kenangan", name: "KOPI KENANGAN", category: "Coffee", accent: "#8b352b", description: "Indonesian coffee and beverages" },
  { id: "tomoro", name: "TOMORO", category: "Coffee", accent: "#d8a34a", description: "Coffee and espresso-based drinks" },
  { id: "janji-jiwa", name: "JANJI JIWA", category: "Coffee", accent: "#303a32", description: "Coffee, toast and light bites" },
  { id: "chagee", name: "CHAGEE", category: "Tea", accent: "#315744", description: "Premium tea beverages" },
  { id: "fore", name: "FORE", category: "Coffee", accent: "#41634b", description: "Modern Indonesian coffee" }
];

// Isi dengan daftar outlet asli yang kamu miliki.
// Array sengaja kosong agar aplikasi tidak menampilkan alamat atau cabang fiktif.
export const outlets: Outlet[] = [];
