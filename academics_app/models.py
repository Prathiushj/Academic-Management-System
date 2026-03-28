from django.db import models
from org_app.models import Org
from base_folder.models import AbstractModel

class Course(AbstractModel):
    org = models.ForeignKey(Org, on_delete=models.CASCADE, null=True, blank=True)
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=50, unique=True)
    duration_years = models.PositiveIntegerField(default=3)

    def __str__(self):
        return self.name


class Subject(AbstractModel):
    course = models.ForeignKey(Course, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    code = models.CharField(max_length=50, unique=True)
    semester = models.PositiveIntegerField()

    def __str__(self):
        return f"{self.name} (Sem {self.semester})"

class Semester(AbstractModel):
    org = models.ForeignKey(Org, on_delete=models.CASCADE, null=True, blank=True)
    name = models.CharField(max_length=100, unique=True)
    start_date = models.DateField(null=True, blank=True)
    end_date = models.DateField(null=True, blank=True)
    is_active = models.BooleanField(default=True)

    def __str__(self):
        return self.name

class TechnicalSkill(AbstractModel):
    org = models.ForeignKey(Org, on_delete=models.CASCADE, null=True, blank=True)
    name = models.CharField(max_length=150, unique=True)
    description = models.TextField(blank=True, null=True)
    skill_level = models.CharField(
        max_length=50,
        choices=[
            ('Beginner', 'Beginner'),
            ('Intermediate', 'Intermediate'),
            ('Advanced', 'Advanced'),
        ],
        default='Beginner'
    )


    def __str__(self):
        return f"{self.name} ({self.skill_level})"
