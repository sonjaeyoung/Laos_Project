package com.kdexpress.backend.repository;

import com.kdexpress.backend.model.ServiceMember;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MemberRepository extends JpaRepository<ServiceMember, Long> {
    List<ServiceMember> findAllByOrderByCreatedAtDesc();
}
