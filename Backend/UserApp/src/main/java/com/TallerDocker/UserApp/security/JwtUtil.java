package com.TallerDocker.UserApp.security;

import java.security.Key;
import java.util.Date;
import java.util.List;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtUtil {

    @Value("${jwt.secret:MyJwtSecretKeyDontUseInProdChangeMe}")
    private String secret;

    @Value("${jwt.expiration:3600000}") // 1h
    private long expirationMs;

    private Key getSigningKey(){
        try{
            byte[] keyBytes = Decoders.BASE64.decode(secret);
            return Keys.hmacShaKeyFor(keyBytes);
        }catch(Exception ex){
            // secret is not base64 — derive a 256-bit key from the plain secret
            try{
                byte[] keyBytes = secret.getBytes(java.nio.charset.StandardCharsets.UTF_8);
                if(keyBytes.length < 32){
                    // expand via SHA-256
                    java.security.MessageDigest md = java.security.MessageDigest.getInstance("SHA-256");
                    keyBytes = md.digest(keyBytes);
                }
                return Keys.hmacShaKeyFor(keyBytes);
            }catch(Exception e){
                throw new RuntimeException("Unable to construct signing key", e);
            }
        }
    }

    public String generateToken(String username, List<String> roles){
        Claims claims = Jwts.claims().setSubject(username);
        claims.put("roles", roles);

        Date now = new Date();
        Date exp = new Date(now.getTime() + expirationMs);

        return Jwts.builder()
            .setClaims(claims)
            .setIssuedAt(now)
            .setExpiration(exp)
            .signWith(getSigningKey(), SignatureAlgorithm.HS256)
            .compact();
    }

    public boolean validateToken(String token){
        try{
            Jwts.parserBuilder().setSigningKey(getSigningKey()).build().parseClaimsJws(token);
            return true;
        }catch(Exception ex){
            return false;
        }
    }

    public String extractUsername(String token){
        return Jwts.parserBuilder().setSigningKey(getSigningKey()).build().parseClaimsJws(token).getBody().getSubject();
    }

}
