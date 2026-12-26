package org.egov.waterconnection.web.models.rms;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.egov.common.contract.response.ResponseInfo;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RmsKnoValidationResponse {

    @JsonProperty("ResponseInfo")
    private ResponseInfo responseInfo;

    @JsonProperty("validationId")
    private String validationId;

    @JsonProperty("oldKno")
    private String oldKno;

    @JsonProperty("validKno")
    private boolean validKno;

    @JsonProperty("hasPendingDue")
    private boolean hasPendingDue;

    @JsonProperty("canProceed")
    private boolean canProceed;

    @JsonProperty("knoFlag")
    private String knoFlag;

    @JsonProperty("nonPaymentFlag")
    private String nonPaymentFlag;

    @JsonProperty("rmsStatus")
    private String rmsStatus;

    @JsonProperty("existingConnectionStatus")
    private String existingConnectionStatus;

    @JsonProperty("existingApplicationStatus")
    private String existingApplicationStatus;

    @JsonProperty("paymentRedirectUrl")
    private String paymentRedirectUrl;

    @JsonProperty("message")
    private String message;

    @JsonProperty("consumerDetails")
    private RmsConsumerDetails consumerDetails;
}
