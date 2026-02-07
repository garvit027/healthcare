package com.healthcare.api.controller;

import com.healthcare.api.dto.BookingRequest;
import com.healthcare.api.entity.Appointment;
import com.healthcare.api.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/appointments")
public class AppointmentController {

    private final AppointmentService appointmentService;

    public AppointmentController(AppointmentService appointmentService) {
        this.appointmentService = appointmentService;
    }

    @PostMapping("/book")
    public ResponseEntity<Appointment> bookAppointment(@RequestBody BookingRequest request) {
        return ResponseEntity.ok(appointmentService.bookAppointment(request));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Appointment>> getPatientAppointments(@PathVariable Long patientId) {
        return ResponseEntity.ok(appointmentService.getAppointmentsByPatient(patientId));
    }

    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<Appointment>> getDoctorAppointments(@PathVariable Long doctorId) {
        return ResponseEntity.ok(appointmentService.getAppointmentsByDoctor(doctorId));
    }

    @PostMapping("/cancel/{id}")
    public ResponseEntity<String> cancelAppointment(@PathVariable Long id) {
        appointmentService.cancelAppointment(id);
        return ResponseEntity.ok("Appointment cancelled successfully");
    }

    @GetMapping("/doctor/{doctorId}/availability")
    public ResponseEntity<List<Appointment>> getDoctorAvailability(
            @PathVariable Long doctorId,
            @RequestParam String start,
            @RequestParam String end) {
        return ResponseEntity.ok(appointmentService.getDoctorAppointmentsInRange(
                doctorId, 
                java.time.LocalDateTime.parse(start), 
                java.time.LocalDateTime.parse(end)));
    }
}
