"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { CheckCircle, X } from "@phosphor-icons/react";

export function ROICalculator() {
  const ref = useRef<HTMLDivElement>(null);
  const [investment, setInvestment] = useState(1000);
  const [isAmountActive, setIsAmountActive] = useState(false);
  const activeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Form State (contract preserved 1:1 with app/api/leads/route.ts)
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    countryCode: "+593",
    consent: false,
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [showModal, setShowModal] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Exact Tax Calculation Logic (preserved 1:1)
  const pauta = investment;
  const isd = pauta * 0.05;

  // Escenario SIN Factura (Informal)
  const base_iva_sin = pauta + isd;
  const iva_sin = base_iva_sin * 0.15;
  const total_gasto_sin = pauta + isd + iva_sin; // Salida Caja
  const impuesto_renta_oculto = total_gasto_sin * 0.25; // Multa por no deducible
  const gasto_real_sin = total_gasto_sin + impuesto_renta_oculto;

  // Escenario CON Factura (AND)
  const comision_agencia = pauta * 0.10;
  const base_iva_con = pauta + isd + comision_agencia;
  const iva_con = base_iva_con * 0.15;
  const gasto_real_con = pauta + isd + comision_agencia + iva_con;

  // Totales
  const ahorro_mensual = gasto_real_sin - gasto_real_con;
  const ahorro_anual = ahorro_mensual * 12;

  const total_visible_sin = total_gasto_sin;
  const comision = comision_agencia;

  // Facebook Pixel Lead & ModalConfirmation tracking (preserved 1:1)
  useEffect(() => {
    if (showModal && typeof window !== "undefined" && (window as any).fbq) {
      (window as any).fbq("track", "Lead", {
        content_name: "Modal - La mejor decisión",
        content_category: "Form Success Confirmation",
        value: ahorro_anual,
        currency: "USD",
      });

      (window as any).fbq("trackCustom", "ModalConfirmation", {
        content_name: "Modal - La mejor decisión mostrado",
        content_category: "Lead Confirmation",
        monthly_investment: investment,
        annual_savings: ahorro_anual,
      });
    }
  }, [showModal, investment, ahorro_anual]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, phone: e.target.value.replace(/\D/g, "") }));
  };

  const handleCountryCodeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, countryCode: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          monthlyInvestment: investment,
          annualSavings: ahorro_anual,
        }),
      });

      if (response.ok) {
        setStatus("success");
        setShowModal(true);
        setFormData({
          fullName: "",
          companyName: "",
          email: "",
          phone: "",
          countryCode: "+593",
          consent: false,
        });
      } else {
        const result = await response.json().catch(() => null);
        setErrorMessage(
          result?.error || "Hubo un error al enviar tus datos. Por favor intenta de nuevo.",
        );
        setStatus("error");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setErrorMessage("Hubo un error al enviar tus datos. Por favor intenta de nuevo.");
      setStatus("error");
    }
  };

  const handleInvestmentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setInvestment(Number.isFinite(val) && val >= 0 ? val : 0);
    setIsAmountActive(true);
    if (activeTimerRef.current) clearTimeout(activeTimerRef.current);
    activeTimerRef.current = setTimeout(() => setIsAmountActive(false), 1200);
  };

  const formatCurrency = (val: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(val);

  const formatWholeOrDecimal = (val: number) =>
    Number.isInteger(val)
      ? `$${val.toLocaleString("en-US")}`
      : formatCurrency(val);

  return (
    <>
      <section
        id="calculadora"
        ref={ref}
        className="relative z-20 -mt-6 w-full bg-transparent px-3 sm:px-6 lg:px-8"
      >
        {/* Outer Floating White Sheet (Figma #2:28) */}
        <div className="mx-auto max-w-[1360px] rounded-[36px] md:rounded-[60px] bg-white px-5 py-12 shadow-[11px_16px_46px_5px_rgba(0,0,0,0.1)] sm:px-10 md:px-16 md:py-16">
          {/* Header */}
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-[32px] font-medium text-[#333333]">
              Calcula tu ahorro
            </h2>
            <p className="mt-1.5 text-sm sm:text-base font-light text-[#333333]/80">
              Descubre cuánto estás perdiendo por no nacionalizar tu pauta
            </p>
          </div>

          {/* Investment Input + Slider Box (Figma #2:140) */}
          <div
            className={`mx-auto mb-6 max-w-[1202px] rounded-[36px] md:rounded-[60px] border px-6 py-7 transition-all duration-300 ease-out sm:px-12 focus-within:border-[#238C22] focus-within:shadow-[0_0_0_3px_rgba(139,211,138,0.28)] ${
              isAmountActive || investment !== 1000
                ? "border-[#238C22] shadow-[0_10px_30px_rgba(35,140,34,0.12)]"
                : "border-black/45"
            }`}
          >
            <label
              htmlFor="roi-investment-input"
              className="block text-center text-sm sm:text-base font-light text-[#333333]"
            >
              inversión mensual en pauta digital
            </label>

            <div className="mt-2 flex justify-center">
              <input
                id="roi-investment-input"
                type="number"
                min="0"
                step="100"
                value={investment}
                onChange={handleInvestmentChange}
                className="w-52 sm:w-72 border-b-2 border-[#238C22] bg-transparent pb-1 text-center text-5xl sm:text-7xl md:text-[80px] font-medium leading-none text-[#333333] focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>

            {/* Slider */}
            <div className="mx-auto mt-6 flex max-w-[660px] items-center gap-4">
              <span className="shrink-0 text-xs sm:text-sm font-medium text-[#CCCCCC]">$100</span>
              <input
                type="range"
                aria-label="Inversión mensual en pauta digital"
                min="100"
                max="10000"
                step="100"
                value={Math.min(Math.max(investment, 100), 10000)}
                onChange={handleInvestmentChange}
                className="h-[3px] w-full cursor-pointer appearance-none rounded-full bg-[#CCCCCC] accent-[#238C22]"
              />
              <span className="shrink-0 text-xs sm:text-sm font-medium text-[#CCCCCC]">
                $10.000 +
              </span>
            </div>
          </div>

          {/* Comparison Grid: Sin factura local vs Con factura local */}
          <div className="mx-auto mb-5 grid max-w-[1202px] grid-cols-1 gap-5 lg:grid-cols-2">
            {/* Left Card: Sin factura local (#E89A9B) */}
            <div className="group flex flex-col justify-between rounded-[36px] md:rounded-[60px] border border-[#E89A9B] bg-white p-6 sm:p-9 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(232,154,155,0.16)]">
              <div>
                <h3 className="mb-6 text-2xl sm:text-[32px] font-medium text-[#E89A9B]">
                  Sin factura local
                </h3>

                <div className="space-y-2.5 text-[#E89A9B]">
                  <CompareRow
                    label="Inversión en pauta"
                    value={formatWholeOrDecimal(pauta)}
                    colorClass="text-[#E89A9B]"
                  />
                  <CompareRow
                    label="ISD (5%)"
                    value={formatWholeOrDecimal(isd)}
                    colorClass="text-[#E89A9B]"
                  />
                  <CompareRow
                    label="IVA (15%)"
                    value={formatCurrency(iva_sin)}
                    colorClass="text-[#E89A9B]"
                  />

                  <div className="my-3 h-px w-full bg-[#E89A9B]" />

                  <div className="flex items-center justify-between text-xs font-light text-[#E89A9B]">
                    <span>Gasto No Deducible (25%)</span>
                    <span>{formatCurrency(impuesto_renta_oculto)}</span>
                  </div>

                  <CompareRow
                    label="Costo visible"
                    value={formatCurrency(total_visible_sin)}
                    colorClass="text-[#E89A9B]"
                  />
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between rounded-[15px] bg-[#E89A9B] px-5 py-3.5 text-white transition-transform duration-300 ease-out group-hover:scale-[1.012]">
                <span className="text-sm sm:text-base font-black">Gasto real visible</span>
                <span className="text-2xl sm:text-[32px] font-black leading-none">
                  {formatCurrency(gasto_real_sin)}
                </span>
              </div>
            </div>

            {/* Right Card: Con factura local (#238C22 / #8BD38A) */}
            <div className="group flex flex-col justify-between rounded-[36px] md:rounded-[60px] border border-[#238C22] bg-white p-6 sm:p-9 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(35,140,34,0.14)]">
              <div>
                <h3 className="mb-6 text-2xl sm:text-[32px] font-medium text-[#238C22]">
                  Con factura local
                </h3>

                <div className="space-y-2.5 text-[#238C22]">
                  <CompareRow
                    label="Inversión en pauta"
                    value={formatWholeOrDecimal(pauta)}
                    colorClass="text-[#238C22]"
                  />
                  <CompareRow
                    label="ISD (5%)"
                    value={formatWholeOrDecimal(isd)}
                    colorClass="text-[#238C22]"
                  />
                  <CompareRow
                    label="Comisión AND (10%)"
                    value={formatCurrency(comision)}
                    colorClass="text-[#238C22]"
                  />

                  <div className="my-3 h-px w-full bg-[#238C22]" />

                  <div className="flex items-center justify-between text-xs font-light text-[#238C22]">
                    <span>Impuesto a la Renta (Deducible)</span>
                    <span>$0.00</span>
                  </div>

                  <CompareRow
                    label="IVA"
                    value={formatCurrency(iva_con)}
                    colorClass="text-[#238C22]"
                  />
                </div>
              </div>

              <div className="mt-7 flex items-center justify-between rounded-[15px] bg-[#8BD38A] px-5 py-3.5 text-white transition-transform duration-300 ease-out group-hover:scale-[1.015]">
                <span className="text-sm sm:text-base font-black">Gasto real visible</span>
                <span className="text-2xl sm:text-[32px] font-black leading-none">
                  {formatCurrency(gasto_real_con)}
                </span>
              </div>
            </div>
          </div>

          {/* Savings Banner (#8BD38A, Figma #5:176) */}
          <div className="mx-auto max-w-[1202px] rounded-[24px] md:rounded-[30px] bg-[#8BD38A] px-6 py-7 text-white transition-all duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.018] hover:shadow-[0_22px_48px_rgba(139,211,138,0.45)] sm:px-12">
            <div className="grid grid-cols-1 items-center gap-6 sm:grid-cols-2 sm:gap-0">
              <div className="group/monthly text-center sm:pr-8 sm:text-left lg:pl-16">
                <p className="text-xl sm:text-[26px] font-black leading-tight">Ahorro mensual</p>
                <p className="mt-1 inline-block origin-left text-4xl sm:text-5xl md:text-[56px] font-black leading-none tracking-tight transition-transform duration-300 ease-out group-hover/monthly:scale-[1.045]">
                  {formatCurrency(ahorro_mensual)}
                </p>
              </div>
              <div className="group/annual border-t border-white/60 pt-6 text-center sm:border-t-0 sm:border-l sm:border-white/80 sm:pt-0 sm:pl-10 sm:text-left lg:pl-16">
                <p className="text-xl sm:text-[26px] font-black leading-tight">Ahorro anual</p>
                <p className="mt-1 inline-block origin-left text-4xl sm:text-5xl md:text-[56px] font-black leading-none tracking-tight transition-transform duration-300 ease-out group-hover/annual:scale-[1.045]">
                  {formatCurrency(ahorro_anual)}
                </p>
              </div>
            </div>
          </div>

          {/* Lead Form Floating Card (Figma #9:12) */}
          <div className="mx-auto mt-10 max-w-[1240px] rounded-[36px] md:rounded-[60px] bg-white px-6 py-10 shadow-[11px_16px_46px_5px_rgba(0,0,0,0.1)] sm:px-12 md:px-16 md:py-14">
            <h3 className="mb-8 text-center text-2xl sm:text-[32px] font-medium text-[#333333]">
              Deja tus datos y accede a tu ahorro
            </h3>

            <form
              onSubmit={handleSubmit}
              className="mx-auto grid max-w-[1060px] grid-cols-1 gap-x-10 gap-y-6 md:grid-cols-2"
            >
              {/* Nombre Completo */}
              <div>
                <label className="mb-2 ml-3 block text-sm sm:text-base font-medium text-[#333333]">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Ej. Alejandro Pérez"
                  className="h-[50px] w-full rounded-[30px] bg-[#F5F5F5] px-5 text-sm text-[#333333] placeholder:text-[#949494] outline-none transition-all focus:ring-2 focus:ring-[#8BD38A]"
                />
              </div>

              {/* Correo Electrónico */}
              <div>
                <label className="mb-2 ml-3 block text-sm sm:text-base font-medium text-[#333333]">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="alejandro@empresa.com"
                  className="h-[50px] w-full rounded-[30px] bg-[#F5F5F5] px-5 text-sm text-[#333333] placeholder:text-[#949494] outline-none transition-all focus:ring-2 focus:ring-[#8BD38A]"
                />
              </div>

              {/* Nombre de la Empresa */}
              <div>
                <label className="mb-2 ml-3 block text-sm sm:text-base font-medium text-[#333333]">
                  Nombre de la Empresa
                </label>
                <input
                  type="text"
                  name="companyName"
                  required
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="Ej. And.inc"
                  className="h-[50px] w-full rounded-[30px] bg-[#F5F5F5] px-5 text-sm text-[#333333] placeholder:text-[#949494] outline-none transition-all focus:ring-2 focus:ring-[#8BD38A]"
                />
              </div>

              {/* Teléfono (split pill: prefix + number, Figma #9:21 + #9:22) */}
              <div>
                <label className="mb-2 ml-3 block text-sm sm:text-base font-medium text-[#333333]">
                  Teléfono
                </label>
                <div className="flex gap-2">
                  <select
                    aria-label="País del teléfono"
                    value={formData.countryCode}
                    onChange={handleCountryCodeChange}
                    className="h-[50px] w-[112px] shrink-0 cursor-pointer rounded-[30px] bg-[#F5F5F5] px-3 text-xs sm:text-sm font-medium text-[#333333] outline-none focus:ring-2 focus:ring-[#8BD38A]"
                  >
                    <option value="+593">EC +593</option>
                    <option value="+57">CO +57</option>
                    <option value="+51">PE +51</option>
                    <option value="+52">MX +52</option>
                    <option value="+56">CL +56</option>
                    <option value="+54">AR +54</option>
                    <option value="+1">US +1</option>
                    <option value="+34">ES +34</option>
                  </select>
                  <input
                    type="text"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder="Solo el número"
                    className="h-[50px] w-full min-w-0 rounded-[30px] bg-[#F5F5F5] px-5 text-sm text-[#333333] placeholder:text-[#949494] outline-none transition-all focus:ring-2 focus:ring-[#8BD38A]"
                  />
                </div>
              </div>

              {/* Consent + Submit */}
              <div className="md:col-span-2 mt-2 flex flex-col items-center">
                <label className="mb-5 flex cursor-pointer items-start justify-center gap-2 text-center text-xs text-[#808080]">
                  <input
                    type="checkbox"
                    name="consent"
                    checked={formData.consent}
                    onChange={handleInputChange}
                    className="mt-0.5 h-4 w-4 accent-[#238C22]"
                    required
                  />
                  <span>
                    Acepto el tratamiento de mis datos para ser contactado por AND Local Ads.
                    Consulta la{" "}
                    <Link
                      href="/politica-de-privacidad"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#238C22] underline"
                    >
                      Política de Privacidad
                    </Link>
                    .
                  </span>
                </label>

                <button
                  type="submit"
                  disabled={status === "submitting" || status === "success" || !formData.consent}
                  className="inline-flex h-[44px] min-w-[260px] items-center justify-center gap-2 rounded-full bg-[#8BD38A] px-8 text-base font-black text-white transition-all duration-200 hover:bg-[#238C22] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {status === "submitting"
                    ? "Enviando..."
                    : status === "success"
                      ? "¡Datos enviados!"
                      : "Quiero acceder a mi ahorro"}
                </button>

                {status === "error" && (
                  <p className="mt-3 text-center text-xs font-medium text-red-600">
                    {errorMessage}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
            onClick={() => window.location.reload()}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-[36px] bg-white p-8 text-[#333333] shadow-2xl"
            >
              <button
                onClick={() => window.location.reload()}
                className="absolute top-5 right-5 text-[#808080] hover:text-[#333333] transition-colors"
                type="button"
                aria-label="Cerrar"
              >
                <X size={24} />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#8BD38A]/20 text-[#238C22]">
                  <CheckCircle size={40} weight="fill" />
                </div>

                <h3 className="mb-2 text-2xl font-medium text-[#333333]">¡La mejor decisión!</h3>

                <p className="mb-6 text-sm leading-relaxed text-[#5A5A5A]">
                  Gracias por dar el primer paso hacia el ahorro inteligente. Nuestro equipo experto
                  te contactará muy pronto para nacionalizar tus facturas.
                </p>

                <button
                  onClick={() => window.location.reload()}
                  className="h-[44px] w-full rounded-full bg-[#8BD38A] font-black text-white transition-colors hover:bg-[#238C22]"
                  type="button"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function CompareRow({
  label,
  value,
  colorClass,
}: {
  label: string;
  value: string;
  colorClass: string;
}) {
  return (
    <div className={`flex items-baseline justify-between gap-4 ${colorClass}`}>
      <span className="text-sm sm:text-base font-medium">{label}</span>
      <span className="text-xl sm:text-[26px] font-medium leading-tight">{value}</span>
    </div>
  );
}
