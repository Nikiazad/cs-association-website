from rest_framework import serializers
from .models import Album, Photo


class PhotoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Photo
        fields = (
            "id",
            "image",
            "caption",
            "order",
        )


class AlbumListSerializer(serializers.ModelSerializer):
    photos_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Album
        fields = (
            "id",
            "title",
            "slug",
            "description",
            "cover_image",
            "event_date",
            "photos_count",
        )


class AlbumDetailSerializer(AlbumListSerializer):
    photos = PhotoSerializer(many=True, read_only=True)

    class Meta(AlbumListSerializer.Meta):
        fields = AlbumListSerializer.Meta.fields + ("photos",)
