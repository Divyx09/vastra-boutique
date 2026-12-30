package in.attsoftech.vastra.model;

import jakarta.validation.constraints.DecimalMax;
import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Size;

public class CustomTailoringSpec {

    private String tailoringMode = "standard"; // standard | custom_blouse | unstitched_blouse
    private String frontNeckline;              // Sweetheart | V-Neck | Boat Neck | Round | Square | High Collar
    private String backNeckline;               // Deep U | Keyhole | Potli Tie-Back | Dori Tassel | Closed Back
    private String sleeveStyle;                // Sleeveless | Cap | Elbow | 3/4 Sleeve | Full Sleeve
    private String padding = "Unpadded";       // Unpadded | Lightly Padded
    private boolean addFallPico = false;

    @DecimalMin("26.0") @DecimalMax("58.0")
    private Double bustInches;

    @DecimalMin("22.0") @DecimalMax("54.0")
    private Double waistInches;

    @DecimalMin("11.0") @DecimalMax("20.0")
    private Double blouseLengthInches;

    @DecimalMin("12.0") @DecimalMax("20.0")
    private Double shoulderInches;

    @DecimalMin("12.0") @DecimalMax("26.0")
    private Double armholeInches;

    @DecimalMin("3.0") @DecimalMax("26.0")
    private Double sleeveLengthInches;

    @Size(max = 400)
    private String fitNotes;

    public String getTailoringMode() { return tailoringMode; }
    public void setTailoringMode(String tailoringMode) { this.tailoringMode = tailoringMode; }
    public String getFrontNeckline() { return frontNeckline; }
    public void setFrontNeckline(String frontNeckline) { this.frontNeckline = frontNeckline; }
    public String getBackNeckline() { return backNeckline; }
    public void setBackNeckline(String backNeckline) { this.backNeckline = backNeckline; }
    public String getSleeveStyle() { return sleeveStyle; }
    public void setSleeveStyle(String sleeveStyle) { this.sleeveStyle = sleeveStyle; }
    public String getPadding() { return padding; }
    public void setPadding(String padding) { this.padding = padding; }
    public boolean isAddFallPico() { return addFallPico; }
    public void setAddFallPico(boolean addFallPico) { this.addFallPico = addFallPico; }
    public Double getBustInches() { return bustInches; }
    public void setBustInches(Double bustInches) { this.bustInches = bustInches; }
    public Double getWaistInches() { return waistInches; }
    public void setWaistInches(Double waistInches) { this.waistInches = waistInches; }
    public Double getBlouseLengthInches() { return blouseLengthInches; }
    public void setBlouseLengthInches(Double blouseLengthInches) { this.blouseLengthInches = blouseLengthInches; }
    public Double getShoulderInches() { return shoulderInches; }
    public void setShoulderInches(Double shoulderInches) { this.shoulderInches = shoulderInches; }
    public Double getArmholeInches() { return armholeInches; }
    public void setArmholeInches(Double armholeInches) { this.armholeInches = armholeInches; }
    public Double getSleeveLengthInches() { return sleeveLengthInches; }
    public void setSleeveLengthInches(Double sleeveLengthInches) { this.sleeveLengthInches = sleeveLengthInches; }
    public String getFitNotes() { return fitNotes; }
    public void setFitNotes(String fitNotes) { this.fitNotes = fitNotes; }
}
