from django.utils import timezone
from rest_framework.generics import ListAPIView, RetrieveAPIView
from .models import Event
from .serializers import EventListSerializer, EventDetailSerializer


class EventListView(ListAPIView):
    serializer_class = EventListSerializer

    def get_queryset(self):
        queryset = Event.objects.filter(is_published=True)
        upcoming = self.request.query_params.get("upcoming")
        now = timezone.now()
        if upcoming == "true":
            return queryset.filter(starts_at__gt=now).order_by("starts_at")
        if upcoming == "false":
            return queryset.filter(starts_at__lte=now).order_by("-starts_at")
        return queryset


class EventDetailView(RetrieveAPIView):
    queryset = Event.objects.filter(is_published=True)
    serializer_class = EventDetailSerializer
    lookup_field = "slug"