# Register Component

Bu component, kullanıcıların e-ticaret platformuna kayıt olmasını sağlayan modern ve kullanıcı dostu bir form sunar.

## Özellikler

### Form Validasyonu
- **Ad/Soyad**: 2-50 karakter arası, zorunlu
- **E-posta**: Geçerli e-posta formatı, zorunlu
- **Telefon**: 10-11 haneli numara, zorunlu
- **Şifre**: En az 6 karakter, büyük/küçük harf, rakam ve özel karakter içermeli
- **Şifre Tekrarı**: Şifre ile eşleşmeli
- **Şartlar**: Kullanım şartları kabul edilmeli

### UI/UX Özellikleri
- Modern gradient tasarım
- Responsive layout (mobil uyumlu)
- Real-time form validasyonu
- Loading states ve spinner
- Toastr bildirimleri
- Şifre görünürlük toggle
- Hover ve focus efektleri

### Teknik Özellikler
- Angular Reactive Forms
- Angular Material components
- NgxSpinner entegrasyonu
- Toastr entegrasyonu
- BaseComponent inheritance
- Custom validators

## Kullanım

```typescript
// Routing
{ path: "register", loadChildren: () => import("./ui/components/register/register.module").then(module => module.RegisterModule) }

// Component selector
<app-register></app-register>
```

## Form Alanları

| Alan | Tip | Validasyon | Açıklama |
|------|-----|------------|----------|
| firstName | string | required, minLength(2), maxLength(50) | Kullanıcının adı |
| lastName | string | required, minLength(2), maxLength(50) | Kullanıcının soyadı |
| email | string | required, email | E-posta adresi |
| phoneNumber | string | required, pattern(/^[0-9]{10,11}$/) | Telefon numarası |
| password | string | required, minLength(6), pattern | Güçlü şifre |
| confirmPassword | string | required, custom validator | Şifre tekrarı |
| termsAccepted | boolean | requiredTrue | Şartlar kabulü |

## Şifre Gereksinimleri

Şifre aşağıdaki kriterleri karşılamalıdır:
- En az 6 karakter
- En az 1 büyük harf (A-Z)
- En az 1 küçük harf (a-z)
- En az 1 rakam (0-9)
- En az 1 özel karakter (@$!%*?&)

## Responsive Tasarım

- **Desktop**: Yan yana form alanları
- **Tablet**: Tek sütun layout
- **Mobile**: Optimize edilmiş spacing ve boyutlar

## Animasyonlar

- Form yükleme animasyonu (slideUp)
- Hover efektleri
- Focus transitions
- Button hover states

## Hata Mesajları

Tüm validasyon hataları Türkçe olarak gösterilir ve kullanıcı dostu mesajlar içerir.

## Gelecek Geliştirmeler

- [ ] Captcha entegrasyonu
- [ ] Sosyal medya ile kayıt
- [ ] E-posta doğrulama
- [ ] SMS doğrulama
- [ ] Password strength indicator
- [ ] Terms modal popup
