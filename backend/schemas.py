from pydantic import BaseModel, ConfigDict, EmailStr, Field, field_validator


class StudentCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    department: str = Field(min_length=2, max_length=100)
    batch: int

    @field_validator("name")
    @classmethod
    def validate_name(cls, value):
        value = value.strip()

        if not value or not any(char.isalpha() for char in value):
            raise ValueError("Please enter a valid name")

        return value


class StudentResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    department: str
    batch: int

    model_config = ConfigDict(from_attributes=True)