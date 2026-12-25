from django.shortcuts import render
from rest_framework import generics
from .models import Member
from .serializers import MemberSerializer

# Create your views here.

class MemberListView(generics.ListAPIView):
    queryset=Member.objects.filter(is_active=True).order_by("order","name")
    serializer_class=MemberSerializer
    pagination_class=None