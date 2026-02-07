package com.healthcare.api.service;

import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

@Service
public class NotificationService {

    @Async
    public void sendBookingConfirmation(String email, Long appointmentId) {
        try {
            // Simulate processing time
            Thread.sleep(2000);
            System.out.println("Email sent to " + email + " for appointment ID: " + appointmentId);
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
        }
    }

    @Async
    public void sendCancellationNotice(String email, Long appointmentId) {
        System.out.println("Cancellation email sent to " + email + " for appointment ID: " + appointmentId);
    }
}
