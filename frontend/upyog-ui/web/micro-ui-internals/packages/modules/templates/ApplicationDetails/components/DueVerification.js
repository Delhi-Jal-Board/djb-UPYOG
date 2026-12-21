import React, { useState, useMemo, useEffect } from "react";
import { TextInput, Table, AddIcon, Toast, Dropdown, SearchIconSvg, RadioButtons, CardLabel } from "@djb25/digit-ui-react-components";
import { useTranslation } from "react-i18next";
import { hasDAVerifiedInWorkflow } from "./WSApprovalChecklist";

const DueVerification = ({ applicationData, workflowDetails }) => {
  const { t } = useTranslation();

  const isNewConn =
    applicationData?.applicationType?.includes("NEW_") ||
    applicationData?.applicationType === "NEW_WATER_CONNECTION" ||
    applicationData?.businessService?.toUpperCase() === "NEWWS1" ||
    applicationData?.applicationNo?.includes("WS_AP") ||
    applicationData?.applicationNo?.includes("SW_AP") ||
    (typeof window !== "undefined" && window.location.href.includes("WS_AP"));

  const currentStatus =
    applicationData?.applicationStatus || workflowDetails?.data?.actionState?.state || workflowDetails?.data?.processInstances?.[0]?.state?.state;

  const isDAState =
    currentStatus === "PENDING_FOR_DEALING_ASSISTENCE_VERIFICATION" ||
    currentStatus === "PENDING_FOR_DEALING_ASSISTANT_VERIFICATION" ||
    currentStatus === "PENDING_FOR_DA_VERIFICATION";

  const isZROState = currentStatus === "PENDING_FOR_ZRO_APPROVAL" || workflowDetails?.data?.actionState?.state === "PENDING_FOR_ZRO_APPROVAL";

  const hasDAVerified = hasDAVerifiedInWorkflow(applicationData, workflowDetails);

  const isDueRemoved =
    applicationData?.additionalDetails?.isDueVerificationRemoved === true || applicationData?.additionalDetails?.hasDueVerification === false;

  const dueRecords =
    (Array.isArray(applicationData?.dueVerification) && applicationData.dueVerification) ||
    (Array.isArray(applicationData?.additionalDetails?.dueVerification) && applicationData.additionalDetails.dueVerification) ||
    [];

  const hasDueData = !isDueRemoved && dueRecords.length > 0;

  if (isNewConn && !isDAState && !(isZROState && hasDAVerified && hasDueData)) {
    return null;
  }
  const [kno, setKno] = useState("");
  const [remarks, setRemarks] = useState("");
  const [tableData, setTableData] = useState([]);
  const [isManualSearch, setIsManualSearch] = useState(false);
  const [selectedRadio, setSelectedRadio] = useState({ code: 1, name: "Search K No" });
  const [manualForm, setManualForm] = useState({ kno: "", fullName: "", address: "", dueAmount: "", remarks: "" });

  const handleManualAdd = () => {
    if (!manualForm.kno || !manualForm.fullName || !manualForm.address || !manualForm.dueAmount) {
      setShowToast({ isError: true, message: t("Please fill all mandatory fields.") });
      return;
    }
    if (tableData.some((item) => item.kno === manualForm.kno)) {
      setShowToast({ isError: true, message: t("CS_DUPLICATE_KNO") || "K No. already exists in the table." });
      return;
    }
    const newEntry = {
      kno: manualForm.kno,
      fullName: manualForm.fullName,
      fullAddress: manualForm.address,
      dueAmount: manualForm.dueAmount,
      totalAmount: manualForm.dueAmount,
      remarks: manualForm.remarks,
    };
    const newTableData = [...tableData, newEntry];
    setTableData(newTableData);
    if (applicationData) {
      applicationData.dueVerification = newTableData;
      if (applicationData.additionalDetails) {
        applicationData.additionalDetails.dueVerification = newTableData;
        applicationData.additionalDetails.hasDueVerification = true;
      }
    }
    window.dueVerificationData = newTableData;
    setManualForm({ kno: "", fullName: "", address: "", dueAmount: "", remarks: "" });
  };

  const handleRemarkChange = React.useCallback(
    (index, value) => {
      setTableData((prevData) => {
        const newData = [...prevData];
        newData[index] = { ...newData[index], remarks: value };
        if (applicationData) {
          applicationData.dueVerification = newData;
        }
        return newData;
      });
    },
    [applicationData],
  );

  const handleRemoveRow = React.useCallback(
    (index) => {
      setTableData((prevData) => {
        const newData = [...prevData];
        newData.splice(index, 1);
        if (applicationData) {
          applicationData.dueVerification = newData;
          if (applicationData.additionalDetails) {
            applicationData.additionalDetails.dueVerification = newData;
            applicationData.additionalDetails.hasDueVerification = newData.length > 0;
            applicationData.additionalDetails.isDueVerificationRemoved = newData.length === 0;
          }
        }
        window.dueVerificationData = newData;
        return newData;
      });
    },
    [applicationData],
  );

  const isPendingApproval = [
    "PENDING_FOR_FIELD_INSPECTION",
    "PENDING_FOR_ZRO_APPROVAL",
    "PENDING_FOR_DEALING_ASSISTENCE_VERIFICATION",
    "PENDING_FOR_DEALING_ASSISTANT_VERIFICATION",
    "PENDING_FOR_DA_VERIFICATION",
    "PENDING_FOR_JE_VERIFICATION",
  ].includes(applicationData?.applicationStatus);

  const isActivation = [
    "PENDING_FOR_BILLING_CLERK_REVIEW",
    "PENDING_FOR_ASO_APPROVAL",
    "PENDING_FOR_AE_APPROVAL",
    "PENDING_FOR_FINAL_PAYMENT",
    "PENDING_FOR_CONNECTION_ACTIVATION",
    "CONNECTION_ACTIVATED",
    "PENDING_FOR_CITIZEN_ACTION",
  ].includes(applicationData?.applicationStatus);

  const columns = useMemo(() => {
    const baseColumns = [
      {
        Header: t("K No."),
        accessor: "kno",
      },
      {
        Header: t("Full Name"),
        accessor: "fullName",
      },
      {
        Header: t("Full Address"),
        accessor: "fullAddress",
      },
      {
        Header: t("Due Amount"),
        accessor: "dueAmount",
      },
      {
        Header: t("Total Amount"),
        accessor: "totalAmount",
      },
    ];

    if (isPendingApproval || isActivation) {
      baseColumns.push({
        Header: t("Remarks"),
        accessor: "remarks",
        Cell: ({ row, value }) =>
          isActivation ? (
            value || "-"
          ) : (
            <TextInput
              style={{
                marginBottom: "0px",
                minWidth: "150px",
              }}
              value={value || ""}
              onChange={(e) => handleRemarkChange(row.index, e.target.value)}
            />
          ),
      });

      if (!isActivation) {
        baseColumns.push({
          Header: t("Action"),
          accessor: "action",
          Cell: ({ row }) => (
            <div
              style={{ color: "red", cursor: "pointer", fontWeight: "bold", textAlign: "center", fontSize: "16px" }}
              onClick={() => handleRemoveRow(row.index)}
              title={t("CS_REMOVE_ROW") || "Remove Row"}
            >
              &#10006;
            </div>
          ),
        });
      }
    }

    return baseColumns;
  }, [t, handleRemarkChange, handleRemoveRow, isPendingApproval, isActivation]);

  useEffect(() => {
    const dues =
      applicationData?.dueVerification && Array.isArray(applicationData.dueVerification) && applicationData.dueVerification.length > 0
        ? applicationData.dueVerification
        : applicationData?.additionalDetails?.dueVerification && Array.isArray(applicationData.additionalDetails.dueVerification)
          ? applicationData.additionalDetails.dueVerification
          : [];
    if (dues && dues.length > 0) {
      setTableData(dues);
    }
  }, [applicationData]);

  const tenantId = window?.Digit?.ULBService?.getCurrentTenantId() || "dl.djb";
  const { mutateAsync: checkDueVerification } = window?.Digit?.Hooks?.ws?.useDueVerification(tenantId);

  const [showToast, setShowToast] = useState(null);
  const [zroDropdownOptions, setZroDropdownOptions] = useState(null);
  const [selectedZroOption, setSelectedZroOption] = useState(null);

  const isZROApproval = applicationData?.applicationStatus === "PENDING_FOR_ZRO_APPROVAL";

  useEffect(() => {
    let isMounted = true;
    const fetchDueVerification = async () => {
      if (isZROApproval && applicationData?.applicationNo) {
        if (
          isDueRemoved ||
          !hasDueData ||
          applicationData?.additionalDetails?.isDueVerificationRemoved === true ||
          applicationData?.additionalDetails?.hasDueVerification === false ||
          (Array.isArray(applicationData?.dueVerification) && applicationData.dueVerification.length === 0) ||
          (Array.isArray(applicationData?.additionalDetails?.dueVerification) && applicationData.additionalDetails.dueVerification.length === 0)
        ) {
          setTableData([]);
          setZroDropdownOptions([]);
          return;
        }

        try {
          const response = await checkDueVerification({ DueVerification: { applicationNo: applicationData.applicationNo } });
          if (!isMounted) return;
          const dueVerifications = Array.isArray(response)
            ? response
            : response?.DueVerifications || response?.dueVerifications || response?.dueVerification || [];
          if (dueVerifications && dueVerifications.length > 0) {
            const options = dueVerifications.map((item) => ({
              code: item.kno,
              name: item.kno,
              ...item,
            }));
            setZroDropdownOptions(options);
            setTableData((prev) => (prev && prev.length > 0 ? prev : dueVerifications));
            if (applicationData && (!applicationData.dueVerification || applicationData.dueVerification.length === 0)) {
              applicationData.dueVerification = dueVerifications;
            }
          } else {
            setZroDropdownOptions([]);
          }
        } catch (error) {
          console.error("Error auto-fetching due verification:", error);
        }
      }
    };
    fetchDueVerification();
    return () => {
      isMounted = false;
    };
  }, [isZROApproval, applicationData?.applicationNo]);

  const handleAdd = async () => {
    if (kno) {
      if (tableData.some((item) => item.kno === kno)) {
        setShowToast({ isError: true, message: t("CS_DUPLICATE_KNO") || "K No. already exists in the table." });
        return;
      }

      try {
        const response = await checkDueVerification({ DueVerification: { kno: kno } });

        // Check if the response is actually an error object returned by Request
        if (response?.response?.data?.Errors && response?.response?.data?.Errors?.length > 0) {
          setShowToast({ isError: true, message: response.response.data.Errors[0].message || t("CS_SOMETHING_WENT_WRONG") });
          return;
        }

        const dueVerifications = Array.isArray(response)
          ? response
          : response?.DueVerifications || response?.dueVerifications || response?.dueVerification || [];

        if (dueVerifications && dueVerifications.length > 0) {
          const newEntries = dueVerifications.map((dueVerificationData) => ({
            kno: dueVerificationData.kno || kno,
            fullName: dueVerificationData.fullName || "NA",
            fullAddress: dueVerificationData.fullAddress || "NA",
            dueAmount: dueVerificationData.dueAmount || "0",
            totalAmount: dueVerificationData.totalAmount || "0",
            remarks: dueVerificationData.remarks || remarks,
          }));

          const newTableData = [...tableData, ...newEntries];
          setTableData(newTableData);
          if (applicationData) {
            applicationData.dueVerification = newTableData;
          }
          setKno("");
          setRemarks("");
          if (selectedZroOption) {
            setSelectedZroOption(null);
          }
        } else {
          setShowToast({ isError: true, message: response?.Errors?.[0]?.message || t("CS_NO_DATA_FOUND") || "No data found for this K No." });
        }
      } catch (error) {
        console.error("Error fetching due verification data:", error);
        setShowToast({
          isError: true,
          message: error?.response?.data?.Errors?.[0]?.message || error?.message || t("CS_SOMETHING_WENT_WRONG") || "Something went wrong.",
        });
      }
    }
  };

  if (isNewConn && isZROState && (!tableData || tableData.length === 0)) {
    return null;
  }

  return (
    <div style={{ marginBottom: "20px" }}>
      {!isActivation && (
        <div style={{ marginBottom: "20px" }}>
          <h2 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "16px" }}>{t("Due Verification")}</h2>

          <div style={{ marginBottom: "20px" }}>
            <RadioButtons
              options={[
                { code: 1, name: "Search K No" },
                { code: 2, name: "Manual Entry" },
              ]}
              optionsKey="name"
              selectedOption={selectedRadio}
              onSelect={(val) => setSelectedRadio(val)}
              style={{ display: "flex", gap: "20px" }}
            />
          </div>

          {selectedRadio?.code === 1 && (
            <div style={{ display: "flex", alignItems: "flex-end", gap: "20px" }}>
              <div style={{ flex: 1 }}>
                <span style={{ fontSize: "16px", color: "#0B0C0C", marginBottom: "8px", display: "inline-block" }}>
                  {t("K No.(Existing KNo of same property)")} <span style={{ color: "red" }}>*</span>
                </span>
                {isZROApproval && zroDropdownOptions && zroDropdownOptions.length > 0 && !isManualSearch ? (
                  <Dropdown
                    option={zroDropdownOptions}
                    select={(val) => {
                      setSelectedZroOption(val);
                      setKno(val.code);
                    }}
                    selected={selectedZroOption}
                    optionKey="name"
                    t={t}
                    placeholder={t("WS_SELECT_KNO_PLACEHOLDER") || "Select K No."}
                  />
                ) : (
                  <TextInput
                    type="text"
                    value={kno}
                    onChange={(e) => setKno(e.target.value)}
                    style={{ width: "100%", marginTop: "10px", marginBottom: "0px" }}
                  />
                )}
              </div>
              <div style={{ flex: 1, paddingBottom: "2px" }}>
                <button
                  type="button"
                  onClick={handleAdd}
                  style={{
                    background: "linear-gradient(135deg, #1f5fa8, #0b2e5b)",
                    padding: "8px 24px",
                    borderRadius: "4px",
                    border: "none",
                    cursor: "pointer",
                    color: "white",
                  }}
                >
                  Search
                </button>
              </div>
            </div>
          )}

          {selectedRadio?.code === 2 && (
            <React.Fragment>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div>
                  <CardLabel>K No.</CardLabel>
                  <TextInput value={manualForm.kno} onChange={(e) => setManualForm({ ...manualForm, kno: e.target.value })} />
                </div>
                <div>
                  <CardLabel>Full Name</CardLabel>
                  <TextInput value={manualForm.fullName} onChange={(e) => setManualForm({ ...manualForm, fullName: e.target.value })} />
                </div>
                <div>
                  <CardLabel>Address</CardLabel>
                  <TextInput value={manualForm.address} onChange={(e) => setManualForm({ ...manualForm, address: e.target.value })} />
                </div>
                <div>
                  <CardLabel>Due Amount</CardLabel>
                  <TextInput
                    type="number"
                    value={manualForm.dueAmount}
                    onChange={(e) => setManualForm({ ...manualForm, dueAmount: e.target.value })}
                  />
                </div>
                <div style={{ gridColumn: "span 1" }}>
                  <CardLabel>Remarks</CardLabel>
                  <TextInput value={manualForm.remarks} onChange={(e) => setManualForm({ ...manualForm, remarks: e.target.value })} />
                </div>
              </div>
              <div style={{ marginTop: "16px", textAlign: "right" }}>
                <button
                  type="button"
                  onClick={handleManualAdd}
                  style={{ background: "#00497e", padding: "8px 24px", borderRadius: "4px", border: "none", cursor: "pointer", color: "white" }}
                >
                  Add
                </button>
              </div>
            </React.Fragment>
          )}

          {/* Toggle Button Row */}
          {isZROApproval && zroDropdownOptions && zroDropdownOptions.length > 0 && (
            <div style={{ marginTop: "8px" }}>
              {!isManualSearch ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsManualSearch(true);
                    setKno("");
                    setSelectedZroOption(null);
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#00497e",
                    cursor: "pointer",
                    textDecoration: "underline",
                    padding: "0",
                  }}
                >
                  {t("Search K No. manually")}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setIsManualSearch(false);
                    setKno("");
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#00497e",
                    cursor: "pointer",
                    textDecoration: "underline",
                    padding: "0",
                  }}
                >
                  {t("Select from dropdown")}
                </button>
              )}
            </div>
          )}
        </div>
      )}
      {tableData.length > 0 && (
        <div style={{ marginTop: "15px", overflowX: "auto" }}>
          <Table
            className="customTable table-fixed-first-column table-border-style"
            t={t}
            totalRecords={tableData.length}
            disableSort={false}
            autoSort={true}
            manualPagination={true}
            isPaginationRequired={true}
            data={tableData}
            columns={columns}
          />
        </div>
      )}
      {showToast && <Toast error={showToast.isError} label={showToast.message} onClose={() => setShowToast(null)} isDleteBtn={true} />}
    </div>
  );
};

export default DueVerification;
