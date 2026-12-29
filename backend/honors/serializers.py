from rest_framework import serializers
from .models import Honor

class HonorSerializer(serializers.ModelSerializer):
    class Meta:
        model=Honor
        fields=("id","title","description","date","image")