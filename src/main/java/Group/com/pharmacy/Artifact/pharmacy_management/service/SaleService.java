package Group.com.pharmacy.Artifact.pharmacy_management.service;

import Group.com.pharmacy.Artifact.pharmacy_management.entity.Medicine;
import Group.com.pharmacy.Artifact.pharmacy_management.entity.Sale;
import Group.com.pharmacy.Artifact.pharmacy_management.entity.SaleItem;
import Group.com.pharmacy.Artifact.pharmacy_management.repository.MedicineRepository;
import Group.com.pharmacy.Artifact.pharmacy_management.repository.SaleRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class SaleService {

    private final SaleRepository saleRepository;
    private final MedicineRepository medicineRepository;

    public SaleService(
            SaleRepository saleRepository,
            MedicineRepository medicineRepository) {
        this.saleRepository = saleRepository;
        this.medicineRepository = medicineRepository;
    }

    @Transactional
    public Sale saveSale(Sale sale) {

        if (sale.getSaleItems() == null || sale.getSaleItems().isEmpty()) {
            throw new RuntimeException("A sale must contain at least one item");
        }

        BigDecimal total = BigDecimal.ZERO;

        for (SaleItem item : sale.getSaleItems()) {

            if (item.getMedicine() == null || item.getMedicine().getId() == null) {
                throw new RuntimeException("Medicine ID is required");
            }

            if (item.getQuantity() == null || item.getQuantity() <= 0) {
                throw new RuntimeException("Quantity must be greater than zero");
            }

            Medicine medicine = medicineRepository.findById(
                    item.getMedicine().getId()
            ).orElseThrow(() -> new RuntimeException("Medicine not found"));

            if (medicine.getQuantity() == null ||
                    medicine.getQuantity() < item.getQuantity()) {
                throw new RuntimeException(
                        "Insufficient stock for " + medicine.getMedicineName()
                );
            }

            BigDecimal unitPrice = medicine.getSellingPrice();

            if (unitPrice == null || unitPrice.compareTo(BigDecimal.ZERO) <= 0) {
                throw new RuntimeException("Invalid selling price");
            }

            item.setMedicine(medicine);
            item.setUnitPrice(unitPrice);
            item.setSale(sale);

            total = total.add(
                    unitPrice.multiply(BigDecimal.valueOf(item.getQuantity()))
            );

            medicine.setQuantity(
                    medicine.getQuantity() - item.getQuantity()
            );

            medicineRepository.save(medicine);
        }

        sale.setTotalAmount(total);

        if (sale.getSaleDate() == null) {
            sale.setSaleDate(LocalDate.now());
        }

        return saleRepository.save(sale);
    }

    public List<Sale> getAllSales() {
        return saleRepository.findAll();
    }

    public Optional<Sale> getSaleById(Long id) {
        return saleRepository.findById(id);
    }

    public Sale updateSale(Long id, Sale sale) {
        Sale existingSale = saleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Sale not found"));

        existingSale.setSaleDate(sale.getSaleDate());
        existingSale.setCustomer(sale.getCustomer());

        return saleRepository.save(existingSale);
    }

    public void deleteSale(Long id) {
        saleRepository.deleteById(id);
    }
}