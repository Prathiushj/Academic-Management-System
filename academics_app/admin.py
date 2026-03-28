from django.contrib import admin
from .models import Course, Subject, Semester, TechnicalSkill

admin.site.register(Course)
admin.site.register(Subject)
admin.site.register(Semester)
admin.site.register(TechnicalSkill)
