-- Meter reading capture metadata
ALTER TABLE eg_ws_meterreading
    ADD COLUMN IF NOT EXISTS consumerstatus VARCHAR(16),
    ADD COLUMN IF NOT EXISTS latitude NUMERIC(10,7),
    ADD COLUMN IF NOT EXISTS longitude NUMERIC(10,7),
    ADD COLUMN IF NOT EXISTS reqno VARCHAR(32),
    ADD COLUMN IF NOT EXISTS editreason VARCHAR(1024),
    ADD COLUMN IF NOT EXISTS filedetails JSONB;

-- Billing round snapshot
ALTER TABLE eg_ws_billingcycle
    ADD COLUMN IF NOT EXISTS billround VARCHAR(32),
    ADD COLUMN IF NOT EXISTS billroundstartday SMALLINT;