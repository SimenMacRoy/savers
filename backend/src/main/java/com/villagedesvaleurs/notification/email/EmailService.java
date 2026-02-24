package com.villagedesvaleurs.notification.email;

import com.villagedesvaleurs.config.AppConfig;
import com.villagedesvaleurs.user.entity.User;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

import jakarta.mail.internet.MimeMessage;
import java.util.Locale;

@Service
@RequiredArgsConstructor
@Slf4j
public class EmailService {

    private final JavaMailSender mailSender;
    private final TemplateEngine templateEngine;
    private final AppConfig appConfig;

    @Async
    public void sendEmailVerification(User user, String token) {
        String lang = user.getLanguage().name().toLowerCase();
        Context ctx = new Context(Locale.forLanguageTag(lang));
        ctx.setVariable("firstName", user.getFirstName());
        ctx.setVariable("verificationUrl",
                appConfig.getFrontendUrl() + "/verify-email?token=" + token);
        ctx.setVariable("frontendUrl", appConfig.getFrontendUrl());

        String subject = "FR".equals(user.getLanguage().name())
                ? "Vérifiez votre adresse courriel — Village des Valeurs"
                : "Verify your email address — Village des Valeurs";

        sendEmail(user.getEmail(), subject, "email/verify-email-" + lang, ctx);
    }

    @Async
    public void sendWelcome(User user) {
        String lang = user.getLanguage().name().toLowerCase();
        Context ctx = new Context(Locale.forLanguageTag(lang));
        ctx.setVariable("firstName", user.getFirstName());
        ctx.setVariable("membershipNumber", user.getMembershipNumber());
        ctx.setVariable("shopUrl", appConfig.getFrontendUrl() + "/shop");
        ctx.setVariable("frontendUrl", appConfig.getFrontendUrl());

        String subject = "FR".equals(user.getLanguage().name())
                ? "Bienvenue au Club des Super Aubaines! 🎉"
                : "Welcome to the Super Deals Club! 🎉";

        sendEmail(user.getEmail(), subject, "email/welcome-" + lang, ctx);
    }

    @Async
    public void sendPasswordReset(User user, String token) {
        String lang = user.getLanguage().name().toLowerCase();
        Context ctx = new Context(Locale.forLanguageTag(lang));
        ctx.setVariable("firstName", user.getFirstName());
        ctx.setVariable("resetUrl",
                appConfig.getFrontendUrl() + "/reset-password?token=" + token);
        ctx.setVariable("frontendUrl", appConfig.getFrontendUrl());

        String subject = "FR".equals(user.getLanguage().name())
                ? "Réinitialisation de votre mot de passe — Village des Valeurs"
                : "Reset your password — Village des Valeurs";

        sendEmail(user.getEmail(), subject, "email/forgot-password-" + lang, ctx);
    }

    @Async
    public void sendOrderConfirmation(User user, Object order) {
        String lang = user.getLanguage().name().toLowerCase();
        Context ctx = new Context(Locale.forLanguageTag(lang));
        ctx.setVariable("firstName", user.getFirstName());
        ctx.setVariable("order", order);
        ctx.setVariable("frontendUrl", appConfig.getFrontendUrl());

        String subject = "FR".equals(user.getLanguage().name())
                ? "Confirmation de votre commande — Village des Valeurs"
                : "Order confirmation — Village des Valeurs";

        sendEmail(user.getEmail(), subject, "email/order-confirmation-" + lang, ctx);
    }

    @Async
    public void sendDonationCoupon(User user, String couponCode, String couponDiscount) {
        String lang = user.getLanguage().name().toLowerCase();
        Context ctx = new Context(Locale.forLanguageTag(lang));
        ctx.setVariable("firstName", user.getFirstName());
        ctx.setVariable("couponCode", couponCode);
        ctx.setVariable("couponDiscount", couponDiscount);
        ctx.setVariable("shopUrl", appConfig.getFrontendUrl() + "/shop");
        ctx.setVariable("frontendUrl", appConfig.getFrontendUrl());

        String subject = "FR".equals(user.getLanguage().name())
                ? "Merci pour votre don! Voici votre coupon 20% de rabais"
                : "Thank you for your donation! Here's your 20% off coupon";

        sendEmail(user.getEmail(), subject, "email/donation-coupon-" + lang, ctx);
    }

    // ─── Private ──────────────────────────────────────────────────────────────

    private void sendEmail(String to, String subject, String templateName, Context ctx) {
        try {
            String htmlBody = templateEngine.process(templateName, ctx);
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(appConfig.getMailFrom());
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlBody, true);
            mailSender.send(message);
            log.info("Email sent to {} [{}]", to, subject);
        } catch (Exception e) {
            log.error("Failed to send email to {}: {}", to, e.getMessage());
        }
    }
}
