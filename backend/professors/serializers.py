
from rest_framework import serializers
from .models import Professor


class ProfessorSerializer(serializers.ModelSerializer):
    class Meta:
        model = Professor
        fields = [
            "id",
            "name",
            "academic_rank",
            "photo",
            "bio",
            "research_interests",
        ]
