package org.egov.waterconnection.web.models.rms;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class RmsConsumerDetails {

    @JsonProperty("oldKno")
    private String oldKno;

    @JsonProperty("premiseId")
    private String premiseId;

    @JsonProperty("wholeName")
    private String wholeName;

    @JsonProperty("address")
    private String address;

    @JsonProperty("locality")
    private String locality;

    @JsonProperty("pinCode")
    private String pinCode;

    @JsonProperty("state")
    private String state;

    @JsonProperty("category")
    private String category;

    @JsonProperty("billjjrcolony")
    private Boolean billjjrcolony;

    @JsonProperty("premjjrColony")
    private String premjjrColony;
}
