// Konfigurasi utama website Nasi Bento.
// Ubah nilai di sini untuk mengganti nomor WhatsApp, kontak, jam buka, dll.

export const site = {
  name: 'Nasi Bento',
  tagline: 'Authentic Japanese Delights',
  // Format internasional tanpa "+" dan tanpa spasi/angka 0 di depan.
  whatsapp: '6281298568331',
  whatsappLabel: '+62 812-9856-8331',
  address: 'Jl. Margonda No.8, Pondok Cina, Kecamatan Beji, Kota Depok, Jawa Barat 16424',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1358.5626271312615!2d106.83238098178197!3d-6.357026996526655!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69ec3c53dfed75%3A0xad5f6ba586fc5d5e!2sUniversitas%20BSI%20Kampus%20Margonda!5e0!3m2!1sid!2sid!4v1796569640119!5m2!1sid!2sid',
};

export const pillars = ['Praktis', 'Lezat', 'Higienis', 'Terjangkau'];

export function waLink(message) {
  const text = encodeURIComponent(message);
  return `https://wa.me/${site.whatsapp}?text=${text}`;
}

export const waDefault = waLink(
  'Halo Nasi Bento! Saya mau pesan Bento Ayam Katsu (Rp 12.000). Boleh minta info pengiriman?'
);
