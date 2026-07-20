"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import styles from "./ReservationForm.module.css";

type FormData = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  message: string;
};

export default function ReservationForm() {
  const t = useTranslations("reservations.form");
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
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      setIsSuccess(false);
    }, 5000);
  };

  const getTomorrowDate = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split("T")[0];
  };

  return (
    <div className={`glass-card ${styles.wrapper}`}>
      {isSuccess ? (
        <div className={styles.successMessage}>
          <div className={styles.successIcon}>✓</div>
          <p>{t("success")}</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.row}>
            <div className="form-group">
              <label htmlFor="name">{t("name")}</label>
              <input
                id="name"
                type="text"
                {...register("name", { required: true })}
                className={errors.name ? styles.errorInput : ""}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">{t("email")}</label>
              <input
                id="email"
                type="email"
                {...register("email", { required: true })}
                className={errors.email ? styles.errorInput : ""}
              />
            </div>
          </div>

          <div className={styles.row}>
            <div className="form-group">
              <label htmlFor="phone">{t("phone")}</label>
              <input
                id="phone"
                type="tel"
                {...register("phone", { required: true })}
                className={errors.phone ? styles.errorInput : ""}
              />
            </div>
            <div className="form-group">
              <label htmlFor="guests">{t("guests")}</label>
              <select
                id="guests"
                {...register("guests", { required: true })}
                className={errors.guests ? styles.errorInput : ""}
                defaultValue=""
              >
                <option value="" disabled>{t("guests_placeholder")}</option>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, "10+"].map((num) => (
                  <option key={num} value={num}>
                    {num}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className={styles.row}>
            <div className="form-group">
              <label htmlFor="date">{t("date")}</label>
              <input
                id="date"
                type="date"
                min={getTomorrowDate()}
                {...register("date", { required: true })}
                className={errors.date ? styles.errorInput : ""}
              />
            </div>
            <div className="form-group">
              <label htmlFor="time">{t("time")}</label>
              <select
                id="time"
                {...register("time", { required: true })}
                className={errors.time ? styles.errorInput : ""}
                defaultValue=""
              >
                <option value="" disabled>--:--</option>
                <optgroup label="Lunch (12:00 - 14:30)">
                  <option value="12:00">12:00</option>
                  <option value="12:30">12:30</option>
                  <option value="13:00">13:00</option>
                  <option value="13:30">13:30</option>
                  <option value="14:00">14:00</option>
                </optgroup>
                <optgroup label="Dinner (18:30 - 22:30)">
                  <option value="18:30">18:30</option>
                  <option value="19:00">19:00</option>
                  <option value="19:30">19:30</option>
                  <option value="20:00">20:00</option>
                  <option value="20:30">20:30</option>
                  <option value="21:00">21:00</option>
                  <option value="21:30">21:30</option>
                </optgroup>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">{t("message")}</label>
            <textarea
              id="message"
              {...register("message")}
            ></textarea>
          </div>

          <button
            type="submit"
            className={`btn-primary ${styles.submitBtn}`}
            disabled={isSubmitting}
          >
            <span>{isSubmitting ? "..." : t("submit")}</span>
          </button>
        </form>
      )}
    </div>
  );
}
