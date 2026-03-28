from rest_framework import viewsets, permissions
from .models import Course, Semester, Subject, TechnicalSkill
from .serializers import (
    CourseSerializer, SemesterSerializer,
    SubjectSerializer, TechnicalSkillSerializer
)

class CourseViewSet(viewsets.ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer
    permission_classes = [permissions.IsAuthenticated]

class SemesterViewSet(viewsets.ModelViewSet):
    queryset = Semester.objects.all()
    serializer_class = SemesterSerializer
    permission_classes = [permissions.IsAuthenticated]

class SubjectViewSet(viewsets.ModelViewSet):
    queryset = Subject.objects.all()
    serializer_class = SubjectSerializer
    permission_classes = [permissions.IsAuthenticated]

class TechnicalSkillViewSet(viewsets.ModelViewSet):
    queryset = TechnicalSkill.objects.all()
    serializer_class = TechnicalSkillSerializer
    permission_classes = [permissions.IsAuthenticated]
