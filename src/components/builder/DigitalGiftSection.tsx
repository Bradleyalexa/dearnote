"use client";

import { useState } from "react";
import imageCompression from "browser-image-compression";
import { Gift, Link2, Ticket, QrCode, Upload, Trash2, ShieldCheck, ExternalLink, CheckCircle2 } from "lucide-react";
import { useI18nStore } from "@/lib/i18n/store";
import { hasActiveDigitalGift, type DraftDigitalGift, type DigitalGiftMode } from "@/lib/schemas/card-draft";

interface DigitalGiftSectionProps {
  value?: DraftDigitalGift;
  onChange: (gift: DraftDigitalGift | undefined) => void;
}

function detectProviderFromUrl(url: string): string {
  const lower = url.toLowerCase();
  if (lower.includes("dana.id")) return "DANA Kaget";
  if (lower.includes("gopay") || lower.includes("gojek")) return "GoPay Hadiah";
  if (lower.includes("shopee") || lower.includes("shopeepay")) return "ShopeePay";
  if (lower.includes("linkaja")) return "LinkAja";
  if (lower.includes("ovo.id")) return "OVO";
  if (lower.includes("bca") || lower.includes("blubybcadigital")) return "BCA / blu";
  if (lower.includes("seabank")) return "SeaBank";
  if (lower.includes("mandiri") || lower.includes("livin")) return "Livin' Mandiri";
  if (lower.includes("jago")) return "Bank Jago";
  return "";
}

export default function DigitalGiftSection({ value, onChange }: DigitalGiftSectionProps) {
  const { lang } = useI18nStore();
  const isId = lang !== "en";

  const [uploadingQr, setUploadingQr] = useState(false);
  const [qrError, setQrError] = useState<string | null>(null);

  const isEnabled = Boolean(value?.enabled);
  const mode: DigitalGiftMode = value?.mode || "envelope_link";
  const isReady = hasActiveDigitalGift(value);

  const updateGift = (patch: Partial<DraftDigitalGift>) => {
    const base: DraftDigitalGift = value || { enabled: true, mode: "envelope_link" };
    onChange({
      ...base,
      ...patch,
    });
  };

  const handleToggle = () => {
    if (isEnabled) {
      onChange(undefined);
    } else {
      onChange({
        enabled: true,
        mode: value?.mode || "envelope_link",
        title: value?.title || "",
        message: value?.message || "",
      });
    }
  };

  const handleModeChange = (nextMode: DigitalGiftMode) => {
    updateGift({ enabled: true, mode: nextMode });
  };

  const handleClaimUrlChange = (url: string) => {
    const detected = detectProviderFromUrl(url);
    const shouldAutoFillProvider =
      detected && (!value?.providerName || detectProviderFromUrl(value?.claimUrl || "") === value?.providerName);
    updateGift({
      claimUrl: url,
      ...(shouldAutoFillProvider ? { providerName: detected } : {}),
    });
  };

  const handleQrUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setQrError(null);
    setUploadingQr(true);

    try {
      const compressed = await imageCompression(file, {
        maxSizeMB: 0.8,
        maxWidthOrHeight: 1200,
        useWebWorker: true,
        fileType: "image/webp",
      });

      const uploadFile = new File(
        [compressed],
        file.name.replace(/\.[^.]+$/, "") + ".webp",
        { type: "image/webp" }
      );

      const res = await fetch("/api/upload-url", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fileName: uploadFile.name,
          contentType: uploadFile.type,
          fileSize: uploadFile.size,
          kind: "photo",
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || (isId ? "Gagal mengunggah gambar QR." : "Failed to upload QR image."));
      }

      const { uploadUrl, key, publicUrl } = await res.json();

      const putRes = await fetch(uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": uploadFile.type },
        body: uploadFile,
      });

      if (!putRes.ok) {
        throw new Error(isId ? "Gagal menyimpan gambar QR ke server." : "Failed to save QR image.");
      }

      updateGift({
        qrKey: key,
        qrSrc: publicUrl,
      });
    } catch (err: any) {
      console.error(err);
      setQrError(err.message || (isId ? "Gagal mengunggah QR." : "Failed to upload QR."));
    } finally {
      setUploadingQr(false);
      e.target.value = "";
    }
  };

  const modes: { id: DigitalGiftMode; icon: React.ReactNode; title: string; subtitle: string }[] = [
    {
      id: "envelope_link",
      icon: <Link2 className="w-4 h-4" />,
      title: isId ? "Link Amplop" : "Envelope Link",
      subtitle: isId ? "DANA Kaget / GoPay / ShopeePay" : "DANA Kaget / GoPay / e-Wallet",
    },
    {
      id: "voucher",
      icon: <Ticket className="w-4 h-4" />,
      title: isId ? "Kode Voucher" : "Voucher Code",
      subtitle: isId ? "GrabGift / Tokopedia / Kopi" : "Gift card or redeem code",
    },
    {
      id: "receive_qr",
      icon: <QrCode className="w-4 h-4" />,
      title: isId ? "QR / Rekening" : "QR / Bank Info",
      subtitle: isId ? "Terima angpao / THR / kado" : "Receive gift via QR or bank",
    },
  ];

  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 p-4 sm:p-5 space-y-4 transition-all">
      {/* Header Row with Optional Toggle */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-amber-100/80 border border-amber-200/80 text-amber-800 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Gift className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-semibold text-gray-900">
                {isId ? "Amplop Digital / Hadiah" : "Digital Envelope / Gift"}
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-zinc-200/80 text-zinc-600">
                {isId ? "Opsional" : "Optional"}
              </span>
            </div>
            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
              {isId
                ? "Sematkan link DANA Kaget/GoPay, kode voucher, atau QR terima angpao. Hanya tampil di kartu jika diisi."
                : "Embed a DANA Kaget/e-wallet claim link, voucher code, or QR to receive gifts. Only shown if filled."}
            </p>
          </div>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={isEnabled}
          onClick={handleToggle}
          className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
            isEnabled ? "bg-gray-900" : "bg-zinc-300"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition duration-200 ${
              isEnabled ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>

      {/* Expanded Configuration Panel */}
      {isEnabled && (
        <div className="pt-3 border-t border-zinc-200/80 space-y-4">
          {/* 3 Mode Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {modes.map((item) => {
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleModeChange(item.id)}
                  className={`flex items-start gap-2.5 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? "bg-white border-gray-900 ring-1 ring-gray-900 text-gray-900 shadow-2xs"
                      : "bg-white/60 border-zinc-200 text-zinc-600 hover:border-zinc-300 hover:bg-white"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex-shrink-0 ${
                      active ? "text-amber-700" : "text-zinc-400"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold leading-tight">{item.title}</div>
                    <div className="text-[11px] text-zinc-500 mt-0.5 leading-snug">{item.subtitle}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mode-Specific Fields */}
          <div className="bg-white border border-zinc-200/90 rounded-xl p-4 space-y-4">
            {/* Common optional title */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-gray-800">
                  {isId ? "Judul Amplop (Opsional)" : "Envelope Title (Optional)"}
                </label>
                <input
                  type="text"
                  value={value?.title || ""}
                  onChange={(e) => updateGift({ title: e.target.value })}
                  maxLength={60}
                  placeholder={
                    mode === "receive_qr"
                      ? isId
                        ? "Contoh: Kirim Angpao / THR"
                        : "e.g., Send a Gift"
                      : isId
                      ? "Contoh: Angpao Spesial untukmu"
                      : "e.g., A Little Gift for You"
                  }
                  className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-semibold text-gray-800">
                  {isId ? "Pesan Singkat di Amplop (Opsional)" : "Short Envelope Note (Optional)"}
                </label>
                <input
                  type="text"
                  value={value?.message || ""}
                  onChange={(e) => updateGift({ message: e.target.value })}
                  maxLength={180}
                  placeholder={
                    mode === "receive_qr"
                      ? isId
                        ? "Terima kasih atas doa & berkahnya!"
                        : "Thank you for your warm wishes!"
                      : isId
                      ? "Buat jajan kopi ya, semoga berkah!"
                      : "Treat yourself to something nice!"
                  }
                  className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                />
              </div>
            </div>

            {/* MODE 1: ENVELOPE LINK (+ OPTIONAL QR) */}
            {mode === "envelope_link" && (
              <div className="space-y-3.5 pt-2 border-t border-zinc-100">
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-800">
                    {isId ? "Link Klaim Amplop" : "Gift Claim URL"}
                  </label>
                  <input
                    type="url"
                    value={value?.claimUrl || ""}
                    onChange={(e) => handleClaimUrlChange(e.target.value)}
                    maxLength={500}
                    placeholder="https://link.dana.id/kaget?c=..."
                    className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                  />
                  <p className="text-[11px] text-zinc-500">
                    {isId
                      ? "Buat amplop di aplikasi DANA (DANA Kaget), GoPay Hadiah, ShopeePay, atau BCA/blu, lalu tempel link klaimnya dan/atau unggah gambar QR-nya di bawah."
                      : "Create a gift link in DANA, GoPay, ShopeePay, or your bank app, then paste the claim URL and/or upload its QR image below."}
                  </p>
                </div>

                {/* Optional QR Upload for Link Amplop */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-800">
                    {isId ? "Upload Gambar QR Amplop (Opsional)" : "Upload Envelope QR Image (Optional)"}
                  </label>
                  {value?.qrSrc ? (
                    <div className="flex items-center gap-4 p-3 rounded-xl border border-zinc-200 bg-zinc-50">
                      <img
                        src={value.qrSrc}
                        alt="QR Amplop Preview"
                        className="w-16 h-16 object-contain rounded-lg bg-white border border-zinc-200 p-1"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-800">
                          {isId ? "QR Amplop terpasang" : "Envelope QR attached"}
                        </p>
                        <button
                          type="button"
                          onClick={() => updateGift({ qrKey: undefined, qrSrc: undefined })}
                          className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {isId ? "Hapus QR" : "Remove QR"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="flex items-center justify-center gap-2 p-3 border-2 border-dashed border-zinc-200 hover:border-zinc-400 rounded-xl bg-zinc-50/70 hover:bg-zinc-50 transition-colors cursor-pointer">
                      <Upload className="w-4 h-4 text-zinc-400" />
                      <span className="text-xs font-semibold text-zinc-700">
                        {uploadingQr
                          ? isId
                            ? "Mengunggah QR..."
                            : "Uploading QR..."
                          : isId
                          ? "Upload QR DANA Kaget / GoPay / Angpao (Opsional)"
                          : "Upload Gift QR Code (Optional)"}
                      </span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        disabled={uploadingQr}
                        onChange={handleQrUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                  {qrError && <p className="text-xs text-red-600">{qrError}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-800">
                    {isId ? "Label Penyedia (Opsional)" : "Provider Label (Optional)"}
                  </label>
                  <input
                    type="text"
                    value={value?.providerName || ""}
                    onChange={(e) => updateGift({ providerName: e.target.value })}
                    maxLength={40}
                    placeholder={isId ? "Contoh: DANA Kaget / GoPay Hadiah" : "e.g., DANA Kaget / GoPay"}
                    className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                  />
                </div>
              </div>
            )}

            {/* MODE 2: VOUCHER CODE */}
            {mode === "voucher" && (
              <div className="space-y-3.5 pt-2 border-t border-zinc-100">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-800">
                      {isId ? "Nama Brand / Voucher" : "Brand / Voucher Name"}
                    </label>
                    <input
                      type="text"
                      value={value?.voucherBrand || ""}
                      onChange={(e) => updateGift({ voucherBrand: e.target.value })}
                      maxLength={50}
                      placeholder={isId ? "Contoh: GrabGift Rp50.000" : "e.g., Starbucks e-Gift"}
                      className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-800">
                      {isId ? "Kode Voucher / PIN" : "Voucher Code / PIN"} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={value?.voucherCode || ""}
                      onChange={(e) => updateGift({ voucherCode: e.target.value })}
                      maxLength={80}
                      placeholder="GIFT-2027-XXXX"
                      className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-mono font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-gray-800 flex items-center gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5 text-zinc-400" />
                    {isId ? "Link Redeem (Opsional)" : "Redeem URL (Optional)"}
                  </label>
                  <input
                    type="url"
                    value={value?.voucherUrl || ""}
                    onChange={(e) => updateGift({ voucherUrl: e.target.value })}
                    maxLength={500}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                  />
                </div>
              </div>
            )}

            {/* MODE 3: RECEIVE QR / BANK ACCOUNT */}
            {mode === "receive_qr" && (
              <div className="space-y-4 pt-2 border-t border-zinc-100">
                {/* QR Image Upload */}
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-gray-800">
                    {isId ? "Upload Gambar QR (QRIS / QR Bank / E-Wallet)" : "Upload QR Image (QRIS / Bank QR)"}
                  </label>
                  {value?.qrSrc ? (
                    <div className="flex items-center gap-4 p-3 rounded-xl border border-zinc-200 bg-zinc-50">
                      <img
                        src={value.qrSrc}
                        alt="QR Preview"
                        className="w-20 h-20 object-contain rounded-lg bg-white border border-zinc-200 p-1"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-gray-800">
                          {isId ? "Gambar QR terpasang" : "QR image uploaded"}
                        </p>
                        <p className="text-[11px] text-zinc-500 mt-0.5">
                          {isId
                            ? "Penerima dapat memindai QR ini di dalam amplop digital."
                            : "Recipients can scan this QR inside the digital envelope."}
                        </p>
                        <button
                          type="button"
                          onClick={() => updateGift({ qrKey: undefined, qrSrc: undefined })}
                          className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          {isId ? "Hapus QR" : "Remove QR"}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center gap-1.5 p-4 border-2 border-dashed border-zinc-200 hover:border-zinc-400 rounded-xl bg-zinc-50/70 hover:bg-zinc-50 transition-colors cursor-pointer">
                      <Upload className="w-5 h-5 text-zinc-400" />
                      <span className="text-xs font-semibold text-zinc-700">
                        {uploadingQr
                          ? isId
                            ? "Mengunggah QR..."
                            : "Uploading QR..."
                          : isId
                          ? "Pilih Gambar QR (JPG / PNG / WEBP)"
                          : "Choose QR Image (JPG / PNG / WEBP)"}
                      </span>
                      <span className="text-[11px] text-zinc-400">
                        {isId ? "Opsional jika Anda mengisi nomor rekening di bawah" : "Optional if you fill in bank account below"}
                      </span>
                      <input
                        type="file"
                        accept="image/png,image/jpeg,image/webp"
                        disabled={uploadingQr}
                        onChange={handleQrUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                  {qrError && <p className="text-xs text-red-600">{qrError}</p>}
                </div>

                {/* Bank / Account Details */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-800">
                      {isId ? "Bank / E-Wallet" : "Bank / E-Wallet"}
                    </label>
                    <input
                      type="text"
                      value={value?.bankName || ""}
                      onChange={(e) => updateGift({ bankName: e.target.value })}
                      maxLength={40}
                      placeholder="BCA / Mandiri / GoPay"
                      className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-800">
                      {isId ? "No. Rekening / HP" : "Account / Phone No."}
                    </label>
                    <input
                      type="text"
                      value={value?.accountNumber || ""}
                      onChange={(e) => updateGift({ accountNumber: e.target.value })}
                      maxLength={40}
                      placeholder="1234567890"
                      className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-mono font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="block text-xs font-semibold text-gray-800">
                      {isId ? "Atas Nama" : "Account Holder"}
                    </label>
                    <input
                      type="text"
                      value={value?.accountHolder || ""}
                      onChange={(e) => updateGift({ accountHolder: e.target.value })}
                      maxLength={60}
                      placeholder="a.n. Alexander"
                      className="w-full px-3.5 py-2.5 border border-zinc-200 rounded-xl text-xs font-medium text-zinc-800 focus:outline-none focus:ring-2 focus:ring-zinc-400"
                    />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Live Preview Readiness Status */}
          <div
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-[11px] font-medium border ${
              isReady
                ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                : "bg-zinc-100 border-zinc-200 text-zinc-600"
            }`}
          >
            <CheckCircle2 className={`w-3.5 h-3.5 flex-shrink-0 ${isReady ? "text-emerald-600" : "text-zinc-400"}`} />
            <span>
              {isReady
                ? isId
                  ? "Aktif! Halaman Amplop Digital otomatis muncul 1 halaman sebelum penutup (Finale) saat kartu dibuka per halaman."
                  : "Active! The Digital Envelope page will automatically appear 1 page before the Finale as recipients flip through the card."
                : isId
                ? "Isi link/upload QR (Mode 1), kode voucher (Mode 2), atau QR/no. rekening (Mode 3) agar halaman amplop aktif."
                : "Fill in a link/QR (Mode 1), voucher code (Mode 2), or QR/account number (Mode 3) to enable the envelope page."}
            </span>
          </div>

          {/* Security Tip */}
          <div className="flex items-start gap-2.5 px-3.5 py-2.5 rounded-xl bg-amber-50/80 border border-amber-200/70 text-amber-900">
            <ShieldCheck className="w-4 h-4 text-amber-700 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed">
              {isId
                ? "Tip keamanan: Aktifkan Kode Akses (PIN) di bagian atas jika Anda menempel link DANA Kaget atau kode voucher agar tidak dibuka orang lain."
                : "Security tip: Set an Access Code (PIN) above if you embed a gift claim link or voucher code so only your recipient can open it."}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
