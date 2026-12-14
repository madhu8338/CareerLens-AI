
package com.careerlens.backend.dto;

public record ApplicationStatisticsResponse(

    long totalApplications,

    long applied,

    long shortlisted,

    long interviews,

    long offered,

    long rejected,

    long withdrawn

) {
}
