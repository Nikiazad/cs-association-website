from rest_framework import serializers
from .models import News

class NewsListSerializer(serializers.ModelSerializer):
    class Meta:
        model=News
        fields=["title",
                "slug",
                "summary",
                "cover_image",
                "published_at",]

class NewsDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model=News
        fields=[
            "title",
            "slug",
            "summary",
            "cover_image",
            "published_at",
            "body",]