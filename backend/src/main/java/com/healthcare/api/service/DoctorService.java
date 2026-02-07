package com.healthcare.api.service;

import com.healthcare.api.entity.Doctor;
import com.healthcare.api.entity.User;
import com.healthcare.api.repository.DoctorRepository;
import com.healthcare.api.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class DoctorService {

    private final DoctorRepository doctorRepository;
    private final UserRepository userRepository;

    public DoctorService(DoctorRepository doctorRepository, UserRepository userRepository) {
        this.doctorRepository = doctorRepository;
        this.userRepository = userRepository;
    }

    public List<Doctor> getAllDoctors() {
        return doctorRepository.findAll();
    }

    public List<Doctor> searchDoctors(String specialization, String city) {
        return doctorRepository.searchDoctors(specialization, city);
    }

    public Doctor getDoctorById(Long id) {
        return doctorRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Doctor not found"));
    }

    public Doctor createDoctorProfile(Long userId, Doctor doctorDetails) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        doctorDetails.setUser(user);
        return doctorRepository.save(doctorDetails);
    }
}
