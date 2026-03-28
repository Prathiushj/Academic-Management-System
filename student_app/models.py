# student_app/models.py
from django.db import models
from base_folder.models import AbstractModel
from org_app.models import Org

class Student(AbstractModel):
    org = models.ForeignKey(Org, on_delete=models.CASCADE, null=True, blank=True)
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    roll_number = models.CharField(max_length=50, unique=True)
    department = models.CharField(max_length=100)

    def __str__(self):
        return f"{self.name} ({self.roll_number})"
