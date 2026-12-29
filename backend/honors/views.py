from django.shortcuts import render
from rest_framework.generics import ListAPIView
from .models import Honor
from .serializers import HonorSerializer
# Create your views here.

class HonorListView(ListAPIView):
    serializer_class=HonorSerializer
    queryset=Honor.objects.filter(is_published=True).order_by("-date","order")