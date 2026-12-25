from django.utils import timezone
from rest_framework import serializers
from .models import Event


class EventListSerializer(serializers.ModelSerializer):
    is_upcoming = serializers.SerializerMethodField()

    class Meta:
        model = Event
        fields = [
            "title",
            "slug",
            "location",
            "starts_at",
            "ends_at",
            "cover_image",
            "is_upcoming",
        ]

    def get_is_upcoming(self, obj) -> bool:
        return obj.starts_at > timezone.now()


class EventDetailSerializer(EventListSerializer):
    class Meta(EventListSerializer.Meta):
        fields = EventListSerializer.Meta.fields + [
            "description",
            "registration_url",
        ]