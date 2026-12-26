package org.egov.waterconnection.repository;

import java.util.List;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.extern.slf4j.Slf4j;
import org.egov.common.exception.InvalidTenantIdException;
import org.egov.common.utils.MultiStateInstanceUtil;
import org.egov.tracer.model.CustomException;
import org.postgresql.util.PGobject;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

/**
 * Persists DJB RMS KNO validation history and reads existing UPYOG connection status.
 * Queries are schema-aware for multi-state deployments.
 */
@Slf4j
@Repository
public class RmsKnoValidationRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Autowired
    private MultiStateInstanceUtil multiStateInstanceUtil;

    @Data
    @Builder
    @AllArgsConstructor
    public static class ExistingConnectionStatus {
        private String status;
        private String applicationStatus;
        private String applicationNo;
    }

    @Data
    @Builder
    @AllArgsConstructor
    public static class ValidationRecord {
        private String id;
        private String tenantId;
        private String oldKno;
        private String premiseId;
        private String knoFlag;
        private String nonPaymentFlag;
        private Boolean hasPendingDue;
        private String rmsStatus;
        private String existingConnStatus;
        private String existingAppStatus;
        private String applicationNo;
        private String wholeName;
        private String address;
        private String category;
        private Boolean billjjrcolony;
        private String premjjrColony;
        private String rawResponseJson;
        private String userUuid;
        private Long timestamp;
    }

    /**
     * Fetches the latest existing connection status from eg_ws_connection matching
     * either connectionno or oldconnectionno. Returns null if no match exists.
     */
    public ExistingConnectionStatus findExistingConnectionStatus(String tenantId, String kno) {
        String sql = schemaSql(
                "SELECT status, applicationstatus, applicationno FROM {schema}.eg_ws_connection " +
                "WHERE tenantid = ? AND (connectionno = ? OR oldconnectionno = ?) " +
                "ORDER BY COALESCE(isoldapplication, FALSE) ASC, lastmodifiedtime DESC NULLS LAST " +
                "LIMIT 1",
                tenantId);

        List<ExistingConnectionStatus> rows = jdbcTemplate.query(
                sql,
                (rs, rowNum) -> ExistingConnectionStatus.builder()
                        .status(rs.getString("status"))
                        .applicationStatus(rs.getString("applicationstatus"))
                        .applicationNo(rs.getString("applicationno"))
                        .build(),
                tenantId, kno, kno);

        return rows.isEmpty() ? null : rows.get(0);
    }

    /**
     * Inserts a new audit record into {schema}.eg_ws_rms_kno_validation.
     */
    public void saveValidationRecord(ValidationRecord record) {
        String sql = schemaSql(
                "INSERT INTO {schema}.eg_ws_rms_kno_validation " +
                "(id, tenantid, old_kno, premise_id, kno_flag, non_payment_flag, has_pending_due, " +
                "rms_status, existing_conn_status, existing_app_status, applicationno, whole_name, " +
                "address, category, bill_jjr_colony, prem_jjr_colony, raw_response, " +
                "createdby, createdtime, lastmodifiedby, lastmodifiedtime) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)",
                record.getTenantId());

        PGobject rawJsonObject = null;
        if (record.getRawResponseJson() != null) {
            try {
                rawJsonObject = new PGobject();
                rawJsonObject.setType("jsonb");
                rawJsonObject.setValue(record.getRawResponseJson());
            } catch (Exception e) {
                log.warn("Unable to serialize raw RMS response to JSONB for KNO {}: {}",
                        record.getOldKno(), e.getMessage());
                rawJsonObject = null;
            }
        }

        long now = record.getTimestamp() != null ? record.getTimestamp() : System.currentTimeMillis();
        String actor = record.getUserUuid() != null ? record.getUserUuid() : "SYSTEM";

        jdbcTemplate.update(
                sql,
                record.getId(),
                truncate(record.getTenantId(), 250),
                truncate(record.getOldKno(), 64),
                truncate(record.getPremiseId(), 64),
                truncate(record.getKnoFlag(), 64),
                truncate(record.getNonPaymentFlag(), 64),
                record.getHasPendingDue(),
                truncate(record.getRmsStatus(), 64),
                truncate(record.getExistingConnStatus(), 64),
                truncate(record.getExistingAppStatus(), 256),
                truncate(record.getApplicationNo(), 64),
                truncate(record.getWholeName(), 256),
                truncate(record.getAddress(), 1024),
                truncate(record.getCategory(), 64),
                record.getBilljjrcolony(),
                truncate(record.getPremjjrColony(), 16),
                rawJsonObject,
                truncate(actor, 64),
                now,
                truncate(actor, 64),
                now);

        log.info("Saved RMS KNO validation record id={} for oldKno={} rmsStatus={}",
                record.getId(), record.getOldKno(), record.getRmsStatus());
    }

    private String schemaSql(String sql, String tenantId) {
        try {
            return multiStateInstanceUtil.replaceSchemaPlaceholder(sql, tenantId);
        } catch (InvalidTenantIdException e) {
            throw new CustomException("WS_RMS_KNO_SCHEMA_ERROR",
                    "Unable to resolve database schema for RMS KNO validation: " + e.getMessage());
        }
    }

    private String truncate(String value, int maxLength) {
        if (value == null || value.length() <= maxLength) {
            return value;
        }
        return value.substring(0, maxLength);
    }
}
