package com.healthcare.api.controller;

import com.healthcare.api.entity.Doctor;
import com.healthcare.api.service.DoctorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/doctors")
public class DoctorController {

    private final DoctorService doctorService;

    public DoctorController(DoctorService doctorService) {
        this.doctorService = doctorService;
    }

    @GetMapping
    public ResponseEntity<List<Doctor>> getAllDoctors(
            @RequestParam(required = false) String specialization,
            @RequestParam(required = false) String city
    ) {
        if (specialization != null || city != null) {
            return ResponseEntity.ok(doctorService.searchDoctors(specialization, city));
        }
        return ResponseEntity.ok(doctorService.getAllDoctors());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Doctor> getDoctorById(@PathVariable Long id) {
        return ResponseEntity.ok(doctorService.getDoctorById(id));
    }

    @PostMapping("/user/{userId}")
    public ResponseEntity<Doctor> createDoctorProfile(@PathVariable Long userId, @RequestBody Doctor doctor) {
        return ResponseEntity.ok(doctorService.createDoctorProfile(userId, doctor));
    }
}
