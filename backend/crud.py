
from fastapi import HTTPException
from sqlalchemy.orm import Session
from models import Student
from schemas import StudentCreate


# CREATE
def create_student(db: Session, student: StudentCreate):
    existing_student = db.query(Student).filter(
        Student.email == student.email
    ).first()

    if existing_student:
        raise HTTPException(
            status_code=409,
            detail="A student with this email already exists."
        )

    db_student = Student(
        name=student.name,
        email=student.email,
        department=student.department,
        batch=student.batch
    )

    db.add(db_student)
    db.commit()
    db.refresh(db_student)
    return db_student


# READ ALL
def get_students(db: Session):
    return db.query(Student).order_by(Student.id).all()


# READ ONE
def get_student(db: Session, student_id: int):
    return db.query(Student).filter(
        Student.id == student_id
    ).first()


# UPDATE
def update_student(db: Session, student_id: int, student_data: StudentCreate):
    db_student = get_student(db, student_id)

    if db_student is None:
        return None

    existing_email = db.query(Student).filter(
        Student.email == student_data.email,
        Student.id != student_id
    ).first()

    if existing_email:
        raise HTTPException(
            status_code=409,
            detail="This email is already registered to another student."
        )

    db_student.name = student_data.name
    db_student.email = student_data.email
    db_student.department = student_data.department
    db_student.batch = student_data.batch

    db.commit()
    db.refresh(db_student)
    return db_student


# DELETE
def delete_student(db: Session, student_id: int):
    db_student = get_student(db, student_id)

    if db_student is None:
        return None

    db.delete(db_student)
    db.commit()
    return db_student
