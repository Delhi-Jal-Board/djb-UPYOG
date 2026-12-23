-- Increase documenttype column length to support longer MDMS document type codes
ALTER TABLE IF EXISTS eg_ws_applicationdocument
ALTER COLUMN documenttype TYPE character varying(256);
