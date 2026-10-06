package Group.com.pharmacy.Artifact.pharmacy_management.service;

import Group.com.pharmacy.Artifact.pharmacy_management.entity.Medicine;
import Group.com.pharmacy.Artifact.pharmacy_management.repository.MedicineRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class MedicineService {

    private final MedicineRepository medicineRepository;

    public MedicineService(MedicineRepository medicineRepository) {
        this.medicineRepository = medicineRepository;
    }

    public Medicine saveMedicine(Medicine medicine) {
        return medicineRepository.save(medicine);
    }

    public List<Medicine> getAllMedicines() {
        return medicineRepository.findAll();
    }

    public Optional<Medicine> getMedicineById(Long id) {
        return medicineRepository.findById(id);
    }

    public void deleteMedicine(Long id) {
        medicineRepository.deleteById(id);
    }

    public Medicine updateMedicine(Long id, Medicine medicine) {
    Medicine existingMedicine = medicineRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Medicine not found"));

    existingMedicine.setMedicineName(medicine.getMedicineName());
    existingMedicine.setGenericName(medicine.getGenericName());
    existingMedicine.setManufacturer(medicine.getManufacturer());
    existingMedicine.setBatchNumber(medicine.getBatchNumber());
    existingMedicine.setExpiryDate(medicine.getExpiryDate());
    existingMedicine.setPurchasePrice(medicine.getPurchasePrice());
    existingMedicine.setSellingPrice(medicine.getSellingPrice());
    existingMedicine.setQuantity(medicine.getQuantity());
    existingMedicine.setReorderLevel(medicine.getReorderLevel());
    existingMedicine.setCategory(medicine.getCategory());

    return medicineRepository.save(existingMedicine);
}
}