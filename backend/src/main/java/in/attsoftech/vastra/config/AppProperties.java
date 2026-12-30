package in.attsoftech.vastra.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app")
public class AppProperties {

    private Cors cors = new Cors();
    private Admin admin = new Admin();
    private Seed seed = new Seed();
    private Commerce commerce = new Commerce();

    public Cors getCors() { return cors; }
    public void setCors(Cors cors) { this.cors = cors; }
    public Admin getAdmin() { return admin; }
    public void setAdmin(Admin admin) { this.admin = admin; }
    public Seed getSeed() { return seed; }
    public void setSeed(Seed seed) { this.seed = seed; }
    public Commerce getCommerce() { return commerce; }
    public void setCommerce(Commerce commerce) { this.commerce = commerce; }

    public static class Cors {
        private String allowedOrigins = "http://localhost:3000";
        public String getAllowedOrigins() { return allowedOrigins; }
        public void setAllowedOrigins(String allowedOrigins) { this.allowedOrigins = allowedOrigins; }
    }

    public static class Admin {
        private String password = "";
        private String jwtSecret = "";
        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
        public String getJwtSecret() { return jwtSecret; }
        public void setJwtSecret(String jwtSecret) { this.jwtSecret = jwtSecret; }
    }

    public static class Seed {
        private boolean enabled = true;
        public boolean isEnabled() { return enabled; }
        public void setEnabled(boolean enabled) { this.enabled = enabled; }
    }

    public static class Commerce {
        private int freeShippingThresholdInr = 9999;
        private int standardShippingInr = 349;
        private int customBlouseSurchargeInr = 1499;
        private int fallPicoSurchargeInr = 699;
        private double usdExchangeRate = 84.0;

        public int getFreeShippingThresholdInr() { return freeShippingThresholdInr; }
        public void setFreeShippingThresholdInr(int freeShippingThresholdInr) {
            this.freeShippingThresholdInr = freeShippingThresholdInr;
        }
        public int getStandardShippingInr() { return standardShippingInr; }
        public void setStandardShippingInr(int standardShippingInr) {
            this.standardShippingInr = standardShippingInr;
        }
        public int getCustomBlouseSurchargeInr() { return customBlouseSurchargeInr; }
        public void setCustomBlouseSurchargeInr(int customBlouseSurchargeInr) {
            this.customBlouseSurchargeInr = customBlouseSurchargeInr;
        }
        public int getFallPicoSurchargeInr() { return fallPicoSurchargeInr; }
        public void setFallPicoSurchargeInr(int fallPicoSurchargeInr) {
            this.fallPicoSurchargeInr = fallPicoSurchargeInr;
        }
        public double getUsdExchangeRate() { return usdExchangeRate; }
        public void setUsdExchangeRate(double usdExchangeRate) { this.usdExchangeRate = usdExchangeRate; }
    }
}
