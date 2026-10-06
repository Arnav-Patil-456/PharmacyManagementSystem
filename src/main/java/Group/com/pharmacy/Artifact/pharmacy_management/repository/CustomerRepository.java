package Group.com.pharmacy.Artifact.pharmacy_management.repository;

import Group.com.pharmacy.Artifact.pharmacy_management.entity.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CustomerRepository extends JpaRepository<Customer, Long> {

}