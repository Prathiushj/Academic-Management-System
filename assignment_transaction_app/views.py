from rest_framework import viewsets, permissions
from .models import AssignmentSubmission
from .serializers import AssignmentSubmissionSerializer

class AssignmentSubmissionViewSet(viewsets.ModelViewSet):
    queryset = AssignmentSubmission.objects.all()
    serializer_class = AssignmentSubmissionSerializer
    permission_classes = [permissions.IsAuthenticated]
