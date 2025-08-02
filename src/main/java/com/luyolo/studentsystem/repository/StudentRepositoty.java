package com.luyolo.studentsystem.repository;

import com.luyolo.studentsystem.model.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface StudentRepositoty extends JpaRepository<Student, Integer> {
}
