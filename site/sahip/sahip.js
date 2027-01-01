// Civora · Sahip paneli (D-550). Oyundan ayrı, yalın bir yönetim sayfası: oyunun sunucusuna yalnız api.owner_* işlevleriyle konuşur.
// Kapı sunucudadır (giriş + 'admin' yetkisi + onaylı cihaz); bu sayfa yalnız ekranı çizer. Sunucudan gelen hiçbir metin HTML olarak
// yazılmaz (hep textContent). Şifre saklanmaz; oturum yalnız bu sekmede durur, cihaz anahtarı bu tarayıcıda.
(() => {
  "use strict";
  if (window.top !== window.self) { document.documentElement.hidden = true; return; }   // başka bir sitenin içinde açılmaz

  const OTURUM = "civora.sahip.oturum", CIHAZ = "civora.sahip.cihaz", VARSAYILAN_GEREKCE = "Oyun sahibinin kararı";
  const kok = document.getElementById("kok");
  let ayar = null, oturum = null, ben = null, sekme = "ozet", katalog = null;

  // ---------- küçük yardımcılar ----------
  const h = (etiket, ozellik = {}, ...cocuk) => {
    const e = document.createElement(etiket);
    for (const [k, v] of Object.entries(ozellik ?? {})) {
      if (v == null || v === false) continue;
      if (k === "sinif") e.className = v;
      else if (k === "tikla") e.addEventListener("click", v);
      else if (k === "gonder") e.addEventListener("submit", v);
      else if (k in e && typeof v !== "string") e[k] = v;
      else e.setAttribute(k, v === true ? "" : String(v));
    }
    for (const c of cocuk.flat()) if (c != null && c !== false) e.append(c instanceof Node ? c : document.createTextNode(String(c)));
    return e;
  };
  const tarih = (x) => { try { return new Date(x).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); } catch { return String(x ?? ""); } };
  const kredi = (birim) => (Number(birim ?? 0) / 100).toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sayi = (n) => Number(n ?? 0).toLocaleString("tr-TR");
  const anahtarUret = () => { const b = new Uint8Array(32); crypto.getRandomValues(b); return btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""); };
  const islemAnahtari = () => (crypto.randomUUID ? crypto.randomUUID() : anahtarUret());
  let bildirimSayaci = 0;
  function bildir(metin, kotu = false) {
    const b = document.getElementById("bildirim");
    b.textContent = metin; b.className = kotu ? "kotu" : ""; b.hidden = false;
    clearTimeout(bildirimSayaci); bildirimSayaci = setTimeout(() => { b.hidden = true; }, kotu ? 6000 : 3500);
  }

  // ---------- sözlükler ----------
  const HATA = {
    NOT_AUTHENTICATED: "Oturumun kapanmış. Yeniden giriş yap.", OWNER_REAUTH: "Güvenlik için şifreni yeniden yaz (panel 12 saatte bir şifre ister).", OWNER_ONLY: "Bu hesapta sahip yetkisi yok.", OWNER_DEVICE: "Bu cihaz onaylı değil.",
    OWNER_DEVICE_KEY: "Bu tarayıcıda cihaz anahtarı oluşturulamadı.", OWNER_GUEST: "Misafir hesabıyla panele girilmez. Oyunda hesabına e-posta ve şifre ekle.",
    OWNER_REASON_LONG: "Gerekçe en çok 500 harf olabilir.", REASON_REQUIRED: "Gerekçe en az 10 harf olmalı.", OWNER_LEVEL: "Seviye 1 ile en yüksek seviye arasında olmalı.",
    OWNER_AMOUNT: "Miktar geçersiz ya da çok büyük.", OWNER_ASSET: "Eşya bulunamadı.", OWNER_STAFF: "Bu hesabın yetkisi var. Önce yetkisini al, sonra sil.",
    OWNER_CODE: "Numara sekiz haneli olmalı (ör. A1B2-C3D4).", OWNER_DEVICE_NONE: "Bu numarayla bekleyen ya da açık bir cihaz yok.",
    OWNER_DEVICE_THIS: "İçinde bulunduğun cihazı kapatamazsın.", CHARACTER_NOT_FOUND: "Oyuncu bulunamadı.", QUERY_TOO_SHORT: "En az 2 harf yaz.",
    MOD_SELF: "Kendi hesabında bu işlem yapılmaz.", CONFIRM_MISMATCH: "Yazdığın ad oyuncunun adıyla aynı değil.", SANCTION_KIND: "Yaptırım türü geçersiz.",
    SANCTION_DURATION: "Süre geçersiz.", SANCTION_STATE: "Bu yaptırım yürürlükte değil.", SANCTION_NOT_FOUND: "Yaptırım bulunamadı.",
    ROLE_INVALID: "Bu yetki panelden verilmez.", ROLE_NOT_FOUND: "Bu hesapta bu yetki yok.", ACTION_INVALID: "Bu türün adı kaldırılamaz.",
    SUBJECT_NOT_FOUND: "Kayıt bulunamadı.", POST_NOT_FOUND: "Paylaşım bulunamadı.", STORE_PRODUCT: "Ürün bulunamadı.", NOT_FOUND: "Oyuncu bulunamadı.",
    IDEMPOTENCY_KEY_REUSED: "Bu işlem az önce gönderildi.", AMOUNT_OUT_OF_RANGE: "Miktar geçersiz.", USER_NOT_FOUND: "Hesap bulunamadı.",
    AG: "Sunucuya ulaşılamadı. İnternet bağlantını denetle; işlem yapılmış olabilir, aynı düğmeye yeniden basarsan iki kez yapılmaz.",
    invalid_credentials: "E-posta ya da şifre yanlış.", email_not_confirmed: "E-posta adresin doğrulanmamış. Oyundan gelen doğrulama e-postasını aç.",
    over_request_rate_limit: "Çok fazla deneme oldu. Birkaç dakika bekle.", over_email_send_rate_limit: "Çok fazla deneme oldu. Birkaç dakika bekle.",
  };
  const hataMetni = (e) => HATA[e?.kod] ?? (e?.ipucu || `İşlem yapılamadı (${e?.kod ?? "bilinmeyen hata"}).`);
  const YAPTIRIM = { warning: "Uyarı", mute: "Susturma", suspension: "Yasak" };
  const YAPTIRIM_DURUM = { active: "yürürlükte", lifted: "kaldırıldı", expired: "süresi doldu", pending_approval: "onay bekliyor", rejected: "reddedildi" };
  const YETKI = { admin: "Sahip (yönetici)", moderator: "Moderatör", support: "Destek", economy: "Ekonomi", release: "Yayın" };
  const TUR = { character: "Oyuncu", party: "Parti", unit: "Birlik", band: "Müzik grubu", newspaper: "Gazete", group: "Sohbet grubu", venue: "Mekân",
    club: "Futbol kulübü", football_team: "Mahalle takımı", pet: "Evcil hayvan" };
  const MAL = { tahil: "Tahıl", cevher: "Cevher", lif: "Lif", erzak: "Erzak", metal: "İşlenmiş metal", kumas: "Kumaş", muhimmat: "Mühimmat", techizat: "Teçhizat (silah)",
    bakim_kiti: "Bakım kiti", lojistik: "Lojistik paketi", sahne: "Sahne malzemesi", enstruman: "Enstrüman", mobilya: "Mobilya", kamera: "Kamera", isik: "Işık",
    mikrofon: "Mikrofon", bisiklet: "Bisiklet", motosiklet: "Motosiklet", otomobil: "Otomobil", tekne: "Tekne", insaat: "İnşaat malzemesi" };
  const malAdi = (kod) => { const [urun, kalite] = String(kod).split("@"); return `${MAL[urun] ?? urun}${kalite ? ` · kalite ${kalite}` : ""}`; };
  const URUN_TURU = { anthem: "Marş", background: "Arka plan", celebration: "Kutlama", character: "Karakter", color: "Renk", crest: "Arma", decor: "Süs", emblem: "Amblem",
    frame: "Çerçeve", furniture: "Ev eşyası", glasses: "Gözlük", hat: "Şapka", hitfx: "Vuruş izi", kit: "Forma", lights: "Işık", pack: "Paket", pattern: "Desen",
    stage: "Sahne", sticker: "Çıkartma", tifo: "Koreografi", uniform: "Üniforma", weapon: "Silah görünümü" };
  const KAYIT = { "moderation.sanction": "Yaptırım verildi", "moderation.sanction_lift": "Yaptırım kaldırıldı", "moderation.name_reset": "Ad kaldırıldı",
    "moderation.hide": "İçerik gizlendi", "moderation.hide_post": "Paylaşım gizlendi", "moderation.hide_comment": "Yorum gizlendi", "moderation.hide_article": "Makale gizlendi",
    "moderation.hide_photo": "Kare gizlendi", "moderation.hide_video": "Video gizlendi", "moderation.hide_announcement": "Duyuru gizlendi",
    "moderation.hide_chamber_post": "Oda duyurusu gizlendi", "moderation.petition_hide": "İmza kampanyası gizlendi", "moderation.unhide": "İçerik geri açıldı",
    "moderation.dismiss": "Rapor reddedildi", "moderation.sanction_approve": "Yasak onaylandı", "moderation.sanction_reject": "Yasak onaylanmadı",
    "moderation.sanction_review": "Karar incelendi", "moderation.appeal": "İtiraz geldi", "moderation.appeal_lifted": "İtiraz kabul edildi",
    "moderation.appeal_upheld": "İtiraz reddedildi", "moderation.trust_review": "Para ağı bulgusu incelendi", "moderation.mute": "Susturuldu",
    "staff.creator_give": "Yayıncı kodu verildi", "staff.creator_close": "Yayıncı kodu kapandı", "staff.creator_open": "Yayıncı kodu açıldı", "owner.level": "Seviye verildi",
    "owner.credit": "Kredi verildi", "owner.item": "Eşya verildi", "store.grant": "Mağaza ürünü verildi", "owner.account_delete": "Hesap silindi",
    "staff.grant": "Yetki verildi", "staff.revoke": "Yetki alındı", "owner.setup": "Panel kuruldu", "owner.device_approve": "Cihaz onaylandı",
    "owner.device_revoke": "Cihaz kapatıldı", "guest.purge": "Misafir hesaplar temizlendi" };

  // ---------- sunucu ----------
  class Hata extends Error { constructor(kod, ipucu = "", durum = 0) { super(kod); this.kod = kod; this.ipucu = ipucu; this.durum = durum; } }
  const depo = (ad) => { try { return window[ad]; } catch { return null; } };
  const oku = (alan, k) => { try { return depo(alan)?.getItem(k) ?? null; } catch { return null; } };
  const yaz = (alan, k, v) => { try { v == null ? depo(alan)?.removeItem(k) : depo(alan)?.setItem(k, v); return true; } catch { return false; } };
  function cihazAnahtari() {
    let a = oku("localStorage", CIHAZ);
    if (!a || !/^[A-Za-z0-9_-]{32,128}$/.test(a)) { a = anahtarUret(); if (!yaz("localStorage", CIHAZ, a)) return null; }
    return a;
  }
  const cihazAdi = () => { const u = navigator.userAgent || ""; return (/(iPhone|iPad|Android)/.exec(u)?.[1] ?? (/(Windows|Macintosh|Linux)/.exec(u)?.[1] ?? "Cihaz")) + " · " + (/(Edg|Chrome|Firefox|Safari)/.exec(u)?.[1] ?? "tarayıcı"); };
  function oturumKoy(o) {
    oturum = o ? { access_token: o.access_token, refresh_token: o.refresh_token, expires_at: Number(o.expires_at) || 0, email: o.user?.email ?? oturum?.email ?? null } : null;
    yaz("sessionStorage", OTURUM, oturum ? JSON.stringify(oturum) : null);
  }
  async function ham(yol, govde, jeton = null) {
    let r, metin;
    try {
      r = await fetch(ayar.supabaseUrl + yol, { method: "POST", cache: "no-store", referrerPolicy: "no-referrer",
        headers: { apikey: ayar.anahtar, "content-type": "application/json", "content-profile": "api", "accept-profile": "api", "x-supabase-api-version": "2024-01-01",
          ...(jeton ? { authorization: "Bearer " + jeton } : String(ayar.anahtar).startsWith("eyJ") ? { authorization: "Bearer " + ayar.anahtar } : {}) },
        body: JSON.stringify(govde ?? {}) });
      metin = await r.text();
    } catch { throw new Hata("AG"); }
    let veri = null; try { veri = metin ? JSON.parse(metin) : null; } catch { veri = null; }
    return { ok: r.ok, durum: r.status, veri };
  }
  let yenileme = null;
  async function jetonAl() {
    if (!oturum) throw new Hata("NOT_AUTHENTICATED");
    if (oturum.expires_at && oturum.expires_at * 1000 - Date.now() > 60_000) return oturum.access_token;
    yenileme ??= (async () => {
      const r = await ham("/auth/v1/token?grant_type=refresh_token", { refresh_token: oturum.refresh_token });
      if (!r.ok || !r.veri?.access_token) { oturumKoy(null); throw new Hata("NOT_AUTHENTICATED"); }
      oturumKoy(r.veri);
    })().finally(() => { yenileme = null; });
    await yenileme;
    return oturum.access_token;
  }
  async function cagir(islev, govde = {}, { tekrar = true } = {}) {
    const jeton = await jetonAl();
    const r = await ham("/rest/v1/rpc/" + islev, govde, jeton);
    if (r.ok) return r.veri;
    if (r.durum === 401 && tekrar && oturum) { oturum.expires_at = 0; return cagir(islev, govde, { tekrar: false }); }
    const v = r.veri ?? {};
    throw new Hata(typeof v.message === "string" && /^[A-Z0-9_]+$/.test(v.message) ? v.message : "SUNUCU_" + r.durum, typeof v.hint === "string" ? v.hint : "", r.durum);
  }
  const sahip = (islev, govde = {}) => cagir(islev, { p_device: cihazAnahtari(), ...govde });

  // ---------- ekranlar ----------
  function goster(...parcalar) { kok.replaceChildren(...parcalar.flat().filter(Boolean)); window.scrollTo(0, 0); }

  function girisEkrani(hata = null) {
    const eposta = h("input", { type: "email", name: "eposta", autocomplete: "username", required: true, inputmode: "email" });
    const sifre = h("input", { type: "password", name: "sifre", autocomplete: "current-password", required: true });
    const dugme = h("button", { sinif: "ana", type: "submit" }, "Giriş yap");
    const uyari = h("p", { sinif: "hata", hidden: !hata }, hata ?? "");
    goster(h("section", { sinif: "kutu orta" },
      h("h1", {}, "Civora · Sahip paneli"),
      h("p", { sinif: "soluk" }, "Bu sayfa yalnız oyunun sahibi içindir. Oyundaki e-posta adresin ve şifrenle gir."),
      uyari,
      h("form", { gonder: async (e) => {
        e.preventDefault(); dugme.disabled = true; uyari.hidden = true;
        try {
          const r = await ham("/auth/v1/token?grant_type=password", { email: eposta.value.trim(), password: sifre.value });
          sifre.value = "";
          if (!r.ok || !r.veri?.access_token) throw new Hata(r.veri?.error_code ?? r.veri?.error ?? "SUNUCU_" + r.durum, r.veri?.msg ?? r.veri?.error_description ?? "");
          oturumKoy(r.veri);
          await ac();
        } catch (x) { uyari.textContent = hataMetni(x); uyari.hidden = false; dugme.disabled = false; }
      } },
        h("label", {}, "E-posta", eposta), h("label", {}, "Şifre", sifre), dugme),
      h("p", { sinif: "soluk kucuk" }, "Şifren hiçbir yere kaydedilmez. Sekmeyi kapatınca oturum kapanır.")));
    eposta.focus();
  }

  function numaraEkrani() {
    const durum = ben.device_state, cik = h("button", { sinif: "sade", tikla: cikis }, "Çıkış yap");
    const yeniden = h("button", { sinif: "ana", tikla: async (e) => { e.currentTarget.disabled = true; await ac(); } }, "Yeniden dene");
    let baslik, yazi;
    if (!ben.owner) { baslik = "Bu hesap henüz yetkili değil"; yazi = "Aşağıdaki iki numarayı Claude'a yaz. O yetkiyi açınca “Yeniden dene”ye bas."; }
    else if (durum === "pending") { baslik = "Bu cihaz henüz onaylı değil"; yazi = "Onaylı cihazında paneli aç, “Cihazlar”a gir ve aşağıdaki cihaz numarasını onayla. Onaylı cihazın yoksa iki numarayı Claude'a yaz."; }
    else if (durum === "revoked") { baslik = "Bu cihaz kapatılmış"; yazi = "Bu cihazdan panele girilemez. Yanlışlıkla kapattıysan iki numarayı Claude'a yaz."; }
    else { baslik = "Bekleyen cihaz sınırı doldu"; yazi = "Bu hesapta onay bekleyen üç cihaz var. Onaylı cihazından “Cihazlar”a girip birini onayla ya da bir hafta bekle."; }
    goster(h("section", { sinif: "kutu orta" },
      h("h1", {}, baslik), h("p", {}, yazi),
      h("h3", {}, "Hesap numarası"), h("p", {}, h("span", { sinif: "numara" }, ben.account)),
      h("h3", {}, "Cihaz numarası"), h("p", {}, h("span", { sinif: "numara" }, ben.device)),
      h("p", { sinif: "soluk kucuk" }, "Bu numaralar gizli değildir; şifreni kimseyle paylaşma."),
      h("div", { sinif: "satir" }, yeniden, cik)));
  }

  const SEKMELER = [["ozet", "Özet"], ["oyuncu", "Oyuncular"], ["ad", "Adlar"], ["kayit", "Kayıtlar"], ["cihaz", "Cihazlar"]];
  function ustBant() {
    return h("header", { sinif: "ust" },
      h("h1", {}, "Civora · Sahip paneli"),
      h("nav", { sinif: "sekmeler", role: "tablist" }, SEKMELER.map(([k, ad]) => h("button", { role: "tab", "aria-selected": String(sekme === k), tikla: () => sekmeAc(k) }, ad)),
        h("button", { sinif: "sade", tikla: cikis }, "Çıkış")));
  }
  async function sekmeAc(k, ...ek) {
    sekme = k;
    const govde = h("section", { sinif: "kutu" }, h("p", { sinif: "soluk" }, "Yükleniyor…"));
    goster(ustBant(), govde);
    try { govde.replaceChildren(...[await ({ ozet: ozetEkrani, oyuncu: oyuncuEkrani, ad: adEkrani, kayit: kayitEkrani, cihaz: cihazEkrani })[k](...ek)].flat().filter(Boolean)); }
    catch (x) { if (await kapiHatasi(x)) return; govde.replaceChildren(h("p", { sinif: "hata" }, hataMetni(x)), h("button", { tikla: () => sekmeAc(k, ...ek) }, "Yeniden dene")); }
  }
  // Kapı hataları: oturum kapandıysa giriş ekranı, yetki ya da cihaz düştüyse numara ekranı
  async function kapiHatasi(x) {
    if (x?.kod === "NOT_AUTHENTICATED" || x?.kod === "OWNER_REAUTH") { oturumKoy(null); girisEkrani(HATA[x.kod]); return true; }
    if (x?.kod === "OWNER_ONLY" || x?.kod === "OWNER_DEVICE") { await ac(); return true; }
    return false;
  }

  async function ozetEkrani() {
    const o = await sahip("owner_overview");
    const kutu = (ad, n) => h("div", { sinif: "sayi" }, h("b", {}, sayi(n)), ad);
    return [h("h2", {}, "Özet"),
      h("div", { sinif: "izgara" }, kutu("oyuncu", o.characters), kutu("son 24 saatte yeni", o.new_24h), kutu("e-postalı hesap", o.accounts), kutu("misafir hesap", o.guests),
        kutu("yasaklı", o.suspended), kutu("susturulmuş", o.muted), kutu("açık rapor", o.open_reports)),
      h("h3", {}, "Yetkililer"),
      h("ul", { sinif: "liste" }, (o.staff ?? []).map((s) => h("li", { sinif: s.character_id ? "tikla" : "", tikla: s.character_id ? () => sekmeAc("oyuncu", s.character_id) : null },
        h("div", { sinif: "satir ara" }, h("b", {}, s.me ? "Sen" : s.name ?? "Karakteri olmayan hesap"), h("span", { sinif: "soluk kucuk" }, "hesap " + s.account)),
        h("div", { sinif: "satir" }, (s.roles ?? []).map((r) => h("span", { sinif: "etiket altin" }, YETKI[r] ?? r)))))),
      h("p", { sinif: "soluk kucuk" }, "Açık raporlar oyunun içinde, Hayatım → Moderasyon ekranından görülür.")];
  }

  // Oyuncular: arama ya da doğrudan kart
  async function oyuncuEkrani(kimlik = null) {
    if (kimlik) return oyuncuKarti(kimlik);
    const kutu = h("input", { type: "search", placeholder: "Oyuncunun adı (en az 2 harf)", enterkeyhint: "search" });
    const sonuc = h("div", {});
    const ara = async () => {
      sonuc.replaceChildren(h("p", { sinif: "soluk" }, "Aranıyor…"));
      try {
        const l = await sahip("owner_search", { p_query: kutu.value });
        sonuc.replaceChildren(l.length ? h("ul", { sinif: "liste" }, l.map((x) => h("li", { sinif: "tikla", tikla: () => sekmeAc("oyuncu", x.character_id) },
          h("div", { sinif: "satir ara" }, h("b", {}, x.name), h("span", { sinif: "soluk kucuk" }, `${x.country_id ?? ""} · seviye ${x.level}`)),
          h("div", { sinif: "satir" }, x.deleted && h("span", { sinif: "etiket" }, "silinmiş"),
            Number(x.active_sanctions) > 0 && h("span", { sinif: "etiket kirmizi" }, `${x.active_sanctions} yaptırım`), h("span", { sinif: "soluk kucuk" }, "kayıt " + tarih(x.created_at))))))
          : h("p", { sinif: "soluk" }, "Bu adla oyuncu bulunamadı."));
      } catch (x) { if (!(await kapiHatasi(x))) sonuc.replaceChildren(h("p", { sinif: "hata" }, hataMetni(x))); }
    };
    setTimeout(() => kutu.focus(), 0);
    return [h("h2", {}, "Oyuncular"), h("form", { sinif: "satir", gonder: (e) => { e.preventDefault(); ara(); } }, kutu, h("button", { sinif: "ana", type: "submit" }, "Ara")), sonuc];
  }

  async function oyuncuKarti(kimlik) {
    const p = await sahip("owner_player", { p_character: kimlik });
    katalog ??= await sahip("owner_catalog").catch(() => ({ assets: [], products: [] }));
    const yenile = () => sekmeAc("oyuncu", kimlik);
    const etkin = (p.sanctions ?? []).filter((s) => s.effective && s.kind !== "warning");
    const silindi = !!p.deleted;
    const is = (ad, sinif, ac) => h("button", { sinif, disabled: silindi, tikla: ac }, ad);
    const moderator = (p.roles ?? []).includes("moderator");
    return [
      h("div", { sinif: "satir geri" }, h("button", { sinif: "sade", tikla: () => sekmeAc("oyuncu") }, "← Aramaya dön")),
      h("div", { sinif: "kart-bas" },
        h("div", {}, h("h2", {}, p.name), h("p", { sinif: "soluk kucuk" }, `${p.country_id ?? ""} · ${p.region_id ?? ""} · kayıt ${tarih(p.created_at)} · hesap ${p.account}`)),
        h("div", { sinif: "satir" }, silindi && h("span", { sinif: "etiket" }, "silinmiş"), p.guest && h("span", { sinif: "etiket" }, "misafir"), p.self && h("span", { sinif: "etiket altin" }, "senin karakterin"),
          p.name_reset && h("span", { sinif: "etiket" }, "adı kaldırılmış"), (p.roles ?? []).map((r) => h("span", { sinif: "etiket altin" }, YETKI[r] ?? r)))),
      h("div", { sinif: "izgara" },
        h("div", { sinif: "sayi" }, h("b", {}, sayi(p.level)), "seviye"), h("div", { sinif: "sayi" }, h("b", {}, kredi(p.credits)), "kredi"),
        h("div", { sinif: "sayi" }, h("b", {}, sayi(p.reports_30d)), "rapor (30 gün)")),
      etkin.length ? h("div", {}, h("h3", {}, "Yürürlükteki yaptırımlar"), h("ul", { sinif: "liste" }, etkin.map((s) => h("li", {},
        h("div", { sinif: "satir ara" }, h("b", {}, `${YAPTIRIM[s.kind] ?? s.kind} · ${s.ends_at ? tarih(s.ends_at) + "'e dek" : "süresiz"}`),
          h("button", { tikla: () => islem({ baslik: "Yaptırımı kaldır", aciklama: `${p.name}: ${YAPTIRIM[s.kind] ?? s.kind}`, dugme: "Kaldır",
            gonder: (f) => sahip("owner_sanction_lift", { p_idempotency_key: f.anahtar, p_sanction: s.sanction_id, p_reason: f.gerekce }), sonra: yenile, tamam: "Yaptırım kaldırıldı." }) }, "Kaldır")),
        h("span", { sinif: "soluk kucuk govde-metin" }, s.reason ?? ""))))) : null,
      h("h3", {}, "Yaptırım"),
      h("div", { sinif: "dugmeler" },
        is("Uyar", "", () => islem({ baslik: "Uyarı gönder", aciklama: `${p.name} oyunda bir uyarı görür.`, dugme: "Uyar",
          gonder: (f) => sahip("owner_sanction", { p_idempotency_key: f.anahtar, p_character: kimlik, p_kind: "warning", p_duration: null, p_reason: f.gerekce }), sonra: yenile, tamam: "Uyarı gönderildi." })),
        is("Sustur", "", () => islem({ baslik: "Sustur", aciklama: `${p.name} seçtiğin süre boyunca sohbete ve paylaşıma yazamaz.`, dugme: "Sustur",
          alanlar: [{ ad: "sure", etiket: "Süre", secenek: [[1, "1 saat"], [24, "1 gün"], [72, "3 gün"], [168, "7 gün"]], deger: 24 }],
          gonder: (f) => sahip("owner_sanction", { p_idempotency_key: f.anahtar, p_character: kimlik, p_kind: "mute", p_duration: Number(f.sure), p_reason: f.gerekce }), sonra: yenile, tamam: "Oyuncu susturuldu." })),
        is("Yasakla", "tehlike", () => islem({ baslik: "Yasakla", aciklama: `${p.name} seçtiğin süre boyunca oyuna giremez.`, dugme: "Yasakla", tehlike: true,
          alanlar: [{ ad: "sure", etiket: "Süre", secenek: [[1, "1 gün"], [3, "3 gün"], [7, "7 gün"], [30, "30 gün"], ["", "Süresiz"]], deger: 7 }],
          gonder: (f) => sahip("owner_sanction", { p_idempotency_key: f.anahtar, p_character: kimlik, p_kind: "suspension", p_duration: f.sure === "" ? null : Number(f.sure), p_reason: f.gerekce }),
          sonra: yenile, tamam: "Oyuncu yasaklandı." }))),
      h("h3", {}, "Ad ve paylaşım"),
      h("div", { sinif: "dugmeler" },
        is("Adını kaldır", "", () => islem({ baslik: "Adı kaldır", aciklama: `“${p.name}” adı silinir, yerine “Oyuncu …” gibi nötr bir ad gelir. Oyuncuya bildirim gider.`, dugme: "Adı kaldır",
          gonder: (f) => sahip("owner_name_reset", { p_idempotency_key: f.anahtar, p_kind: "character", p_ref: kimlik, p_reason: f.gerekce }), sonra: yenile, tamam: "Ad kaldırıldı." })),
        h("button", { tikla: () => paylasimlar(p) }, "Paylaşımları")),
      h("h3", {}, "Vermek"),
      h("div", { sinif: "dugmeler" },
        is("Seviye ver", "", () => islem({ baslik: "Seviye ver", aciklama: `${p.name} şu an ${p.level}. seviye. Yazdığın seviyeye getirilir (1–${p.max_level}).`, dugme: "Seviyeyi ayarla",
          alanlar: [{ ad: "seviye", etiket: "Yeni seviye", tur: "number", en_az: 1, en_cok: p.max_level, deger: Math.min(p.max_level, Number(p.level) + 1) }],
          gonder: (f) => sahip("owner_level_set", { p_idempotency_key: f.anahtar, p_character: kimlik, p_level: Math.round(Number(f.seviye)), p_reason: f.gerekce }), sonra: yenile, tamam: "Seviye ayarlandı." })),
        is("Kredi ver", "", () => islem({ baslik: "Kredi ver", aciklama: `${p.name} şu an ${kredi(p.credits)} kredi. Bir seferde en çok 1.000.000 kredi.`, dugme: "Krediyi ver",
          alanlar: [{ ad: "tutar", etiket: "Kaç kredi", tur: "number", en_az: 1, en_cok: 1000000, adim: "0.01", deger: 100 }],
          gonder: (f) => sahip("owner_credit_give", { p_idempotency_key: f.anahtar, p_character: kimlik, p_amount: Math.round(Number(String(f.tutar).replace(",", ".")) * 100), p_reason: f.gerekce }), sonra: yenile, tamam: "Kredi verildi." })),
        is("Eşya ver", "", () => islem({ baslik: "Eşya ver", aciklama: `${p.name} için oyunun mallarından biri. Bir seferde en çok 10.000 adet.`, dugme: "Eşyayı ver",
          alanlar: [{ ad: "mal", etiket: "Eşya", secenek: (katalog.assets ?? []).map((a) => [a.code, malAdi(a.code)]) }, { ad: "adet", etiket: "Adet", tur: "number", en_az: 1, en_cok: 10000, deger: 10 }],
          gonder: (f) => sahip("owner_item_give", { p_idempotency_key: f.anahtar, p_character: kimlik, p_asset: f.mal, p_qty: Math.round(Number(f.adet)), p_reason: f.gerekce }), sonra: yenile, tamam: "Eşya verildi." })),
        is("Mağaza ürünü ver", "", () => islem({ baslik: "Mağaza ürünü ver", aciklama: `${p.name} için bir görünüm ürünü (çerçeve, şapka, karakter…). Zaten varsa bir şey değişmez.`, dugme: "Ürünü ver",
          alanlar: [{ ad: "urun", etiket: "Ürün", secenek: (katalog.products ?? []).map((u) => [u.id, `${URUN_TURU[u.kind] ?? u.kind} · ${u.name ?? u.id}`]) }],
          gonder: (f) => sahip("owner_store_give", { p_idempotency_key: f.anahtar, p_character: kimlik, p_product: f.urun, p_reason: f.gerekce }), sonra: yenile,
          tamam: (r) => (r?.granted === false ? "Bu ürün oyuncuda zaten var." : "Ürün verildi.") }))),
      (p.goods ?? []).length ? h("p", { sinif: "soluk kucuk" }, "Eşyaları: " + p.goods.map((g) => `${malAdi(g.asset)} × ${sayi(g.amount)}`).join(", ")) : null,
      h("h3", {}, "Yetki"),
      h("div", { sinif: "dugmeler" },
        is(moderator ? "Moderatörlüğü al" : "Moderatör yap", "", () => islem({ baslik: moderator ? "Moderatörlüğü al" : "Moderatör yap",
          aciklama: moderator ? `${p.name} oyundaki Moderasyon ekranını artık açamaz.` : `${p.name} oyunda Hayatım → Moderasyon ekranını açar: raporlara bakar, uyarır, susturur.`,
          dugme: moderator ? "Yetkiyi al" : "Moderatör yap",
          gonder: (f) => sahip("owner_staff_set", { p_idempotency_key: f.anahtar, p_character: kimlik, p_role: "moderator", p_on: !moderator, p_reason: f.gerekce }), sonra: yenile,
          tamam: moderator ? "Moderatörlük alındı." : "Moderatör yapıldı." }))),
      h("h3", {}, "Hesap"),
      h("div", { sinif: "dugmeler" },
        is("Hesabı sil", "tehlike", () => islem({ baslik: "Hesabı sil", tehlike: true, dugme: "Hesabı kalıcı olarak sil",
          aciklama: `${p.name} ve bütün kayıtları silinir. Bu işlem GERİ ALINAMAZ. Yalnız oyundan uzaklaştırmak istiyorsan “Yasakla” yeter.`,
          alanlar: [{ ad: "onay", etiket: `Onay için oyuncunun adını yaz: ${p.name}`, tur: "text" }],
          gonder: (f) => sahip("owner_account_delete", { p_idempotency_key: f.anahtar, p_character: kimlik, p_confirm: f.onay, p_reason: f.gerekce }), sonra: yenile,
          tamam: (r) => (r?.status === "deleted" ? "Hesap silindi." : "Oyuncu şu an bir işte; silme sıraya alındı.") }))),
      (p.sanctions ?? []).length ? h("div", {}, h("h3", {}, "Yaptırım geçmişi"), h("ul", { sinif: "liste" }, p.sanctions.map((s) => h("li", {},
        h("div", { sinif: "satir ara" }, h("b", {}, YAPTIRIM[s.kind] ?? s.kind), h("span", { sinif: "soluk kucuk" }, `${tarih(s.created_at)} · ${YAPTIRIM_DURUM[s.status] ?? s.status}`)),
        h("span", { sinif: "soluk kucuk govde-metin" }, s.reason ?? ""))))) : null,
    ];
  }

  async function paylasimlar(p) {
    const d = h("dialog", {}), govde = h("div", {}, h("p", { sinif: "soluk" }, "Yükleniyor…"));
    d.append(h("h2", {}, `${p.name} · paylaşımları`), govde, h("div", { sinif: "satir" }, h("button", { tikla: () => d.close() }, "Kapat")));
    d.addEventListener("close", () => d.remove());
    document.body.append(d); d.showModal();
    const ciz = async () => {
      try {
        const l = await sahip("owner_posts", { p_character: p.character_id, p_limit: 50 });
        govde.replaceChildren(l.length ? h("ul", { sinif: "liste" }, l.map((x) => h("li", {},
          h("span", { sinif: "govde-metin" }, x.body ?? ""),
          h("div", { sinif: "satir ara" }, h("span", { sinif: "soluk kucuk" }, `${tarih(x.created_at)}${x.reply ? " · yanıt" : ""}${x.hidden ? " · gizli" : ""}`),
            h("button", { sinif: x.hidden ? "" : "tehlike", tikla: () => islem({ baslik: x.hidden ? "Paylaşımı geri aç" : "Paylaşımı gizle", dugme: x.hidden ? "Geri aç" : "Gizle", tehlike: !x.hidden,
              aciklama: String(x.body ?? "").slice(0, 200),
              gonder: (f) => sahip("owner_post_hide", { p_idempotency_key: f.anahtar, p_post: x.post_id, p_on: !x.hidden, p_reason: f.gerekce }), sonra: ciz,
              tamam: x.hidden ? "Paylaşım geri açıldı." : "Paylaşım gizlendi." }) }, x.hidden ? "Geri aç" : "Gizle")))))
          : h("p", { sinif: "soluk" }, "Bu oyuncunun paylaşımı yok."));
      } catch (x) { govde.replaceChildren(h("p", { sinif: "hata" }, hataMetni(x))); }
    };
    ciz();
  }

  async function adEkrani() {
    const kutu = h("input", { type: "search", placeholder: "Ad (oyuncu, parti, birlik, grup, gazete…)", enterkeyhint: "search" });
    const sonuc = h("div", {});
    const ara = async () => {
      sonuc.replaceChildren(h("p", { sinif: "soluk" }, "Aranıyor…"));
      try {
        const l = await sahip("owner_names", { p_query: kutu.value });
        sonuc.replaceChildren(l.length ? h("ul", { sinif: "liste" }, l.map((x) => h("li", {},
          h("div", { sinif: "satir ara" }, h("div", {}, h("span", { sinif: "etiket" }, TUR[x.kind] ?? x.kind), " ", h("b", {}, x.name)),
            h("button", { tikla: () => islem({ baslik: "Adı kaldır", dugme: "Adı kaldır", aciklama: `${TUR[x.kind] ?? x.kind}: “${x.name}”. Ad silinir, yerine nötr bir ad gelir; sahibine bildirim gider.`,
              gonder: (f) => sahip("owner_name_reset", { p_idempotency_key: f.anahtar, p_kind: x.kind, p_ref: x.ref, p_reason: f.gerekce }), sonra: ara, tamam: "Ad kaldırıldı." }) }, "Adı kaldır")))))
          : h("p", { sinif: "soluk" }, "Bu adla kayıt bulunamadı."));
      } catch (x) { if (!(await kapiHatasi(x))) sonuc.replaceChildren(h("p", { sinif: "hata" }, hataMetni(x))); }
    };
    setTimeout(() => kutu.focus(), 0);
    return [h("h2", {}, "Adlar"), h("p", { sinif: "soluk" }, "Uygunsuz bir adı ara ve kaldır: oyuncu, parti, birlik, müzik grubu, gazete, sohbet grubu, mekân, kulüp, mahalle takımı, evcil hayvan."),
      h("form", { sinif: "satir", gonder: (e) => { e.preventDefault(); ara(); } }, kutu, h("button", { sinif: "ana", type: "submit" }, "Ara")), sonuc];
  }

  async function kayitEkrani() {
    const liste = h("ul", { sinif: "liste" }), dahasi = h("button", { tikla: () => yukle() }, "Daha eskiler");
    let son = null;
    const satir = (e) => {
      const d = e.data ?? {}, ek = [];
      if (d.kind) ek.push(`${YAPTIRIM[d.kind] ?? d.kind}${d.hours ? ` ${d.hours} saat` : d.days ? ` ${d.days} gün` : d.kind === "suspension" ? " süresiz" : ""}`);
      if (d.level != null) ek.push(`seviye ${d.previous} → ${d.level}`);
      if (d.amount != null) ek.push(`${kredi(d.amount)} kredi`);
      if (d.asset) ek.push(`${malAdi(d.asset)} × ${sayi(d.qty)}`);
      if (d.product) ek.push(String(d.product));
      if (d.role) ek.push(YETKI[d.role] ?? d.role);
      if (d.device) ek.push("cihaz " + d.device);
      if (d.name && e.action !== "owner.account_delete") ek.push(`yeni ad: ${d.name}`);
      return h("li", {},
        h("div", { sinif: "satir ara" }, h("b", {}, KAYIT[e.action] ?? e.action), h("span", { sinif: "soluk kucuk" }, tarih(e.at))),
        h("span", {}, [e.name ?? d.name ?? (String(e.target ?? "").startsWith("user:") ? "hesap" : e.target ?? ""), ...ek].filter(Boolean).join(" · ")),
        h("span", { sinif: "soluk kucuk govde-metin" }, `${e.me ? "Sen" : String(e.actor).startsWith("mod:") ? "Moderatör" : "Yönetim"}${d.reason ? " · " + d.reason : ""}`));
    };
    const yukle = async () => {
      dahasi.disabled = true;
      try {
        const l = await sahip("owner_log", { p_before: son, p_limit: 50 });
        liste.append(...l.map(satir)); son = l.length ? l[l.length - 1].id : son;
        dahasi.hidden = l.length < 50; dahasi.disabled = false;
        if (!liste.children.length) liste.append(h("li", {}, "Henüz kayıt yok."));
      } catch (x) { if (!(await kapiHatasi(x))) bildir(hataMetni(x), true); dahasi.disabled = false; }
    };
    await yukle();
    return [h("h2", {}, "Kayıtlar"), h("p", { sinif: "soluk" }, "Senin, moderatörlerin ve yönetimin yaptığı her işlem burada durur; silinmez."), liste, dahasi];
  }

  async function cihazEkrani() {
    const l = await sahip("owner_devices");
    const kod = h("input", { type: "text", placeholder: "ör. A1B2-C3D4", autocapitalize: "characters", autocomplete: "off", maxlength: 12 });
    const DURUM = { approved: ["onaylı", "yesil"], pending: ["onay bekliyor", "altin"], revoked: ["kapatılmış", ""] };
    return [h("h2", {}, "Cihazlar"), h("p", { sinif: "soluk" }, "Panele yalnız onayladığın cihazlardan girilir. Şifreni bilen biri bile onaylı cihazın olmadan giremez."),
      h("ul", { sinif: "liste" }, l.map((x) => h("li", {},
        h("div", { sinif: "satir ara" }, h("b", {}, `${x.label ?? "Cihaz"}${x.this ? " (bu cihaz)" : ""}`), h("span", { sinif: "etiket " + DURUM[x.state][1] }, DURUM[x.state][0])),
        h("span", { sinif: "soluk kucuk" }, `numara ${x.code} · eklendi ${tarih(x.created_at)}${x.last_seen_at ? " · son giriş " + tarih(x.last_seen_at) : ""}`),
        h("div", { sinif: "satir" },
          x.state === "pending" && h("button", { sinif: "ana", tikla: () => islem({ baslik: "Cihazı onayla", gerekcesiz: true, dugme: "Onayla", aciklama: `Numarası ${x.code} olan cihaz panele girebilecek. Bu cihaz senin mi?`,
            gonder: (f) => sahip("owner_device_approve", { p_idempotency_key: f.anahtar, p_code: x.code }), sonra: () => sekmeAc("cihaz"), tamam: "Cihaz onaylandı." }) }, "Onayla"),
          x.state !== "revoked" && !x.this && h("button", { sinif: "tehlike", tikla: () => islem({ baslik: "Cihazı kapat", gerekcesiz: true, tehlike: true, dugme: "Kapat", aciklama: `Numarası ${x.code} olan cihaz artık panele giremez.`,
            gonder: (f) => sahip("owner_device_revoke", { p_idempotency_key: f.anahtar, p_id: x.id }), sonra: () => sekmeAc("cihaz"), tamam: "Cihaz kapatıldı." }) }, "Kapat"))))),
      h("h3", {}, "Yeni cihaz eklemek"),
      h("p", { sinif: "soluk" }, "Yeni cihazında bu sayfayı aç ve giriş yap; ekranda bir cihaz numarası çıkar. O numarayı buraya yaz."),
      h("form", { sinif: "satir", gonder: (e) => { e.preventDefault(); islem({ baslik: "Cihazı onayla", gerekcesiz: true, dugme: "Onayla", aciklama: `Numarası ${kod.value.trim().toUpperCase()} olan cihaz panele girebilecek.`,
        gonder: (f) => sahip("owner_device_approve", { p_idempotency_key: f.anahtar, p_code: kod.value }), sonra: () => sekmeAc("cihaz"), tamam: "Cihaz onaylandı." }); } },
        kod, h("button", { type: "submit" }, "Onayla"))];
  }

  // ---------- işlem penceresi: alanlar + gerekçe + onay; aynı anahtarla yeniden denenebilir ----------
  function islem({ baslik, aciklama = "", alanlar = [], dugme = "Tamam", tehlike = false, gerekcesiz = false, gonder, sonra, tamam = "Yapıldı." }) {
    const d = h("dialog", {}), anahtar = islemAnahtari(), uyari = h("p", { sinif: "hata", hidden: true });
    const giris = {};
    const satirlar = alanlar.map((a) => {
      const e = a.secenek ? h("select", { name: a.ad }, a.secenek.map(([v, ad]) => h("option", { value: String(v), selected: String(v) === String(a.deger ?? "") }, ad)))
        : h("input", { name: a.ad, type: a.tur ?? "text", min: a.en_az, max: a.en_cok, step: a.adim ?? (a.tur === "number" ? "1" : null), value: a.deger ?? "", required: true, autocomplete: "off",
          inputmode: a.tur === "number" ? "decimal" : null });
      giris[a.ad] = e;
      return h("label", {}, a.etiket, e);
    });
    const gerekce = h("textarea", { name: "gerekce", required: true, minLength: 10, maxLength: 500 }, VARSAYILAN_GEREKCE);
    const onay = h("button", { sinif: tehlike ? "tehlike" : "ana", type: "submit" }, dugme), vazgec = h("button", { type: "button", tikla: () => d.close() }, "Vazgeç");
    d.append(h("form", { novalidate: true, gonder: async (e) => {
      e.preventDefault(); uyari.hidden = true;
      const f = { anahtar, gerekce: gerekce.value.trim() };
      for (const [k, el] of Object.entries(giris)) f[k] = el.value;
      // Tarayıcının kendi (İngilizce olabilen) uyarısı yerine: boş alan, sayı sınırı, gerekçe uzunluğu
      const eksik = alanlar.map((a) => {
        const v = String(f[a.ad] ?? "").trim(), n = Number(v.replace(",", "."));
        if (a.secenek) return null;
        if (!v) return `“${a.etiket}” boş bırakılamaz.`;
        if (a.tur === "number" && (!Number.isFinite(n) || (a.en_az != null && n < a.en_az) || (a.en_cok != null && n > a.en_cok))) return `“${a.etiket}” ${sayi(a.en_az)} ile ${sayi(a.en_cok)} arasında olmalı.`;
        return null;
      }).find(Boolean) ?? (!gerekcesiz && f.gerekce.length < 10 ? HATA.REASON_REQUIRED : !gerekcesiz && f.gerekce.length > 500 ? HATA.OWNER_REASON_LONG : null);
      if (eksik) { uyari.textContent = eksik; uyari.hidden = false; return; }
      onay.disabled = vazgec.disabled = true;
      try {
        const r = await gonder(f);
        d.close(); bildir(typeof tamam === "function" ? tamam(r) : tamam);
        await sonra?.();
      } catch (x) {
        if (["NOT_AUTHENTICATED", "OWNER_REAUTH", "OWNER_ONLY", "OWNER_DEVICE"].includes(x?.kod)) { d.close(); await kapiHatasi(x); return; }
        uyari.textContent = hataMetni(x); uyari.hidden = false; onay.disabled = vazgec.disabled = false;
      }
    } },
      h("h2", {}, baslik), aciklama && h("p", { sinif: "govde-metin" }, aciklama), ...satirlar,
      !gerekcesiz && h("label", {}, "Gerekçe", h("span", { sinif: "aciklama" }, "Kayıtlara yazılır (en az 10 harf)."), gerekce),
      uyari, h("div", { sinif: "satir" }, onay, vazgec)));
    d.addEventListener("close", () => d.remove());
    document.body.append(d); d.showModal();
    (Object.values(giris)[0] ?? onay).focus();
  }

  async function cikis() {
    const j = oturum?.access_token;
    oturumKoy(null); ben = null; katalog = null;
    if (j) ham("/auth/v1/logout", {}, j).catch(() => {});
    girisEkrani();
  }

  // Oturum varsa kapıya sor: sahip ve cihaz onaylıysa panel, değilse numara ekranı
  async function ac() {
    if (!oturum) return girisEkrani();
    const cihaz = cihazAnahtari();
    if (!cihaz) return goster(h("section", { sinif: "kutu orta" }, h("h1", {}, "Bu tarayıcıda açılamıyor"),
      h("p", {}, "Panel bu cihazı tanımak için tarayıcıda küçük bir anahtar saklar. Gizli sekmede ya da site verileri kapalıyken saklayamaz. Normal bir sekmede yeniden aç.")));
    try {
      ben = await cagir("owner_me", { p_device: cihaz, p_label: cihazAdi() });
    } catch (x) {
      if (x?.kod === "NOT_AUTHENTICATED") { oturumKoy(null); return girisEkrani(HATA.NOT_AUTHENTICATED); }
      return goster(h("section", { sinif: "kutu orta" }, h("h1", {}, "Açılamadı"), h("p", { sinif: "hata" }, hataMetni(x)),
        h("div", { sinif: "satir" }, h("button", { sinif: "ana", tikla: ac }, "Yeniden dene"), h("button", { sinif: "sade", tikla: cikis }, "Çıkış yap"))));
    }
    if (ben.owner && ben.device_state === "approved") return sekmeAc(SEKMELER.some(([k]) => k === sekme) ? sekme : "ozet");
    numaraEkrani();
  }

  (async () => {
    try {
      const r = await fetch("../yapilandirma.json", { cache: "no-store" });
      if (!r.ok) throw new Error("ayar");
      ayar = await r.json();
      if (!ayar?.supabaseUrl || !ayar?.anahtar) throw new Error("ayar");
    } catch {
      return goster(h("section", { sinif: "kutu orta" }, h("h1", {}, "Civora · Sahip paneli"), h("p", { sinif: "hata" }, "Oyunun ayar dosyası okunamadı. İnternet bağlantını denetleyip sayfayı yenile.")));
    }
    try { oturum = JSON.parse(oku("sessionStorage", OTURUM) ?? "null"); } catch { oturum = null; }
    await ac();
  })();
})();
