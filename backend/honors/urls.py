from django.urls import path
from .views import HonorListView

urlpatterns=[path("",HonorListView.as_view(),name="honor-list")]