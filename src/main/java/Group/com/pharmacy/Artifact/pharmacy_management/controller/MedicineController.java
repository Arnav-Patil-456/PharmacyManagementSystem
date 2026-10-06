package Group.com.pharmacy.Artifact.pharmacy_management.controller;

import Group.com.pharmacy.Artifact.pharmacy_management.entity.Medicine;
import Group.com.pharmacy.Artifact.pharmacy_management.service.MedicineService;

import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/medicines")
public class MedicineController {

    private final MedicineService medicineService;

    public MedicineController(MedicineService medicineService) {
        this.medicineService = medicineService;
    }

    @GetMapping
    public List<Medicine> getAllMedicines() {
        return medicineService.getAllMedicines();
    }

    @GetMapping("/{id}")
    public Optional<Medicine> getMedicineById(@PathVariable Long id) {
        return medicineService.getMedicineById(id);
    }

    @PostMapping
public Medicine addMedicine(@Valid @RequestBody Medicine medicine) {
        return medicineService.saveMedicine(medicine);
    }

    @DeleteMapping("/{id}")
    public void deleteMedicine(@PathVariable Long id) {
        medicineService.deleteMedicine(id);
    }

    @PutMapping("/{id}")
public Medicine updateMedicine(
        @PathVariable Long id,
        @Valid @RequestBody Medicine medicine) {

    return medicineService.updateMedicine(id, medicine);
}
}