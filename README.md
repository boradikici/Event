# Aralık 2026 Etkinlik Takvimi (Supabase olmadan)

Bu proje Vercel API Functions ve Vercel Blob kullanır.

## Kurulum
1. Bu klasörün içeriğini GitHub repository'sine yükleyin.
2. Vercel'de repo import edip deploy edin.
3. Vercel proje panelinde Storage > Blob üzerinden bir Blob store oluşturup projeye bağlayın.
4. Blob bağlantısı `BLOB_READ_WRITE_TOKEN` env var'ını otomatik eklemelidir. Eklenmediyse Blob store bağlantısını yeniden kontrol edin.
5. Deploy'u yeniden çalıştırın.

Takvim herkese açık ve linki bilen herkes görsel ekleyebilir, değiştirebilir ve kaldırabilir. Kimlik doğrulama yoktur. Bu nedenle özel görseller/kişisel veri için kullanılmamalıdır.
