
from rest_framework.generics import ListAPIView

from .models import Professor
from .serializers import ProfessorSerializer


class ProfessorListView(ListAPIView):
    serializer_class = ProfessorSerializer
    pagination_class = None

    queryset = Professor.objects.filter(
        is_active=True
    ).order_by("order", "name")
