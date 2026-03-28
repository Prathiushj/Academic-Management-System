from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import AssignmentSubmissionViewSet

router = DefaultRouter()
router.register(r'submissions', AssignmentSubmissionViewSet, basename='submission')

urlpatterns = [
    path('', include(router.urls)),
]
