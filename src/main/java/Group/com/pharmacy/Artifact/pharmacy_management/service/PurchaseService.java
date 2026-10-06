package Group.com.pharmacy.Artifact.pharmacy_management.service;

import Group.com.pharmacy.Artifact.pharmacy_management.entity.Purchase;
import Group.com.pharmacy.Artifact.pharmacy_management.repository.PurchaseRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PurchaseService {

    private final PurchaseRepository purchaseRepository;

    public PurchaseService(PurchaseRepository purchaseRepository) {
        this.purchaseRepository = purchaseRepository;
    }

    public Purchase savePurchase(Purchase purchase) {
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
                .orElseThrow(() -> new RuntimeException("Purchase not found"));

        existingPurchase.setPurchaseDate(purchase.getPurchaseDate());
        existingPurchase.setTotalAmount(purchase.getTotalAmount());
        existingPurchase.setSupplier(purchase.getSupplier());

        return purchaseRepository.save(existingPurchase);
    }

    public void deletePurchase(Long id) {
        purchaseRepository.deleteById(id);
    }
}