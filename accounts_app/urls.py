from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import ProfessorViewSet, ProfileViewSet

router = DefaultRouter()
router.register(r'professors', ProfessorViewSet, basename='professor')
router.register(r'profiles', ProfileViewSet, basename='profile')

urlpatterns = [
    path('', include(router.urls)),
]
