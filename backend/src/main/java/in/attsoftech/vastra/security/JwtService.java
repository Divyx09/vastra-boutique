package in.attsoftech.vastra.security;

import in.attsoftech.vastra.config.AppProperties;
import in.attsoftech.vastra.exception.ApiException;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Date;

@Service
public class JwtService {

    private final AppProperties appProperties;

    public JwtService(AppProperties appProperties) {
        this.appProperties = appProperties;
    }

    public boolean isConfigured() {
        String pwd = appProperties.getAdmin().getPassword();
        String secret = appProperties.getAdmin().getJwtSecret();
        return pwd != null && pwd.length() >= 6 && secret != null && secret.length() >= 32;
    }

    public boolean verifyPassword(String candidate) {
        if (!isConfigured() || candidate == null) {
            return false;
        }
        byte[] a = candidate.getBytes(StandardCharsets.UTF_8);
        byte[] b = appProperties.getAdmin().getPassword().getBytes(StandardCharsets.UTF_8);
        return MessageDigest.isEqual(a, b);
    }

    public String issueAdminToken() {
        if (!isConfigured()) {
            throw new ApiException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "ADMIN_AUTH_NOT_CONFIGURED",
                    "Set ADMIN_PASSWORD (min 6 chars) and JWT_SECRET (min 32 chars) to enable Boutique Ops."
            );
        }
        Instant now = Instant.now();
        return Jwts.builder()
                .subject("vastra-admin")
                .claim("role", "admin")
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plus(12, ChronoUnit.HOURS)))
                .signWith(signingKey())
                .compact();
    }

    public void requireAdmin(String authorizationHeader) {
        if (!isConfigured()) {
            throw new ApiException(
                    HttpStatus.SERVICE_UNAVAILABLE,
                    "ADMIN_AUTH_NOT_CONFIGURED",
                    "Set ADMIN_PASSWORD (min 6 chars) and JWT_SECRET (min 32 chars) to enable Boutique Ops."
            );
        }
        if (authorizationHeader == null || !authorizationHeader.startsWith("Bearer ")) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "UNAUTHORIZED", "Missing or invalid authorization token.");
        }
        String token = authorizationHeader.substring("Bearer ".length()).trim();
        try {
            Claims claims = Jwts.parser()
                    .verifyWith(signingKey())
                    .build()
                    .parseSignedClaims(token)
                    .getPayload();
            if (!"admin".equals(claims.get("role", String.class))) {
                throw new ApiException(HttpStatus.FORBIDDEN, "FORBIDDEN", "Insufficient permissions.");
            }
        } catch (ApiException ex) {
            throw ex;
        } catch (Exception ex) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "INVALID_TOKEN", "Session expired or invalid token.");
        }
    }

    private SecretKey signingKey() {
        byte[] keyBytes = appProperties.getAdmin().getJwtSecret().getBytes(StandardCharsets.UTF_8);
        return Keys.hmacShaKeyFor(keyBytes);
    }
}
