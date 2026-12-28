from django.db.models import Count, F, Prefetch
from rest_framework import generics

from .models import Album, Photo
from .serializers import AlbumListSerializer, AlbumDetailSerializer


class AlbumListView(generics.ListAPIView):
    serializer_class = AlbumListSerializer

    def get_queryset(self):
        return (
            Album.objects
            .filter(is_published=True)
            .annotate(photos_count=Count("photos"))
            .order_by(
                F("event_date").desc(nulls_last=True),
                "-created_at",
            )
        )


class AlbumDetailView(generics.RetrieveAPIView):
    serializer_class = AlbumDetailSerializer
    lookup_field = "slug"

    def get_queryset(self):
        return (
            Album.objects
            .filter(is_published=True)
            .annotate(photos_count=Count("photos"))
            .prefetch_related(
                Prefetch(
                    "photos",
                    queryset=Photo.objects.order_by("order", "created_at"),
                )
            )
        )
