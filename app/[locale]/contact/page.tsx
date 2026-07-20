"use client";

import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";
import Navbar from "@/components/Navbar/Navbar";
import Footer from "@/components/Footer/Footer";

type FormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export default function Contact({ params }: { params: Promise<{ locale: string }> }) {
  const locale = useLocale();
  const t = useTranslations("contact");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    console.log(data);
    setIsSubmitting(false);
    setIsSuccess(true);
    reset();
    
    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  return (
    <>
      <Navbar />
      <main style={{ paddingTop: "220px" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "4rem" }}>
            <h1 style={{ marginBottom: "1rem" }}>{t("title")}</h1>
            <p style={{ maxWidth: "600px", margin: "0 auto" }}>{t("subtitle")}</p>
            <div className="divider" style={{ margin: "2rem auto" }}></div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "start", marginBottom: "6rem" }}>
            {/* Info Column */}
            <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
              <div className="glass-card" style={{ padding: "2rem" }}>
                <h3 className="gold-text" style={{ marginBottom: "1rem" }}>{t("address_title")}</h3>
                <p style={{ color: "var(--color-cream-dim)" }}>
                  <strong>Galata Place Guillaume</strong><br/>
                  Place Guillaume II 32<br/>
                  Luxembourg
                </p>
                <div className="divider" style={{ margin: "1rem 0", opacity: 0.2 }}></div>
                <p style={{ color: "var(--color-cream-dim)" }}>
                  <strong>Galata Rue Chimay</strong><br/>
                  11 Rue Chimay<br/>
                  Luxembourg
                </p>
              </div>

              <div className="glass-card" style={{ padding: "2rem" }}>
                <h3 className="gold-text" style={{ marginBottom: "1rem" }}>
                  {t("email") ? `${t("phone_title")} & ${t("email_title")}` : t("phone_title")}
                </h3>
                <p style={{ marginBottom: "0.5rem" }}>
                  <a href="tel:+352691881400" className="gold-text">{t("phone")}</a>
                </p>
                {t("email") && (
                  <p>
                    <a href={`mailto:${t("email")}`} className="gold-text">{t("email")}</a>
                  </p>
                )}
              </div>

              <div className="glass-card" style={{ padding: "2rem" }}>
                <h3 className="gold-text" style={{ marginBottom: "1rem" }}>{t("hours_title")}</h3>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div>
                    <h4 style={{ fontSize: "0.9rem", color: "var(--color-cream-muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      {t("hours_weekday")}
                    </h4>
                    <p style={{ color: "var(--color-cream-dim)" }}>{t("hours_weekday_time")}</p>
                  </div>
                  <div>
                    <h4 style={{ fontSize: "0.9rem", color: "var(--color-cream-muted)", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                      {t("hours_weekend")}
                    </h4>
                    <p style={{ color: "var(--color-cream-dim)" }}>{t("hours_weekend_time")}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="glass-card" style={{ padding: "3rem" }}>
              <h3 className="gold-text" style={{ marginBottom: "2rem" }}>{t("form_title")}</h3>
              
              {isSuccess ? (
                <div style={{ textAlign: "center", padding: "3rem 0", color: "var(--color-gold)" }}>
                  <div style={{ 
                    width: "60px", height: "60px", borderRadius: "50%", background: "var(--color-gold-dim)",
                    border: "1px solid var(--color-gold)", display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "2rem", margin: "0 auto 1.5rem"
                  }}>
                    ✓
                  </div>
                  <p>{t("form.success")}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <div className="form-group">
                    <label htmlFor="name">{t("form.name")}</label>
                    <input
                      id="name"
                      type="text"
                      {...register("name", { required: true })}
                      style={errors.name ? { borderColor: "#e07070" } : {}}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">{t("form.email")}</label>
                    <input
                      id="email"
                      type="email"
                      {...register("email", { required: true })}
                      style={errors.email ? { borderColor: "#e07070" } : {}}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="subject">{t("form.subject")}</label>
                    <input
                      id="subject"
                      type="text"
                      {...register("subject", { required: true })}
                      style={errors.subject ? { borderColor: "#e07070" } : {}}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">{t("form.message")}</label>
                    <textarea
                      id="message"
                      {...register("message", { required: true })}
                      style={errors.message ? { borderColor: "#e07070" } : {}}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={isSubmitting}
                    style={{ width: "100%", justifyContent: "center", marginTop: "1rem" }}
                  >
                    <span>{isSubmitting ? "..." : t("form.submit")}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
