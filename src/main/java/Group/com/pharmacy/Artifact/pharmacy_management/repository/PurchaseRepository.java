package Group.com.pharmacy.Artifact.pharmacy_management.repository;

import Group.com.pharmacy.Artifact.pharmacy_management.entity.Purchase;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PurchaseRepository extends JpaRepository<Purchase, Long> {

}