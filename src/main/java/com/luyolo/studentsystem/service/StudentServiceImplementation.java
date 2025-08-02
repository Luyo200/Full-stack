package com.luyolo.studentsystem.service;

import com.luyolo.studentsystem.model.Student;
import com.luyolo.studentsystem.repository.StudentRepositoty;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class StudentServiceImplementation implements  StudentService{
    @Autowired
    private StudentRepositoty studentRepository;

    @Override
    public Student saveStudent(Student student) {
        return studentRepository.save(student);
    }

    @Override
    public List<Student> getAllStudents() {
        return  studentRepository.findAll();
    }
}
