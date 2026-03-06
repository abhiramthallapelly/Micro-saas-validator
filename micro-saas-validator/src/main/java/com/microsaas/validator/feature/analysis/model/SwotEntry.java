package com.microsaas.validator.feature.analysis.model;

import java.io.Serializable;

public class SwotEntry implements Serializable {
    private String type; // strength, weakness, opportunity, threat
    private String content;

    public SwotEntry() {
    }

    public SwotEntry(String type, String content) {
        this.type = type;
        this.content = content;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getContent() {
        return content;
    }

    public void setContent(String content) {
        this.content = content;
    }
}
