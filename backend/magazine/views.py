from django.shortcuts import render
from rest_framework import generics
from .models import Issue
from .serializers import (IssueListSerializer,IssueDetailSerializer)

# Create your views here.

class IssueListView(generics.ListAPIView):
    queryset=Issue.objects.filter(is_published=True).order_by('-issue_number')
    serializer_class=IssueListSerializer

class IssueDetailView(generics.RetrieveAPIView):
    queryset=Issue.objects.filter(is_published=True)
    serializer_class=IssueDetailSerializer
    lookup_field='slug'