package Group.com.pharmacy.Artifact.pharmacy_management.service;

import Group.com.pharmacy.Artifact.pharmacy_management.entity.Medicine;
import Group.com.pharmacy.Artifact.pharmacy_management.entity.Sale;
import Group.com.pharmacy.Artifact.pharmacy_management.entity.SaleItem;
import Group.com.pharmacy.Artifact.pharmacy_management.repository.MedicineRepository;
import Group.com.pharmacy.Artifact.pharmacy_management.repository.SaleRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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

        if (sale.getSaleItems() != null) {

            for (SaleItem item : sale.getSaleItems()) {

                Medicine medicine = medicineRepository.findById(
                        item.getMedicine().getId()
                ).orElseThrow(() ->
                        new RuntimeException("Medicine not found"));

                if (item.getQuantity() <= 0) {
                    throw new RuntimeException(
                            "Sale quantity must be greater than zero");
                }

                if (medicine.getQuantity() < item.getQuantity()) {
                    throw new RuntimeException(
                            "Insufficient stock for medicine");
                }

                medicine.setQuantity(
                        medicine.getQuantity() - item.getQuantity()
                );

                medicineRepository.save(medicine);

                item.setSale(sale);
            }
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
                .orElseThrow(() ->
                        new RuntimeException("Sale not found"));

        existingSale.setSaleDate(sale.getSaleDate());
        existingSale.setTotalAmount(sale.getTotalAmount());
        existingSale.setCustomer(sale.getCustomer());

        return saleRepository.save(existingSale);
    }

    public void deleteSale(Long id) {
        saleRepository.deleteById(id);
    }
}