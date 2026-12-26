-- Table to store DJB RMS KNO validation responses (audit history) for mutation due checks.
-- Stores both Wipro RMS status flags and existing UPYOG eg_ws_connection status (if present).
CREATE TABLE IF NOT EXISTS eg_ws_rms_kno_validation (
    id                   CHARACTER VARYING(64) NOT NULL,
    tenantid             CHARACTER VARYING(250) NOT NULL,
    old_kno              CHARACTER VARYING(64) NOT NULL,
    premise_id           CHARACTER VARYING(64),
    kno_flag             CHARACTER VARYING(64),
    non_payment_flag     CHARACTER VARYING(64),
    has_pending_due      BOOLEAN,
    rms_status           CHARACTER VARYING(64),
    existing_conn_status CHARACTER VARYING(64),
    existing_app_status  CHARACTER VARYING(256),
    applicationno        CHARACTER VARYING(64),
    whole_name           CHARACTER VARYING(256),
    address              CHARACTER VARYING(1024),
    category             CHARACTER VARYING(64),
    bill_jjr_colony      BOOLEAN,
    prem_jjr_colony      CHARACTER VARYING(16),
    raw_response         JSONB,
    createdby            CHARACTER VARYING(64),
    createdtime          BIGINT,
    lastmodifiedby       CHARACTER VARYING(64),
    lastmodifiedtime     BIGINT,
    CONSTRAINT pk_eg_ws_rms_kno_validation PRIMARY KEY (id)
);

CREATE INDEX IF NOT EXISTS idx_ws_rms_kno_val_tenant_kno
    ON eg_ws_rms_kno_validation (tenantid, old_kno);

CREATE INDEX IF NOT EXISTS idx_ws_rms_kno_val_old_kno
    ON eg_ws_rms_kno_validation (old_kno);
