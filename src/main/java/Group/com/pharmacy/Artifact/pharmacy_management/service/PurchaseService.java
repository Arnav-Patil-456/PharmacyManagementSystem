package Group.com.pharmacy.Artifact.pharmacy_management.service;

import Group.com.pharmacy.Artifact.pharmacy_management.entity.Medicine;
import Group.com.pharmacy.Artifact.pharmacy_management.entity.Purchase;
import Group.com.pharmacy.Artifact.pharmacy_management.entity.PurchaseItem;
import Group.com.pharmacy.Artifact.pharmacy_management.repository.MedicineRepository;
import Group.com.pharmacy.Artifact.pharmacy_management.repository.PurchaseRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PurchaseService {

    private final PurchaseRepository purchaseRepository;
    private final MedicineRepository medicineRepository;

    public PurchaseService(
            PurchaseRepository purchaseRepository,
            MedicineRepository medicineRepository) {

        this.purchaseRepository = purchaseRepository;
        this.medicineRepository = medicineRepository;
    }

    public Purchase savePurchase(Purchase purchase) {

        if (purchase.getPurchaseItems() != null) {

            for (PurchaseItem item : purchase.getPurchaseItems()) {

                Medicine medicine = medicineRepository.findById(
                        item.getMedicine().getId()
                ).orElseThrow(() ->
                        new RuntimeException("Medicine not found"));

                medicine.setQuantity(
                        medicine.getQuantity() + item.getQuantity()
                );

                medicineRepository.save(medicine);

                item.setPurchase(purchase);
            }
        }

        return purchaseRepository.save(purchase);
    }

    public List<Purchase> getAllPurchases() {
        return purchaseRepository.findAll();
    }

    public Optional<Purchase> getPurchaseById(Long id) {
        return purchaseRepository.findById(id);
    }

    public Purchase updatePurchase(Long id, Purchase purchase) {
        Purchase existingPurchase = purchaseRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Purchase not found"));

        existingPurchase.setPurchaseDate(purchase.getPurchaseDate());
        existingPurchase.setTotalAmount(purchase.getTotalAmount());
        existingPurchase.setSupplier(purchase.getSupplier());

        return purchaseRepository.save(existingPurchase);
    }

    public void deletePurchase(Long id) {
        purchaseRepository.deleteById(id);
    }
}