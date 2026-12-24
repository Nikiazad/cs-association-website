from django.urls import path
from .views import IssueListView,IssueDetailView

urlpatterns=[path('',IssueListView.as_view(),name='magazine-list'),
            path('<slug:slug>/',IssueDetailView.as_view(),name='magazine-detail')]