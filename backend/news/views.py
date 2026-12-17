from rest_framework.generics import ListAPIView,RetrieveAPIView
from .models import News
from .serializers import NewsListSerializer,NewsDetailSerializer
# Create your views here.

class NewsListView(ListAPIView):
    queryset=News.objects.filter(is_published=True)
    serializer_class=NewsListSerializer

class NewsDetailView(RetrieveAPIView):
    queryset=News.objects.filter(is_published=True)
    serializer_class=NewsDetailSerializer
    lookup_field="slug"