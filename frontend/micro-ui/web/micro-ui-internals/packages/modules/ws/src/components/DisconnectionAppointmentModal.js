import React, { useState, useEffect } from "react";
import { Modal } from "@djb25/digit-ui-react-components";

const TIME_SLOTS = [
  { id: "09_12", label: "09:00 AM – 12:00 PM", startHour: 9, endHour: 12 },
  { id: "12_15", label: "12:00 PM – 03:00 PM", startHour: 12, endHour: 15 },
  { id: "15_18", label: "03:00 PM – 06:00 PM", startHour: 15, endHour: 18 },
];

const formatDateInput = (epoch) => {
  if (!epoch) return "";
  const d = new Date(epoch);
  if (Number.isNaN(d.getTime())) return "";
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};

const getTodayDateString = () => formatDateInput(Date.now());

const detectSlotId = (startEpoch) => {
  if (!startEpoch) return "09_12";
  const hour = new Date(startEpoch).getHours();
  const matched = TIME_SLOTS.find((s) => s.startHour === hour);
  return matched ? matched.id : "09_12";
};

const DisconnectionAppointmentModal = ({ application, t, onClose, onSuccess }) => {
  const existingAppointment = application?.additionalDetails?.disconnectionAppointment;
  const hasExisting = Boolean(existingAppointment?.status === "SCHEDULED" || existingAppointment?.isConfirmed);

  const [requestType, setRequestType] = useState(hasExisting ? "RESCHEDULE" : "SCHEDULE");
  const [selectedDate, setSelectedDate] = useState(hasExisting ? formatDateInput(existingAppointment?.slotStartEpoch) : "");
  const [selectedSlotId, setSelectedSlotId] = useState(hasExisting ? detectSlotId(existingAppointment?.slotStartEpoch) : "09_12");
  const [remarks, setRemarks] = useState(existingAppointment?.remarks || "");
  const [plumberName, setPlumberName] = useState(existingAppointment?.plumberName || "");
  const [licenseNumber, setLicenseNumber] = useState(existingAppointment?.licenseNumber || "");
  const [mobileNumber, setMobileNumber] = useState(existingAppointment?.mobileNumber || "");
  const [whatsappNumber, setWhatsappNumber] = useState(existingAppointment?.whatsappNumber || "");
  const [sameAsMobile, setSameAsMobile] = useState(
    Boolean(
      existingAppointment?.mobileNumber &&
        existingAppointment?.whatsappNumber &&
        existingAppointment.mobileNumber === existingAppointment.whatsappNumber
    )
  );
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setErrorMsg("");
  }, [requestType, selectedDate, selectedSlotId, plumberName, licenseNumber, mobileNumber, whatsappNumber, sameAsMobile, isConfirmed]);

  const todayStr = getTodayDateString();

  const handleSubmit = async (e) => {
    if (e?.preventDefault) e.preventDefault();
    setErrorMsg("");

    if (!selectedDate) {
      setErrorMsg(t("Please select a preferred disconnection date."));
      return;
    }
    if (selectedDate < todayStr) {
      setErrorMsg(t("Preferred disconnection date cannot be in the past."));
      return;
    }
    const slot = TIME_SLOTS.find((s) => s.id === selectedSlotId);
    if (!slot) {
      setErrorMsg(t("Please select a preferred time slot."));
      return;
    }
    if (!plumberName.trim()) {
      setErrorMsg(t("Please enter plumber name."));
      return;
    }
    if (!licenseNumber.trim()) {
      setErrorMsg(t("Please enter plumber license number."));
      return;
    }
    if (!/^[6-9]\d{9}$/.test(mobileNumber.trim())) {
      setErrorMsg(t("Please enter a valid 10-digit mobile number."));
      return;
    }
    const effectiveWhatsapp = (sameAsMobile ? mobileNumber : whatsappNumber).trim();
    if (!/^[6-9]\d{9}$/.test(effectiveWhatsapp)) {
      setErrorMsg(t("Please enter a valid 10-digit WhatsApp number."));
      return;
    }
    if (!isConfirmed) {
      setErrorMsg(t("Please confirm the declaration before submitting."));
      return;
    }

    const [year, month, day] = selectedDate.split("-").map(Number);
    const slotStartEpoch = new Date(year, month - 1, day, slot.startHour, 0, 0, 0).getTime();
    const slotEndEpoch = new Date(year, month - 1, day, slot.endHour, 0, 0, 0).getTime();

    const user = Digit.UserService.getUser();
    const userUuid = user?.info?.uuid || "";

    const isSewerage = application?.applicationNo?.includes("SW") || application?.serviceType === "SEWERAGE";
    const resolvedAppType =
      application?.applicationType || (isSewerage ? "DISCONNECT_SEWERAGE_CONNECTION" : "DISCONNECT_WATER_CONNECTION");

    const prevRescheduleCount = Number(existingAppointment?.rescheduleCount || 0);
    const rescheduleCount = requestType === "RESCHEDULE" ? (hasExisting ? prevRescheduleCount + 1 : 1) : 0;

    const payload = {
      WaterConnection: {
        applicationNo: application?.applicationNo,
        connectionNo: application?.connectionNo,
        tenantId: application?.tenantId || "dl.djb",
        status: application?.status || "Active",
        applicationType: resolvedAppType,
        additionalDetails: {
          disconnectionAppointment: {
            requestType,
            slotStartEpoch,
            slotEndEpoch,
            remarks: remarks.trim(),
            plumberName: plumberName.trim(),
            licenseNumber: licenseNumber.trim(),
            mobileNumber: mobileNumber.trim(),
            whatsappNumber: effectiveWhatsapp,
            isConfirmed: true,
            status: "SCHEDULED",
            rescheduleCount,
            scheduledAt: Date.now(),
            scheduledBy: userUuid,
          },
        },
      },
    };

    setIsSubmitting(true);
    try {
      let response = null;
      if (Digit?.WSService?.submitSiteInspection) {
        response = await Digit.WSService.submitSiteInspection(payload);
      } else if (Digit?.CustomService?.getResponse) {
        response = await Digit.CustomService.getResponse({
          url: "/ws-services/wc/site-inspection/_submit",
          data: payload,
        });
      }

      if (response?.Errors?.length > 0) {
        throw new Error(response.Errors[0].message || t("Failed to submit disconnection appointment."));
      }

      const successMessage =
        requestType === "RESCHEDULE"
          ? t("Disconnection appointment rescheduled successfully!")
          : t("Disconnection appointment scheduled successfully!");

      if (onSuccess) {
        onSuccess(successMessage, payload.WaterConnection.additionalDetails.disconnectionAppointment);
      }
    } catch (err) {
      console.error("Disconnection appointment submit error:", err);
      setErrorMsg(
        err?.response?.data?.Errors?.[0]?.message ||
          err?.message ||
          t("Something went wrong while submitting your disconnection appointment. Please try again.")
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const radioRowStyle = {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    cursor: "pointer",
    fontSize: "14px",
    color: "#1F2937",
    padding: "4px 0",
  };

  const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: "600",
    color: "#374151",
    marginBottom: "8px",
  };

  return (
    <Modal
      open={true}
      headerBarMain={<h2 style={{ margin: 0, fontSize: "18px", fontWeight: "700", color: "#111827" }}>{t("Disconnection Appointment")}</h2>}
      headerBarEnd={
        <div
          onClick={!isSubmitting ? onClose : undefined}
          style={{ cursor: isSubmitting ? "not-allowed" : "pointer", padding: "4px", display: "flex", alignItems: "center" }}
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#505A5F" width="22" height="22">
            <path d="M0 0h24v24H0V0z" fill="none" />
            <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z" />
          </svg>
        </div>
      }
      hideSubmit={true}
      popupStyles={{ maxWidth: "560px", width: "95%", borderRadius: "10px" }}
    >
      <form onSubmit={handleSubmit} style={{ padding: "8px 4px 12px 4px", display: "flex", flexDirection: "column", gap: "16px" }}>
        {errorMsg && (
          <div
            style={{
              padding: "10px 12px",
              backgroundColor: "#FEF2F2",
              border: "1px solid #FECACA",
              borderRadius: "6px",
              color: "#B91C1C",
              fontSize: "13px",
              fontWeight: "500",
            }}
          >
            {errorMsg}
          </div>
        )}

        <div>
          <span style={labelStyle}>{t("Request Type")}</span>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            <label style={radioRowStyle}>
              <input
                type="radio"
                name="disconnectionRequestType"
                value="SCHEDULE"
                checked={requestType === "SCHEDULE"}
                onChange={() => setRequestType("SCHEDULE")}
                style={{ accentColor: "#111827", width: "16px", height: "16px", cursor: "pointer" }}
              />
              <span>{t("Schedule New Disconnection")}</span>
            </label>
            <label style={radioRowStyle}>
              <input
                type="radio"
                name="disconnectionRequestType"
                value="RESCHEDULE"
                checked={requestType === "RESCHEDULE"}
                onChange={() => setRequestType("RESCHEDULE")}
                style={{ accentColor: "#111827", width: "16px", height: "16px", cursor: "pointer" }}
              />
              <span>{t("Reschedule Existing Appointment")}</span>
            </label>
          </div>
        </div>

        <div>
          <label htmlFor="disconnection-date-input" style={labelStyle}>
            {t("Preferred Disconnection Date")} <span style={{ color: "#DC2626" }}>*</span>
          </label>
          <input
            id="disconnection-date-input"
            type="date"
            min={todayStr}
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 14px",
              borderRadius: "20px",
              border: "1px solid #D1D5DB",
              fontSize: "14px",
              color: selectedDate ? "#111827" : "#6B7280",
              backgroundColor: "#FFFFFF",
              boxSizing: "border-box",
              outline: "none",
            }}
          />
        </div>

        <div>
          <span style={labelStyle}>
            {t("Preferred Time Slot")} <span style={{ color: "#DC2626" }}>*</span>
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {TIME_SLOTS.map((slot) => (
              <label key={slot.id} style={radioRowStyle}>
                <input
                  type="radio"
                  name="disconnectionTimeSlot"
                  value={slot.id}
                  checked={selectedSlotId === slot.id}
                  onChange={() => setSelectedSlotId(slot.id)}
                  style={{ accentColor: "#111827", width: "16px", height: "16px", cursor: "pointer" }}
                />
                <span>{slot.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="disconnection-remarks-input" style={labelStyle}>
            {t("Additional Remarks (Optional)")}
          </label>
          <textarea
            id="disconnection-remarks-input"
            rows={3}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            placeholder={t("Enter remarks, if any...")}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "8px",
              border: "1px solid #D1D5DB",
              fontSize: "14px",
              color: "#111827",
              resize: "vertical",
              boxSizing: "border-box",
              fontFamily: "inherit",
              outline: "none",
            }}
          />
        </div>

        <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "14px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <span style={{ fontSize: "14px", fontWeight: "700", color: "#111827" }}>{t("Plumber Details")}</span>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label htmlFor="plumber-name-input" style={labelStyle}>
                {t("Plumber Name")} <span style={{ color: "#DC2626" }}>*</span>
              </label>
              <input
                id="plumber-name-input"
                type="text"
                value={plumberName}
                onChange={(e) => setPlumberName(e.target.value)}
                placeholder={t("Enter plumber name")}
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  borderRadius: "8px",
                  border: "1px solid #D1D5DB",
                  fontSize: "14px",
                  color: "#111827",
                  boxSizing: "border-box",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label htmlFor="plumber-license-input" style={labelStyle}>
                {t("License Number")} <span style={{ color: "#DC2626" }}>*</span>
              </label>
              <input
                id="plumber-license-input"
                type="text"
                value={licenseNumber}
                onChange={(e) => setLicenseNumber(e.target.value)}
                placeholder={t("Enter license number")}
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  borderRadius: "8px",
                  border: "1px solid #D1D5DB",
                  fontSize: "14px",
                  color: "#111827",
                  boxSizing: "border-box",
                  outline: "none",
                }}
              />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
            <div>
              <label htmlFor="plumber-mobile-input" style={labelStyle}>
                {t("Mobile Number")} <span style={{ color: "#DC2626" }}>*</span>
              </label>
              <input
                id="plumber-mobile-input"
                type="tel"
                maxLength={10}
                value={mobileNumber}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "").slice(0, 10);
                  setMobileNumber(val);
                  if (sameAsMobile) {
                    setWhatsappNumber(val);
                  }
                }}
                placeholder={t("Enter 10-digit mobile number")}
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  borderRadius: "8px",
                  border: "1px solid #D1D5DB",
                  fontSize: "14px",
                  color: "#111827",
                  boxSizing: "border-box",
                  outline: "none",
                }}
              />
            </div>

            <div>
              <label htmlFor="plumber-whatsapp-input" style={labelStyle}>
                {t("WhatsApp Number")} <span style={{ color: "#DC2626" }}>*</span>
              </label>
              <input
                id="plumber-whatsapp-input"
                type="tel"
                maxLength={10}
                value={sameAsMobile ? mobileNumber : whatsappNumber}
                disabled={sameAsMobile}
                onChange={(e) => setWhatsappNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder={t("Enter 10-digit WhatsApp number")}
                style={{
                  width: "100%",
                  padding: "9px 12px",
                  borderRadius: "8px",
                  border: "1px solid #D1D5DB",
                  fontSize: "14px",
                  color: "#111827",
                  backgroundColor: sameAsMobile ? "#F3F4F6" : "#FFFFFF",
                  cursor: sameAsMobile ? "not-allowed" : "text",
                  boxSizing: "border-box",
                  outline: "none",
                }}
              />
            </div>
          </div>

          <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", fontSize: "13px", color: "#374151" }}>
            <input
              type="checkbox"
              checked={sameAsMobile}
              onChange={(e) => {
                const checked = e.target.checked;
                setSameAsMobile(checked);
                if (checked) {
                  setWhatsappNumber(mobileNumber);
                }
              }}
              style={{ accentColor: "#111827", width: "15px", height: "15px", cursor: "pointer" }}
            />
            <span>{t("Same as Mobile Number")}</span>
          </label>
        </div>

        <div style={{ borderTop: "1px solid #E5E7EB", paddingTop: "14px" }}>
          <label style={{ display: "flex", alignItems: "flex-start", gap: "10px", cursor: "pointer", fontSize: "13px", color: "#374151", lineHeight: "1.45" }}>
            <input
              type="checkbox"
              checked={isConfirmed}
              onChange={(e) => setIsConfirmed(e.target.checked)}
              style={{ accentColor: "#111827", width: "16px", height: "16px", marginTop: "2px", flexShrink: 0, cursor: "pointer" }}
            />
            <span>
              {t("I confirm that the above details are correct and authorize the department to process the meter disconnection request.")}
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          style={{
            width: "100%",
            padding: "12px 20px",
            borderRadius: "24px",
            border: "none",
            backgroundColor: isSubmitting ? "#6B7280" : "#0B0C0C",
            color: "#FFFFFF",
            fontSize: "14px",
            fontWeight: "700",
            cursor: isSubmitting ? "not-allowed" : "pointer",
            marginTop: "4px",
          }}
        >
          {isSubmitting ? t("Submitting...") : t("Submit Request")}
        </button>
      </form>
    </Modal>
  );
};

export default DisconnectionAppointmentModal;
